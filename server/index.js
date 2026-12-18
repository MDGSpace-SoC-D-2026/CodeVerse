import express from 'express';
import cors from 'cors';
import http from 'http';
import { WebSocketServer } from 'ws';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3001;
const CACHE_DIR = path.join(__dirname, 'cache');
if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

const app = express();
app.use(cors());
app.use(express.json());

// ---------------------------------------------------------------------------
// Codeforces API Proxy + Disk/Memory Cache
// ---------------------------------------------------------------------------
const memCache = new Map();
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

async function fetchJsonWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'codeverse-server', timestamp: Date.now() });
});

app.get('/api/cf/:handle', async (req, res) => {
  const rawHandle = (req.params.handle || '').trim();
  if (!rawHandle || !/^[a-zA-Z0-9_.-]{1,40}$/.test(rawHandle)) {
    return res.status(400).json({ error: 'Invalid Codeforces handle format.' });
  }

  const key = rawHandle.toLowerCase();
  const cached = memCache.get(key);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return res.json({ ...cached.data, cached: true });
  }

  const diskPath = path.join(CACHE_DIR, `${key}.json`);
  try {
    const [infoRes, statusRes, ratingRes] = await Promise.all([
      fetchJsonWithTimeout(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(rawHandle)}`),
      fetchJsonWithTimeout(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(rawHandle)}&from=1&count=2000`),
      fetchJsonWithTimeout(`https://codeforces.com/api/user.rating?handle=${encodeURIComponent(rawHandle)}`),
    ]);

    if (infoRes.status !== 'OK' || !infoRes.result?.length) {
      return res.status(404).json({ error: infoRes.comment || 'Codeforces user not found.' });
    }

    const user = infoRes.result[0];
    const submissions = statusRes.status === 'OK' ? statusRes.result : [];
    const ratings = ratingRes.status === 'OK' ? ratingRes.result : [];

    const payload = {
      source: 'live',
      fetchedAt: Date.now(),
      user: {
        handle: user.handle,
        rating: user.rating ?? 800,
        maxRating: user.maxRating ?? user.rating ?? 800,
        rank: user.rank ?? 'unrated',
        maxRank: user.maxRank ?? user.rank ?? 'unrated',
        avatar: user.titlePhoto || user.avatar || '',
        contribution: user.contribution ?? 0,
        friendOfCount: user.friendOfCount ?? 0,
      },
      submissions: submissions.map((s) => ({
        id: s.id,
        creationTimeSeconds: s.creationTimeSeconds,
        verdict: s.verdict,
        programmingLanguage: s.programmingLanguage,
        problem: {
          contestId: s.problem?.contestId,
          index: s.problem?.index,
          name: s.problem?.name,
          rating: s.problem?.rating || null,
          tags: s.problem?.tags || [],
        },
      })),
      contests: ratings.map((r) => ({
        contestId: r.contestId,
        contestName: r.contestName,
        rank: r.rank,
        oldRating: r.oldRating,
        newRating: r.newRating,
        ratingUpdateTimeSeconds: r.ratingUpdateTimeSeconds,
      })),
    };

    memCache.set(key, { fetchedAt: Date.now(), data: payload });
    try {
      fs.writeFileSync(diskPath, JSON.stringify(payload));
    } catch {
      // Ignore disk write failure
    }
    return res.json(payload);
  } catch (err) {
    // Try disk cache if live API fails/rate-limits
    if (fs.existsSync(diskPath)) {
      try {
        const diskData = JSON.parse(fs.readFileSync(diskPath, 'utf-8'));
        return res.json({ ...diskData, cached: true, staleFallback: true });
      } catch {
        // Ignore parse error
      }
    }
    return res.status(502).json({
      error: `Could not reach Codeforces API (${err.message}).`,
    });
  }
});

// ---------------------------------------------------------------------------
// Multiplayer Rooms & Checkpoint Race State
// ---------------------------------------------------------------------------
const rooms = new Map();

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return rooms.has(code) ? generateRoomCode() : code;
}

