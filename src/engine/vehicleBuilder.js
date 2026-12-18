import * as THREE from 'three';

export function buildVehicleMesh(vehicleId = 'car', accentColor = '#38bdf8') {
  const group = new THREE.Group();
  const accent = new THREE.Color(accentColor);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    metalness: 0.72,
    roughness: 0.28,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 1.5,
    metalness: 0.5,
    roughness: 0.2,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    metalness: 0.9,
    roughness: 0.1,
    emissive: '#0ea5e9',
    emissiveIntensity: 0.25,
  });
  const wheelMat = new THREE.MeshStandardMaterial({
    color: '#090d16',
    roughness: 0.8,
  });
  const headMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fef08a',
    emissiveIntensity: 2.2,
  });
  const tailMat = new THREE.MeshStandardMaterial({
    color: '#ef4444',
    emissive: '#ef4444',
    emissiveIntensity: 2.0,
  });

  if (vehicleId === 'walk') {
    // Sleek cyber-runner character
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.0, 0.5), bodyMat);
    legs.position.y = 0.5;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.1, 0.6), bodyMat);
    torso.position.y = 1.55;
    const chestStrip = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.25, 0.64), trimMat);
    chestStrip.position.y = 1.65;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.65), bodyMat);
    head.position.y = 2.45;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.14), trimMat);
    visor.position.set(0, 2.48, -0.32);
    group.add(legs, torso, chestStrip, head, visor);
    group.userData.animType = 'walk';
    return group;
  }

  if (vehicleId === 'bicycle') {
    const wGeo = new THREE.TorusGeometry(0.55, 0.1, 10, 24);
    const w1 = new THREE.Mesh(wGeo, wheelMat);
    w1.rotation.y = Math.PI / 2;
    w1.position.set(0, 0.58, -1.0);
    const w2 = w1.clone();
    w2.position.set(0, 0.58, 1.0);

    const rimGeo = new THREE.TorusGeometry(0.38, 0.04, 8, 20);
    const r1 = new THREE.Mesh(rimGeo, trimMat);
    r1.rotation.y = Math.PI / 2;
    r1.position.copy(w1.position);
    const r2 = r1.clone();
    r2.position.copy(w2.position);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 2.0), trimMat);
    frame.position.set(0, 0.95, 0);
    const rider = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.15, 0.55), bodyMat);
    rider.position.set(0, 1.7, 0.15);
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 12), trimMat);
    helmet.position.set(0, 2.48, 0.05);
    group.add(w1, w2, r1, r2, frame, rider, helmet);
    return group;
  }

  if (vehicleId === 'auto') {
    // Cyber Auto-Rickshaw
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.7, 3.0), bodyMat);
    base.position.y = 0.65;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.15, 2.0), trimMat);
    cabin.position.set(0, 1.55, 0.35);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.18, 2.55), bodyMat);
    roof.position.set(0, 2.2, 0.15);
    const shield = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 0.12), glassMat);
    shield.position.set(0, 1.5, -0.82);

    const wGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.26, 16);
    wGeo.rotateZ(Math.PI / 2);
    const fw = new THREE.Mesh(wGeo, wheelMat);
    fw.position.set(0, 0.38, -1.15);
    const bl = new THREE.Mesh(wGeo, wheelMat);
    bl.position.set(-0.9, 0.38, 0.95);
    const br = new THREE.Mesh(wGeo, wheelMat);
    br.position.set(0.9, 0.38, 0.95);

    const headLight = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.1), headMat);
    headLight.position.set(0, 0.72, -1.52);
    group.add(base, cabin, roof, shield, fw, bl, br, headLight);
    return group;
  }

  if (vehicleId === 'helicopter') {
    const fuselage = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, 4.2), bodyMat);
    fuselage.position.y = 1.3;
    const cockpit = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.95, 1.5), glassMat);
    cockpit.position.set(0, 1.45, -1.9);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.45, 3.2), bodyMat);
    tail.position.set(0, 1.55, 3.2);
    const accentStripe = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.22, 3.9), trimMat);
    accentStripe.position.y = 1.25;

    const skidGeo = new THREE.BoxGeometry(0.14, 0.14, 3.8);
    const s1 = new THREE.Mesh(skidGeo, trimMat);
    s1.position.set(-1.0, 0.25, -0.1);
    const s2 = new THREE.Mesh(skidGeo, trimMat);
    s2.position.set(1.0, 0.25, -0.1);

    const rotorHub = new THREE.Group();
    rotorHub.position.set(0, 2.25, 0);
    const blade1 = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.06, 0.28), trimMat);
    const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 6.8), trimMat);
    rotorHub.add(blade1, blade2);

    group.add(fuselage, cockpit, tail, accentStripe, s1, s2, rotorHub);
    group.userData.rotor = rotorHub;
    group.userData.canFly = true;
    return group;
  }

  if (vehicleId === 'jet') {
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.95, 5.8, 6), bodyMat);
    body.rotation.x = -Math.PI / 2;
    body.position.y = 1.2;

    const wings = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.12, 2.1), bodyMat);
    wings.position.set(0, 1.15, 0.7);
    const wingTips = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.18, 0.45), trimMat);
    wingTips.position.set(0, 1.18, 1.4);

    const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.55, 1.9), glassMat);
    canopy.position.set(0, 1.65, -0.8);

    const stabilizer = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.2, 1.2), trimMat);
    stabilizer.position.set(0, 1.9, 2.2);

    const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.25, 0.7, 12), headMat);
    burner.rotation.x = Math.PI / 2;
    burner.position.set(0, 1.2, 3.0);

    group.add(body, wings, wingTips, canopy, stabilizer, burner);
    group.userData.canFly = true;
    return group;
  }

  // 'car' or 'sportscar'
  const isSport = vehicleId === 'sportscar';
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(isSport ? 2.2 : 2.0, isSport ? 0.62 : 0.78, isSport ? 4.6 : 4.2),
    bodyMat
  );
  chassis.position.y = 0.62;

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(isSport ? 1.75 : 1.7, isSport ? 0.56 : 0.72, isSport ? 2.1 : 2.2),
    glassMat
  );
  cabin.position.set(0, isSport ? 1.14 : 1.32, 0.2);

  const neonSkirt = new THREE.Mesh(
    new THREE.BoxGeometry(isSport ? 2.26 : 2.06, 0.14, isSport ? 4.66 : 4.24),
    trimMat
  );
  neonSkirt.position.y = 0.38;

  if (isSport) {
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.12, 0.48), trimMat);
    spoiler.position.set(0, 1.25, 2.05);
    group.add(spoiler);
  }

  const wGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
  wGeo.rotateZ(Math.PI / 2);
  const wheelPos = [
    [-1.05, 0.4, -1.35],
    [1.05, 0.4, -1.35],
    [-1.05, 0.4, 1.35],
    [1.05, 0.4, 1.35],
  ];
  for (const [wx, wy, wz] of wheelPos) {
    const w = new THREE.Mesh(wGeo, wheelMat);
    w.position.set(wx, wy, wz);
    group.add(w);
  }

  const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.18, 0.1), headMat);
  hl1.position.set(-0.65, 0.68, isSport ? -2.32 : -2.12);
  const hl2 = hl1.clone();
  hl2.position.x = 0.65;

  const tl1 = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.1), tailMat);
  tl1.position.set(-0.65, 0.72, isSport ? 2.32 : 2.12);
  const tl2 = tl1.clone();
  tl2.position.x = 0.65;

  group.add(chassis, cabin, neonSkirt, hl1, hl2, tl1, tl2);
  return group;
}
