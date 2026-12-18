import {
  DISTRICTS,
  DISTRICT_SPACING,
  DISTRICT_HALF_SIZE,
  computeBuildingHeight,
  computeLandmarkHeight,
  getDistrictStage,
  getProblemWeight,
  getTierForRating,
  mapTagsToDistrictId,
} from './districts.js';

// Built-in offline/demo snapshots (matching real Codeforces handle structures)
// Used only if the live Codeforces API is unreachable or rate-limited, or when user selects a Quick Demo handle.
const DEMO_PRESETS = {
  technicalaa115: {
    rating: 1285,
    maxRating: 1340,
    rank: 'pupil',
    solvedCounts: {
      dp: 12,
      graphs: 9,
      greedy: 22,
      math: 16,
      binary_search: 7,
      strings: 5,
      data_structures: 10,
      implementation: 28,
    },
  },
  tourist: {
    rating: 3742,
    maxRating: 3979,
    rank: 'legendary grandmaster',
    solvedCounts: {
      dp: 115,
      graphs: 98,
      greedy: 130,
      math: 125,
      binary_search: 64,
      strings: 52,
      data_structures: 105,
      implementation: 140,
    },
  },
  jiangly: {
    rating: 3820,
    maxRating: 4039,
    rank: 'legendary grandmaster',
    solvedCounts: {
      dp: 108,
      graphs: 92,
      greedy: 120,
      math: 118,
      binary_search: 58,
      strings: 48,
      data_structures: 110,
      implementation: 122,
    },
  },
  newbie_dev: {
    rating: 950,
    maxRating: 1020,
    rank: 'newbie',
    solvedCounts: {
      dp: 1,
      graphs: 0,
      greedy: 5,
      math: 3,
      binary_search: 1,
      strings: 2,
      data_structures: 1,
      implementation: 10,
    },
  },
};

function deterministicHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildDemoSubmissions(handle) {
  const key = handle.toLowerCase();
  const preset =
    DEMO_PRESETS[key] || {
      rating: 1480,
      maxRating: 1550,
      rank: 'specialist',
      solvedCounts: {
        dp: 18,
        graphs: 14,
        greedy: 26,
        math: 20,
        binary_search: 11,
        strings: 8,
        data_structures: 15,
        implementation: 30,
      },
    };

  const now = Math.floor(Date.now() / 1000);
  const submissions = [];
  let subId = 100000;

  for (const dist of DISTRICTS) {
    const count = preset.solvedCounts[dist.id] ?? 10;
    for (let i = 0; i < count; i++) {
      const seed = deterministicHash(`${handle}-${dist.id}-${i}`);
      const contestId = 1500 + (seed % 500);
      const idxChar = ['A', 'B', 'C', 'D', 'E', 'F'][Math.min(5, Math.floor((i / Math.max(1, count)) * 5))];
      const ratingBase = 800 + Math.floor((i / Math.max(1, count)) * Math.min(1800, preset.rating - 400));
      const problemRating = Math.round(ratingBase / 100) * 100;
      const daysAgo = (count - i) * 3 + (seed % 5);
      submissions.push({
        id: subId++,
        creationTimeSeconds: now - daysAgo * 86400,
        verdict: 'OK',
        programmingLanguage: 'GNU C++20',
        problem: {
          contestId,
          index: idxChar,
          name: `${dist.shortName.split(' ')[0]} Challenge #${i + 1}`,
          rating: Math.max(800, problemRating),
          tags: [dist.tags[0]],
        },
      });
    }
    // Add 1-2 attempted-but-unsolved construction sites per district
    if (count > 0) {
      submissions.push({
        id: subId++,
        creationTimeSeconds: now - 2 * 86400,
        verdict: 'WRONG_ANSWER',
        programmingLanguage: 'GNU C++20',
        problem: {
          contestId: 1980 + (deterministicHash(dist.id) % 50),
          index: 'D',
          name: `Unsolved ${dist.shortName} Frontier`,
          rating: Math.min(2600, preset.rating + 300),
          tags: [dist.tags[0]],
        },
      });
    }
  }

  return {
    source: 'demo',
    fetchedAt: Date.now(),
    user: {
      handle,
      rating: preset.rating,
      maxRating: preset.maxRating,
      rank: preset.rank,
      maxRank: preset.rank,
      avatar: '',
      contribution: 12,
      friendOfCount: 24,
    },
    submissions,
    contests: Array.from({ length: Math.max(3, Math.floor(preset.rating / 220)) }, (_, i) => ({
      contestId: 1800 + i * 7,
      contestName: `Codeforces Round #${900 + i}`,
      rank: 1200 - i * 40,
      oldRating: Math.max(800, preset.rating - 120 + i * 15),
      newRating: Math.max(800, preset.rating - 100 + i * 20),
      ratingUpdateTimeSeconds: now - (30 - i) * 86400 * 7,
    })),
  };
}

