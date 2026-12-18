import * as THREE from 'three';
import {
  getEmissiveWindowTexture,
  getHazardStripeTexture,
  getHelipadTexture,
  getWindowFacadeTexture,
} from './proceduralTextures.js';

const sharedMaterialCache = new Map();

function getMat(key, factory) {
  if (!sharedMaterialCache.has(key)) {
    sharedMaterialCache.set(key, factory());
  }
  return sharedMaterialCache.get(key);
}

export function createBuildingMesh(b, clickableTargets) {
  const group = new THREE.Group();
  group.position.set(b.x, 0, b.z);
  group.userData.building = b;

  const accent = b.glowColor || b.color || '#38bdf8';
  const isConstruction = Boolean(b.isConstruction);

  // Stage 1: Foundation / Construction Site (0-5 pts or attempted-unsolved)
  if (isConstruction || (!b.isLandmark && b.archTier === 1)) {
    buildStage1Foundation(group, b, accent, isConstruction);
  } else if (b.isLandmark) {
    buildLandmarkTower(group, b, accent);
  } else if (b.archTier === 2) {
    buildStage2Development(group, b, accent);
  } else if (b.archTier === 3) {
    buildStage3Expansion(group, b, accent);
  } else {
    buildStage4LandmarkBuilding(group, b, accent);
  }

  // Register meshes for raycast inspection
  group.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.userData.building = b;
      clickableTargets.push(obj);
    }
  });

  return group;
}

function buildStage1Foundation(group, b, accent, isConstruction) {
  const w = b.width || 6.0;
  const d = b.depth || 6.0;

  // Dirt / excavation pad
  const padMat = getMat('stage1-pad', () =>
    new THREE.MeshStandardMaterial({ color: '#473626', roughness: 0.95, metalness: 0.05 })
  );
  const pad = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.28, d + 1.2), padMat);
  pad.position.y = 0.14;
  group.add(pad);

  // Concrete perimeter curb
  const concreteMat = getMat('concrete', () =>
    new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.85, metalness: 0.1 })
  );
  const curb = new THREE.Mesh(new THREE.BoxGeometry(w * 0.88, 0.45, d * 0.88), concreteMat);
  curb.position.y = 0.35;
  group.add(curb);

  // Wooden / steel support pillars at corners
  const pillarMat = getMat(isConstruction ? 'timber' : 'steel', () =>
    new THREE.MeshStandardMaterial({
      color: isConstruction ? '#b45309' : '#475569',
      roughness: 0.7,
    })
  );
  const pH = Math.max(2.2, Math.min(4.2, b.height));
  const offsets = [
    [-w * 0.3, -d * 0.3],
    [w * 0.3, -d * 0.3],
    [-w * 0.3, d * 0.3],
    [w * 0.3, d * 0.3],
  ];
  for (const [ox, oz] of offsets) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.45, pH, 0.45), pillarMat);
    pillar.position.set(ox, pH / 2 + 0.25, oz);
    group.add(pillar);
  }

  // Hazard construction barrier
  const hazardMat = getMat('hazard-mat', () =>
    new THREE.MeshStandardMaterial({
      map: getHazardStripeTexture(),
      roughness: 0.6,
    })
  );
  const barrier = new THREE.Mesh(new THREE.BoxGeometry(w * 0.95, 0.42, 0.26), hazardMat);
  barrier.position.set(0, 0.45, d * 0.48);
  group.add(barrier);

  if (!isConstruction) {
    // Small starter structure / cabin
    const hutMat = getMat(`hut:${accent}`, () =>
      new THREE.MeshStandardMaterial({
        color: '#1e293b',
        roughness: 0.5,
        metalness: 0.3,
      })
    );
    const hut = new THREE.Mesh(new THREE.BoxGeometry(w * 0.55, pH * 0.72, d * 0.55), hutMat);
    hut.position.y = (pH * 0.72) / 2 + 0.45;
    group.add(hut);

    const glowMat = getMat(`glow:${accent}`, () =>
      new THREE.MeshStandardMaterial({
        color: accent,
        emissive: accent,
        emissiveIntensity: 1.4,
      })
    );
    const beacon = new THREE.Mesh(new THREE.BoxGeometry(w * 0.58, 0.16, d * 0.58), glowMat);
    beacon.position.y = pH * 0.72 + 0.52;
    group.add(beacon);
  }
}