const RACE_DISTRICT_ORDER = [
  { districtId: 'dp', x: -120, z: -120, label: 'DP Citadel' },
  { districtId: 'graphs', x: 0, z: -120, label: 'Graph Nexus' },
  { districtId: 'greedy', x: 120, z: -120, label: 'Greedy Spire' },
  { districtId: 'binary_search', x: 120, z: 0, label: 'Binary Gate' },
  { districtId: 'math', x: -120, z: 0, label: 'Math Observatory' },
  { districtId: 'strings', x: -120, z: 120, label: 'String Plaza' },
  { districtId: 'data_structures', x: 0, z: 120, label: 'Segment Core' },
  { districtId: 'implementation', x: 120, z: 120, label: 'Central Finish' },
];

function createRaceCheckpoints() {
  // Pick 5 checkpoints across the city forming an exciting circuit
  const route = [
    RACE_DISTRICT_ORDER[0],
    RACE_DISTRICT_ORDER[1],
    RACE_DISTRICT_ORDER[2],
    RACE_DISTRICT_ORDER[3],
    RACE_DISTRICT_ORDER[7],
  ];
  return route.map((cp, idx) => ({
    index: idx,
    districtId: cp.districtId,
    label: cp.label,
    x: cp.x,
    z: cp.z,
    problemSeed: Math.floor(Math.random() * 100000),
  }));
}

app.post('/api/rooms', (req, res) => {
  const code = generateRoomCode();
  const hostHandle = req.body?.handle || 'Player';
  rooms.set(code, {
    code,
    hostHandle,
    createdAt: Date.now(),
    activityMode: 'roam', // 'roam' | 'race'
    raceState: 'idle', // 'idle' | 'countdown' | 'active' | 'finished'
    raceStartAt: null,
    checkpoints: createRaceCheckpoints(),
    players: new Map(),
  });
  res.json({ code });
});