export async function fetchCodeforcesCityData(handle, { forceDemo = false } = {}) {
  const cleanHandle = handle.trim();
  if (!cleanHandle) throw new Error('Please enter a Codeforces handle.');

  if (forceDemo) {
    return buildCityModel(buildDemoSubmissions(cleanHandle));
  }

  try {
    const res = await fetch(`/api/cf/${encodeURIComponent(cleanHandle)}`);
    if (res.ok) {
      const data = await res.json();
      return buildCityModel(data);
    }
    if (res.status === 404) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Handle "${cleanHandle}" was not found on Codeforces.`);
    }
  } catch (err) {
    // If explicitly a 404 user not found, rethrow
    if (err.message && err.message.includes('not found')) {
      throw err;
    }
  }

  // Fallback: try direct browser fetch to Codeforces public API (CORS-enabled on CF API!)
  try {
    const [infoRes, statusRes, ratingRes] = await Promise.all([
      fetch(`https://codeforces.com/api/user.info?handles=${encodeURIComponent(cleanHandle)}`).then((r) => r.json()),
      fetch(`https://codeforces.com/api/user.status?handle=${encodeURIComponent(cleanHandle)}&from=1&count=2000`).then((r) => r.json()),
      fetch(`https://codeforces.com/api/user.rating?handle=${encodeURIComponent(cleanHandle)}`).then((r) => r.json()),
    ]);
    if (infoRes.status === 'OK' && infoRes.result?.length) {
      const u = infoRes.result[0];
      return buildCityModel({
        source: 'live-direct',
        fetchedAt: Date.now(),
        user: {
          handle: u.handle,
          rating: u.rating ?? 800,
          maxRating: u.maxRating ?? u.rating ?? 800,
          rank: u.rank ?? 'unrated',
          maxRank: u.maxRank ?? u.rank ?? 'unrated',
          avatar: u.titlePhoto || u.avatar || '',
          contribution: u.contribution ?? 0,
          friendOfCount: u.friendOfCount ?? 0,
        },
        submissions: statusRes.status === 'OK' ? statusRes.result : [],
        contests: ratingRes.status === 'OK' ? ratingRes.result : [],
      });
    }
    if (infoRes.status === 'FAILED') {
      throw new Error(infoRes.comment || `Handle "${cleanHandle}" not found on Codeforces.`);
    }
  } catch (err) {
    if (err.message && err.message.toLowerCase().includes('not found')) {
      throw err;
    }
  }

  // Final graceful fallback if offline / rate-limited
  return buildCityModel(buildDemoSubmissions(cleanHandle));
}