function buildStage2Development(group, b, accent) {
  const w = b.width;
  const d = b.depth;
  const h = Math.max(5.5, b.height);
  const litRatio = b.isRecent ? 0.75 : 0.38;

  const facadeTex = getWindowFacadeTexture({
    accentColor: accent,
    baseColor: '#111827',
    litRatio,
    rows: Math.max(6, Math.round(h / 1.4)),
    cols: 6,
    key: `s2:${b.districtId}:${b.isRecent}`,
  });
  const emissiveTex = getEmissiveWindowTexture({
    accentColor: accent,
    litRatio,
    rows: Math.max(6, Math.round(h / 1.4)),
    cols: 6,
    key: `s2:${b.districtId}:${b.isRecent}`,
  });

  const bodyMat = getMat(`s2-body:${b.districtId}:${b.isRecent}`, () =>
    new THREE.MeshStandardMaterial({
      map: facadeTex,
      emissiveMap: emissiveTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: b.isRecent ? 0.95 : 0.45,
      metalness: 0.55,
      roughness: 0.35,
    })
  );

  // Podium base
  const podiumMat = getMat('podium-dark', () =>
    new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.6, roughness: 0.4 })
  );
  const podium = new THREE.Mesh(new THREE.BoxGeometry(w + 0.7, 1.4, d + 0.7), podiumMat);
  podium.position.y = 0.7;
  group.add(podium);

  // Main tower
  const tower = new THREE.Mesh(new THREE.BoxGeometry(w, h - 1.2, d), bodyMat);
  tower.position.y = (h - 1.2) / 2 + 1.4;
  group.add(tower);

  // Glowing cornice trim
  const trimMat = getMat(`glow:${accent}`, () =>
    new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 1.5,
    })
  );
  const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.25, 0.28, d + 0.25), trimMat);
  trim.position.y = h + 0.22;
  group.add(trim);

  // Rooftop Helipad or HVAC detail (like image 3)
  if (b.seed % 3 === 0) {
    const heliMat = getMat(`heli:${accent}`, () =>
      new THREE.MeshStandardMaterial({ map: getHelipadTexture(accent), roughness: 0.5 })
    );
    const pad = new THREE.Mesh(new THREE.BoxGeometry(w * 0.75, 0.12, d * 0.75), heliMat);
    pad.position.y = h + 0.42;
    group.add(pad);
  } else {
    const mech = new THREE.Mesh(new THREE.BoxGeometry(w * 0.42, 0.85, d * 0.42), podiumMat);
    mech.position.y = h + 0.65;
    group.add(mech);
  }
}

function buildStage3Expansion(group, b, accent) {
  const w = b.width;
  const d = b.depth;
  const h = Math.max(12, b.height);
  const litRatio = b.isRecent ? 0.82 : 0.48;
  const circuitStyle = b.seed % 2 === 0;

  const facadeTex = getWindowFacadeTexture({
    accentColor: accent,
    baseColor: '#090f1d',
    litRatio,
    rows: Math.max(12, Math.round(h / 1.5)),
    cols: 8,
    circuitStyle,
    key: `s3:${b.districtId}:${b.isRecent}:${circuitStyle}`,
  });
  const emissiveTex = getEmissiveWindowTexture({
    accentColor: accent,
    litRatio,
    rows: Math.max(12, Math.round(h / 1.5)),
    cols: 8,
    circuitStyle,
    key: `s3:${b.districtId}:${b.isRecent}:${circuitStyle}`,
  });

  const glassMat = getMat(`s3-glass:${b.districtId}:${b.isRecent}:${circuitStyle}`, () =>
    new THREE.MeshStandardMaterial({
      map: facadeTex,
      emissiveMap: emissiveTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: b.isRecent ? 1.15 : 0.6,
      metalness: 0.78,
      roughness: 0.22,
    })
  );

  const trimMat = getMat(`glow:${accent}`, () =>
    new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 1.8,
    })
  );

  // Lower shaft (70% height)
  const lowerH = h * 0.7;
  const lower = new THREE.Mesh(new THREE.BoxGeometry(w, lowerH, d), glassMat);
  lower.position.y = lowerH / 2;
  group.add(lower);

  // Upper setback tier (30% height)
  const upperH = h * 0.3;
  const upper = new THREE.Mesh(new THREE.BoxGeometry(w * 0.76, upperH, d * 0.76), glassMat);
  upper.position.y = lowerH + upperH / 2;
  group.add(upper);

  // Mid-level glowing sky-band
  const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.35, d + 0.3), trimMat);
  band.position.y = lowerH;
  group.add(band);

  // Vertical corner neon strip
  const strip = new THREE.Mesh(new THREE.BoxGeometry(0.22, h, 0.22), trimMat);
  strip.position.set(w / 2 + 0.05, h / 2, d / 2 + 0.05);
  group.add(strip);

  // Rooftop mast
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 3.8, 8), trimMat);
  mast.position.y = h + 1.9;
  group.add(mast);
}