app.get('/api/rooms/:code', (req, res) => {
  const code = (req.params.code || '').toUpperCase().trim();
  const room = rooms.get(code);
  if (!room) return res.status(404).json({ error: 'Room not found' });
  res.json({
    code: room.code,
    hostHandle: room.hostHandle,
    activityMode: room.activityMode,
    raceState: room.raceState,
    playerCount: room.players.size,
  });
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

function broadcastToRoom(room, payload, excludeClientId = null) {
  const msg = JSON.stringify(payload);
  for (const [, player] of room.players) {
    if (player.id !== excludeClientId && player.ws.readyState === 1) {
      player.ws.send(msg);
    }
  }
}

function serializePlayers(room) {
  return Array.from(room.players.values()).map((p) => ({
    id: p.id,
    handle: p.handle,
    rating: p.rating,
    vehicle: p.vehicle,
    color: p.color,
    x: p.x,
    y: p.y,
    z: p.z,
    yaw: p.yaw,
    checkpointIndex: p.checkpointIndex,
    finishedAt: p.finishedAt,
  }));
}

const PLAYER_COLORS = ['#38bdf8', '#a855f7', '#10b981', '#f59e0b', '#f43f5e', '#22d3ee'];

wss.on('connection', (ws) => {
  let currentRoom = null;
  let clientId = `p_${Math.random().toString(36).slice(2, 10)}`;

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    if (msg.type === 'join') {
      const code = (msg.roomCode || '').toUpperCase().trim();
      let room = rooms.get(code);
      if (!room) {
        // Auto-create room if joining a valid 4-8 char code directly
        if (/^[A-Z0-9]{4,8}$/.test(code)) {
          room = {
            code,
            hostHandle: msg.handle || 'Host',
            createdAt: Date.now(),
            activityMode: 'roam',
            raceState: 'idle',
            raceStartAt: null,
            checkpoints: createRaceCheckpoints(),
            players: new Map(),
          };
          rooms.set(code, room);
        } else {
          ws.send(JSON.stringify({ type: 'error', message: 'Invalid room code.' }));
          return;
        }
      }

      currentRoom = room;
      const color = PLAYER_COLORS[room.players.size % PLAYER_COLORS.length];
      const player = {
        id: clientId,
        ws,
        handle: msg.handle || 'Coder',
        rating: msg.rating || 1200,
        vehicle: msg.vehicle || 'car',
        color,
        x: (Math.random() - 0.5) * 16,
        y: 0.6,
        z: (Math.random() - 0.5) * 16,
        yaw: 0,
        checkpointIndex: 0,
        finishedAt: null,
      };
      room.players.set(clientId, player);

      ws.send(
        JSON.stringify({
          type: 'joined',
          clientId,
          roomCode: room.code,
          hostHandle: room.hostHandle,
          activityMode: room.activityMode,
          raceState: room.raceState,
          checkpoints: room.checkpoints,
          players: serializePlayers(room),
        })
      );

      broadcastToRoom(
        room,
        {
          type: 'player_joined',
          player: {
            id: player.id,
            handle: player.handle,
            rating: player.rating,
            vehicle: player.vehicle,
            color: player.color,
            x: player.x,
            y: player.y,
            z: player.z,
            yaw: player.yaw,
            checkpointIndex: 0,
            finishedAt: null,
          },
        },
        clientId
      );
      return;
    }

    if (!currentRoom) return;
    const me = currentRoom.players.get(clientId);
    if (!me) return;

    if (msg.type === 'state') {
      me.x = Number(msg.x) || 0;
      me.y = Number(msg.y) || 0;
      me.z = Number(msg.z) || 0;
      me.yaw = Number(msg.yaw) || 0;
      if (msg.vehicle) me.vehicle = msg.vehicle;
      broadcastToRoom(
        currentRoom,
        {
          type: 'player_state',
          id: clientId,
          x: me.x,
          y: me.y,
          z: me.z,
          yaw: me.yaw,
          vehicle: me.vehicle,
        },
        clientId
      );
      return;
    }

    if (msg.type === 'start_race') {
      currentRoom.activityMode = 'race';
      currentRoom.raceState = 'active';
      currentRoom.raceStartAt = Date.now();
      currentRoom.checkpoints = createRaceCheckpoints();
      for (const [, p] of currentRoom.players) {
        p.checkpointIndex = 0;
        p.finishedAt = null;
      }
      broadcastToRoom(currentRoom, {
        type: 'race_started',
        raceStartAt: currentRoom.raceStartAt,
        checkpoints: currentRoom.checkpoints,
        players: serializePlayers(currentRoom),
      });
      return;
    }

    if (msg.type === 'stop_race') {
      currentRoom.activityMode = 'roam';
      currentRoom.raceState = 'idle';
      broadcastToRoom(currentRoom, {
        type: 'race_stopped',
      });
      return;
    }

    if (msg.type === 'checkpoint_cleared') {
      if (currentRoom.raceState !== 'active') return;
      const idx = Number(msg.checkpointIndex);
      if (idx === me.checkpointIndex) {
        me.checkpointIndex += 1;
        if (me.checkpointIndex >= currentRoom.checkpoints.length && !me.finishedAt) {
          me.finishedAt = Date.now() - currentRoom.raceStartAt;
        }
        broadcastToRoom(currentRoom, {
          type: 'race_progress',
          id: clientId,
          handle: me.handle,
          checkpointIndex: me.checkpointIndex,
          finishedAt: me.finishedAt,
          players: serializePlayers(currentRoom),
        });
      }
      return;
    }

    if (msg.type === 'chat') {
      const text = String(msg.text || '').slice(0, 140).trim();
      if (!text) return;
      broadcastToRoom(currentRoom, {
        type: 'chat',
        id: clientId,
        handle: me.handle,
        color: me.color,
        text,
        ts: Date.now(),
      });
    }
  });

  ws.on('close', () => {
    if (currentRoom) {
      currentRoom.players.delete(clientId);
      broadcastToRoom(currentRoom, { type: 'player_left', id: clientId });
      if (currentRoom.players.size === 0) {
        rooms.delete(currentRoom.code);
      }
      currentRoom = null;
    }
  });
});

// Serve built dist if present
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

server.listen(PORT, () => {
  console.log(`CodeVerse server listening on http://localhost:${PORT}`);
});
