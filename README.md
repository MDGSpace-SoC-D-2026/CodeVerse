# CodeVerse 3D — Your Codeforces Journey as a Living 3D City

Inspired by GitCity and built from your CodeVerse design specs, CodeVerse turns your **Codeforces** handle, problem solves, tags, and rating progression into an explorable 3D metropolis with interactive coding tolls and multiplayer checkpoint races.

## Architectural Formulas

- **Problem Weights ($w_i$)**:
  - Easy (`rating < 1200`): `1`
  - Medium (`1200 – 1799`): `2`
  - Hard (`rating >= 1800`): `3`
- **District Points ($P_j$)**:
  $$P_j = \sum_{i=1}^{n_j} w_i$$
- **Landmark Building Height ($H_j$)**:
  $$H_j = \min(6 + 3.7\sqrt{P_j}, 80)$$
- **Individual Building Height ($H_{j,b}$)**:
  $$H_{j,b} = H_j \times s_b$$
- **4 Architectural Stages**:
  - **Stage 1 — Foundation** (`0–5 pts`): Excavation pads, timber/steel pillars, construction barriers & attempted-unsolved sites.
  - **Stage 2 — Development** (`5–15 pts`): Multi-floor structures, illuminated windows, helipad rooftops & neon trim.
  - **Stage 3 — Expansion** (`15–60 pts`): Sleek glass & circuit skyscrapers, stepped setbacks & vertical light strips.
  - **Stage 4 — Landmark** (`60+ pts`): Twisted Nexus-style spires, rotating orbital halos & rooftop beacons.

## Modes

1. **City Mode (Normal)**: Free exploration of all 8 topic districts (`DP`, `Graphs`, `Greedy`, `Math`, `Binary Search`, `Strings`, `Data Structures`, `Foundations`), clickable problem buildings, City Timeline growth slider, and rating-unlocked vehicles (`Walk` -> `Bicycle` -> `Auto` -> `Car` -> `Supercar` -> `Helicopter` -> `Jet`).
2. **Focused Mode**: Entering any district locks all 4 exit roads behind Code Toll barriers until you solve **2/2** coding challenges of that district's topic.
3. **Multiplayer Mode**: Create or join a room via **Room Code**, free-roam together with live 3D vehicles & nameplates, or launch a **5-Checkpoint Code Race** where coding challenges act as race checkpoints.

## Running Locally

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API & WebSocket Server: `http://localhost:3001`