function buildStage4LandmarkBuilding(group, b, accent) {
  const w = b.width;
  const d = b.depth;
  const h = Math.max(18, b.height);

  const facadeTex = getWindowFacadeTexture({
    accentColor: accent,
    baseColor: '#050814',
    litRatio: 0.88,
    rows: 22,
    cols: 10,
    circuitStyle: true,
    key: `s4:${b.districtId}`,
  });
  const emissiveTex = getEmissiveWindowTexture({
    accentColor: accent,
    litRatio: 0.88,
    rows: 22,
    cols: 10,
    circuitStyle: true,
    key: `s4:${b.districtId}`,
  });

  const bodyMat = getMat(`s4-body:${b.districtId}`, () =>
    new THREE.MeshStandardMaterial({
      map: facadeTex,
      emissiveMap: emissiveTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 1.25,
      metalness: 0.85,
      roughness: 0.18,
    })
  );

  const glowMat = getMat(`glow:${accent}`, () =>
    new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 2.1,
    })
  );

  // Tapered octagonal mega-tower
  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(w * 0.42, w * 0.62, h, 8),
    bodyMat
  );
  core.position.y = h / 2;
  group.add(core);

  // Stepped glowing halo rings along the facade
  const ringHeights = [h * 0.42, h * 0.74, h * 0.96];
  ringHeights.forEach((ry, i) => {
    const r = w * (0.64 - i * 0.08);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.18, 8, 24), glowMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    group.add(ring);
  });

  // Spire
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.45, 7.5, 8), glowMat);
  spire.position.y = h + 3.75;
  group.add(spire);
}

function buildLandmarkTower(group, b, accent) {
  const h = Math.max(6, b.height);
  const stage = b.stage || 1;

  // Base plaza plinth
  const plinthMat = getMat('landmark-plinth', () =>
    new THREE.MeshStandardMaterial({ color: '#0f172a', metalness: 0.7, roughness: 0.3 })
  );
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 8.2, 1.4, 8), plinthMat);
  plinth.position.y = 0.7;
  group.add(plinth);

  const glowMat = getMat(`glow-strong:${accent}`, () =>
    new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 2.2,
    })
  );

  // Glowing plinth ring
  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(7.4, 0.2, 8, 32), glowMat);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 1.45;
  group.add(baseRing);

  if (stage === 1) {
    // Stage 1 District Center: Foundation monument / construction beacon
    buildStage1Foundation(group, { ...b, width: 8, depth: 8 }, accent, b.points === 0);
    return;
  }

  const facadeTex = getWindowFacadeTexture({
    accentColor: accent,
    baseColor: '#050816',
    litRatio: 0.9,
    rows: 24,
    cols: 10,
    circuitStyle: true,
    key: `lm:${b.districtId}`,
  });
  const emissiveTex = getEmissiveWindowTexture({
    accentColor: accent,
    litRatio: 0.9,
    rows: 24,
    cols: 10,
    circuitStyle: true,
    key: `lm:${b.districtId}`,
  });
  const towerMat = getMat(`lm-mat:${b.districtId}`, () =>
    new THREE.MeshStandardMaterial({
      map: facadeTex,
      emissiveMap: emissiveTex,
      emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 1.25,
      metalness: 0.85,
      roughness: 0.18,
    })
  );

  // Twisted / tiered Nexus-style spire for Stage 3 & 4!
  const segments = stage >= 4 ? 5 : 3;
  const segH = (h - 1.4) / segments;
  for (let i = 0; i < segments; i++) {
    const t = i / segments;
    const rBot = 4.8 * (1 - t * 0.45);
    const rTop = 4.8 * (1 - (t + 1 / segments) * 0.45);
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, segH, 8), towerMat);
    seg.position.y = 1.4 + i * segH + segH / 2;
    seg.rotation.y = i * 0.28;
    group.add(seg);

    // Sky-deck collar
    const collar = new THREE.Mesh(new THREE.TorusGeometry(rBot + 0.35, 0.16, 8, 24), glowMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.4 + i * segH;
    group.add(collar);
  }

  // Animated floating orbital ring (rotated in CityWorld tick!)
  const halo = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.22, 10, 32), glowMat);
  halo.position.y = h + 1.5;
  halo.rotation.x = Math.PI / 2.6;
  group.userData.floatingHalo = halo;
  group.add(halo);

  // Tall pinnacle spire
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.55, 9.0, 8), glowMat);
  spire.position.y = h + 4.5;
  group.add(spire);
}
