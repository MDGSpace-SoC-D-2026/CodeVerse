// District definitions, Codeforces rank tiers, vehicle unlocks, and architectural formulas.

export const DISTRICTS = [
  {
    id: 'dp',
    name: 'Dynamic Programming',
    shortName: 'DP Citadel',
    gridX: -1,
    gridZ: -1,
    color: '#06b6d4', // cyan-500
    glowColor: '#22d3ee',
    tags: ['dp', 'bitmasks', 'probabilities'],
    description: 'Memoization towers, state-transition skybridges & optimal substructure spires.',
  },
  {
    id: 'graphs',
    name: 'Graphs & Trees',
    shortName: 'Graph Nexus',
    gridX: 0,
    gridZ: -1,
    color: '#10b981', // emerald-500
    glowColor: '#34d399',
    tags: ['graphs', 'trees', 'dfs and similar', 'shortest paths', 'dsu', 'flows', 'graph matchings'],
    description: 'Connected hubs, BFS boulevards & spanning-tree monoliths.',
  },
  {
    id: 'greedy',
    name: 'Greedy & Constructive',
    shortName: 'Greedy Spire',
    gridX: 1,
    gridZ: -1,
    color: '#f59e0b', // amber-500
    glowColor: '#fbbf24',
    tags: ['greedy', 'sortings', 'constructive algorithms', 'two pointers'],
    description: 'High-efficiency intervals, optimal-choice towers & rapid-rise blocks.',
  },
  {
    id: 'math',
    name: 'Math & Number Theory',
    shortName: 'Math Observatory',
    gridX: -1,
    gridZ: 0,
    color: '#a855f7', // purple-500
    glowColor: '#c084fc',
    tags: ['math', 'number theory', 'combinatorics', 'geometry', 'matrices', 'fft', 'chinese remainder theorem'],
    description: 'Prime observatories, modular domes & geometric skyscrapers.',
  },
  {
    id: 'binary_search',
    name: 'Binary Search & D&C',
    shortName: 'Binary Gate',
    gridX: 1,
    gridZ: 0,
    color: '#f43f5e', // rose-500
    glowColor: '#fb7185',
    tags: ['binary search', 'ternary search', 'divide and conquer', 'meet-in-the-middle'],
    description: 'Logarithmic twin towers, search-space arches & precision spires.',
  },
  {
    id: 'strings',
    name: 'Strings & Hashing',
    shortName: 'String Plaza',
    gridX: -1,
    gridZ: 1,
    color: '#fb923c', // orange-400
    glowColor: '#fdba74',
    tags: ['strings', 'hashing', 'string suffix structures', 'expression parsing'],
    description: 'Prefix-function arcades, trie towers & rolling-hash monoliths.',
  },
  {
    id: 'data_structures',
    name: 'Data Structures',
    shortName: 'Segment Core',
    gridX: 0,
    gridZ: 1,
    color: '#3b82f6', // blue-500
    glowColor: '#60a5fa',
    tags: ['data structures', 'hashing', 'schedules'],
    description: 'Segment-tree tiers, Fenwick pillars & persistent memory vaults.',
  },
  {
    id: 'implementation',
    name: 'Core Foundations',
    shortName: 'Logic Quarter',
    gridX: 1,
    gridZ: 1,
    color: '#14b8a6', // teal-500
    glowColor: '#2dd4bf',
    tags: ['implementation', 'brute force', 'games', 'interactive', '2-sat', '*special'],
    description: 'Simulation blocks, constructive plazas & foundational code houses.',
  },
];

// Spatial layout constants (in 3D world meters)
export const DISTRICT_SPACING = 124; // distance between district centers
export const DISTRICT_HALF_SIZE = 50; // inner buildable district half-width (leaving 24m avenue between districts)
export const PLAZA_RADIUS = 48;