export function buildCityModel(raw) {
  const user = raw.user;
  const tier = getTierForRating(user.rating);
  const solvedMap = new Map();
  const attemptedMap = new Map();

  // Deduplicate solved and attempted-unsolved problems
  const subs = [...(raw.submissions || [])].sort(
    (a, b) => (a.creationTimeSeconds || 0) - (b.creationTimeSeconds || 0)
  );

  for (const s of subs) {
    const p = s.problem;
    if (!p || !p.name) continue;
    const key = p.contestId ? `${p.contestId}-${p.index}` : p.name;
    if (s.verdict === 'OK') {
      if (!solvedMap.has(key)) {
        solvedMap.set(key, {
          key,
          contestId: p.contestId,
          index: p.index || '',
          name: p.name,
          rating: p.rating || 1000,
          tags: p.tags || [],
          solvedAt: s.creationTimeSeconds || 0,
          language: s.programmingLanguage || 'C++',
          districtId: mapTagsToDistrictId(p.tags || []),
          weight: getProblemWeight(p.rating),
          status: 'solved',
          url: p.contestId
            ? `https://codeforces.com/problemset/problem/${p.contestId}/${p.index}`
            : 'https://codeforces.com/problemset',
        });
      }
      attemptedMap.delete(key);
    } else if (!solvedMap.has(key) && !attemptedMap.has(key)) {
      attemptedMap.set(key, {
        key,
        contestId: p.contestId,
        index: p.index || '',
        name: p.name,
        rating: p.rating || 1100,
        tags: p.tags || [],
        solvedAt: s.creationTimeSeconds || 0,
        language: s.programmingLanguage || 'C++',
        districtId: mapTagsToDistrictId(p.tags || []),
        weight: 0,
        status: 'attempted',
        url: p.contestId
          ? `https://codeforces.com/problemset/problem/${p.contestId}/${p.index}`
          : 'https://codeforces.com/problemset',
      });
    }
  }

  const allSolved = Array.from(solvedMap.values());
  const allAttempted = Array.from(attemptedMap.values());

  // Compute daily streak & recent activity threshold (last 30 days)
  const daySet = new Set(
    allSolved.map((p) => Math.floor(p.solvedAt / 86400))
  );
  const nowSec = Math.floor(Date.now() / 1000);
  const recentCutoff = nowSec - 30 * 86400;

  // Build per-district layouts using spiral-outward block placement
  const districtStats = {};
  const buildings = [];

  for (const dist of DISTRICTS) {
    const centerX = dist.gridX * DISTRICT_SPACING;
    const centerZ = dist.gridZ * DISTRICT_SPACING;

    const solvedInDist = allSolved.filter((p) => p.districtId === dist.id);
    const attemptedInDist = allAttempted.filter((p) => p.districtId === dist.id).slice(0, 10);

    // P_j = sum(w_i)
    const points = solvedInDist.reduce((acc, p) => acc + p.weight, 0);
    const stageInfo = getDistrictStage(points);
    // H_j = min(6 + 3.7 * sqrt(P_j), 80)
    const landmarkHeight = computeLandmarkHeight(points);

    // Reserve central plaza parcel for the District Landmark Tower!
    const landmark = {
      id: `landmark-${dist.id}`,
      isLandmark: true,
      districtId: dist.id,
      districtName: dist.name,
      shortName: dist.shortName,
      x: centerX,
      z: centerZ,
      width: 11,
      depth: 11,
      height: landmarkHeight,
      stage: stageInfo.stage,
      stageName: stageInfo.name,
      points,
      solvedCount: solvedInDist.length,
      color: dist.color,
      glowColor: dist.glowColor,
      name: `${dist.shortName} Monument`,
      rating: Math.round(
        solvedInDist.length
          ? solvedInDist.reduce((a, b) => a + b.rating, 0) / solvedInDist.length
          : 800
      ),
      tags: dist.tags.slice(0, 3),
      status: points > 0 ? 'landmark' : 'empty',
    };
    buildings.push(landmark);

    // Generate inner grid slots around the landmark (excluding central landmark + cross roads)
    // Inner district goes from -44 to +44 in steps of 10m, avoiding |x|<9 or |z|<9 cross avenues
    const slots = [];
    for (let gx = -40; gx <= 40; gx += 10) {
      for (let gz = -40; gz <= 40; gz += 10) {
        if (Math.abs(gx) < 9 || Math.abs(gz) < 9) continue; // Keep avenue & central landmark clear
        const distFromCenter = Math.hypot(gx, gz);
        slots.push({ gx, gz, distFromCenter });
      }
    }
    // Older solves sit near the center, newer solves expand outward!
    slots.sort((a, b) => a.distFromCenter - b.distFromCenter);

    // If user has more solved problems in a district than grid slots (e.g. tourist with 140+),
    // cap visual buildings per district cleanly at slots.length (64) while preserving full P_j & H_j!
    // Always prioritize showing highest-rated + most recent + oldest milestone problems.
    let displaySolved = solvedInDist;
    if (solvedInDist.length > slots.length) {
      const sortedByRecency = [...solvedInDist];
      const step = sortedByRecency.length / slots.length;
      displaySolved = [];
      for (let i = 0; i < slots.length; i++) {
        displaySolved.push(sortedByRecency[Math.floor(i * step)]);
      }
    }

    displaySolved.forEach((prob, idx) => {
      const slot = slots[idx];
      if (!slot) return;
      const hash = deterministicHash(prob.key);
      const height = computeBuildingHeight(landmarkHeight, prob.rating);
      const footprintW = 5.4 + (hash % 3) * 0.9;
      const footprintD = 5.4 + ((hash >> 3) % 3) * 0.9;

      // Determine individual building architectural tier from problem rating & district stage
      let archTier = 1;
      if (prob.rating >= 2200) archTier = 4;
      else if (prob.rating >= 1800) archTier = 3;
      else if (prob.rating >= 1200) archTier = 2;
      else archTier = Math.min(2, stageInfo.stage);

      buildings.push({
        id: `prob-${prob.key}`,
        isLandmark: false,
        districtId: dist.id,
        districtName: dist.name,
        x: centerX + slot.gx,
        z: centerZ + slot.gz,
        width: footprintW,
        depth: footprintD,
        height,
        archTier,
        districtStage: stageInfo.stage,
        isRecent: prob.solvedAt >= recentCutoff,
        seed: hash,
        color: dist.color,
        glowColor: dist.glowColor,
        ...prob,
      });
    });

    // Place attempted-but-unsolved problems as Stage 1 Construction Sites in outer slots
    const startAttemptSlot = displaySolved.length;
    attemptedInDist.forEach((prob, idx) => {
      const slot = slots[startAttemptSlot + idx];
      if (!slot) return;
      const hash = deterministicHash(prob.key);
      buildings.push({
        id: `att-${prob.key}`,
        isLandmark: false,
        isConstruction: true,
        districtId: dist.id,
        districtName: dist.name,
        x: centerX + slot.gx,
        z: centerZ + slot.gz,
        width: 6.4,
        depth: 6.4,
        height: 3.4,
        archTier: 1,
        districtStage: 1,
        isRecent: false,
        seed: hash,
        color: '#f59e0b',
        glowColor: '#fbbf24',
        ...prob,
      });
    });

    districtStats[dist.id] = {
      ...dist,
      centerX,
      centerZ,
      halfSize: DISTRICT_HALF_SIZE,
      solvedCount: solvedInDist.length,
      attemptedCount: attemptedInDist.length,
      points,
      stage: stageInfo.stage,
      stageName: stageInfo.name,
      stageSubtitle: stageInfo.subtitle,
      stageBadgeColor: stageInfo.badgeColor,
      landmarkHeight,
      fogged: solvedInDist.length === 0,
    };
  }

  const totalPoints = Object.values(districtStats).reduce((a, d) => a + d.points, 0);

  return {
    source: raw.source || 'live',
    cached: Boolean(raw.cached),
    user,
    tier,
    totalSolved: allSolved.length,
    totalAttempted: allAttempted.length,
    totalPoints,
    activeDays: daySet.size,
    contests: raw.contests || [],
    districtStats,
    buildings,
    minSolvedAt: allSolved.length ? allSolved[0].solvedAt : nowSec - 86400 * 30,
    maxSolvedAt: allSolved.length ? allSolved[allSolved.length - 1].solvedAt : nowSec,
  };
}