export const RATING_TIERS = [
  {
    min: 0,
    max: 1199,
    rankTitle: 'Newbie',
    rankColor: '#94a3b8',
    cityLevel: 'Village',
    vehicleId: 'walk',
    vehicleName: 'On Foot (Runner)',
    speed: 14,
  },
  {
    min: 1200,
    max: 1399,
    rankTitle: 'Pupil',
    rankColor: '#22c55e',
    cityLevel: 'Small Town',
    vehicleId: 'bicycle',
    vehicleName: 'Neon Cycle',
    speed: 22,
  },
  {
    min: 1400,
    max: 1599,
    rankTitle: 'Specialist',
    rankColor: '#06b6d4',
    cityLevel: 'Town',
    vehicleId: 'auto',
    vehicleName: 'Cyber Auto / Scooter',
    speed: 30,
  },
  {
    min: 1600,
    max: 1899,
    rankTitle: 'Expert',
    rankColor: '#3b82f6',
    cityLevel: 'City',
    vehicleId: 'car',
    vehicleName: 'Street Sedan',
    speed: 40,
  },
  {
    min: 1900,
    max: 2099,
    rankTitle: 'Candidate Master',
    rankColor: '#a855f7',
    cityLevel: 'Large City',
    vehicleId: 'sportscar',
    vehicleName: 'Apex Supercar',
    speed: 54,
  },
  {
    min: 2100,
    max: 2399,
    rankTitle: 'Master / IM',
    rankColor: '#f59e0b',
    cityLevel: 'Metropolis',
    vehicleId: 'helicopter',
    vehicleName: 'Skyline Rotor',
    speed: 60,
    canFly: true,
  },
  {
    min: 2400,
    max: 9999,
    rankTitle: 'Grandmaster',
    rankColor: '#ef4444',
    cityLevel: 'Megacity',
    vehicleId: 'jet',
    vehicleName: 'Apex Supersonic Jet',
    speed: 78,
    canFly: true,
  },
];

export function getTierForRating(rating = 800) {
  const r = Number(rating) || 0;
  return RATING_TIERS.find((t) => r >= t.min && r <= t.max) || RATING_TIERS[0];
}

// Difficulty weights from architectural formula:
// Easy = 1 (<1200), Medium = 2 (1200-1799), Hard = 3 (>=1800)
export function getProblemWeight(cfRating) {
  const r = cfRating || 1000;
  if (r < 1200) return 1;
  if (r < 1800) return 2;
  return 3;
}

// Architectural Stage from District Points P_j:
// Stage 1: Foundation (0-5 pts)
// Stage 2: Development (5-15 pts)
// Stage 3: Expansion (15-60 pts)
// Stage 4: Landmark (60+ pts)
export function getDistrictStage(points) {
  if (points < 5) {
    return {
      stage: 1,
      name: 'Foundation',
      subtitle: 'Basic foundation, construction barriers & small structure',
      badgeColor: '#f59e0b',
    };
  }
  if (points < 15) {
    return {
      stage: 2,
      name: 'Development',
      subtitle: 'Multi-floor structures, illuminated windows & modern trim',
      badgeColor: '#38bdf8',
    };
  }
  if (points < 60) {
    return {
      stage: 3,
      name: 'Expansion',
      subtitle: 'Sleek glass towers, circuit facades & skyline lighting',
      badgeColor: '#a855f7',
    };
  }
  return {
    stage: 4,
    name: 'Landmark',
    subtitle: 'Iconic megastructure, rooftop spires, rings & skyline beacons',
    badgeColor: '#10b981',
  };
}

// Landmark Building Height formula: H_j = min(6 + 3.7 * sqrt(P_j), 80)
export function computeLandmarkHeight(points) {
  return Math.min(6 + 3.7 * Math.sqrt(Math.max(0, points)), 80);
}

// Individual building scale factor s_b based on Codeforces problem rating
export function computeBuildingScale(cfRating) {
  const r = Math.max(800, Math.min(3200, cfRating || 1000));
  const norm = (r - 800) / 2400; // 0..1
  return 0.28 + 0.58 * norm; // 0.28..0.86 of landmark height
}

// Building height formula: H_{j,b} = H_j * s_b
export function computeBuildingHeight(landmarkHeight, cfRating) {
  return Math.max(2.6, landmarkHeight * computeBuildingScale(cfRating));
}

export function mapTagsToDistrictId(tags = []) {
  for (const tag of tags) {
    const t = tag.toLowerCase();
    for (const d of DISTRICTS) {
      if (d.tags.includes(t)) return d.id;
    }
  }
  return 'implementation';
}
