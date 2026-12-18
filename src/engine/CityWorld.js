import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  DISTRICTS,
  DISTRICT_HALF_SIZE,
  DISTRICT_SPACING,
  RATING_TIERS,
} from '../data/districts.js';
import {
  createNameplateSprite,
  getDistrictSignTexture,
  getHazardStripeTexture,
  getRoadTexture,
  getSkyBannerTexture,
} from './proceduralTextures.js';
import { createBuildingMesh } from './buildingBuilder.js';
import { buildVehicleMesh } from './vehicleBuilder.js';

export class CityWorld {
  constructor(container, callbacks = {}) {
    this.container = container;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#070b18');
    this.scene.fog = new THREE.FogExp2('#070b18', 0.0022);

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(58, w / h, 0.4, 950);
    this.camera.position.set(0, 34, 62);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    container.appendChild(this.renderer.domElement);

    // Post-processing Bloom for crisp neon & skyline glow
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.42, 0.55, 0.72);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // OrbitControls used when in 'overview' camera mode
    this.orbit = new OrbitControls(this.camera, this.renderer.domElement);
    this.orbit.enableDamping = true;
    this.orbit.dampingFactor = 0.07;
    this.orbit.maxPolarAngle = Math.PI / 2 - 0.04;
    this.orbit.minDistance = 12;
    this.orbit.maxDistance = 420;
    this.orbit.enabled = false;

    this.cameraMode = 'follow'; // 'follow' | 'overview'
    this.cityGroup = new THREE.Group();
    this.scene.add(this.cityGroup);

    this.clickableTargets = [];
    this.buildingMeshes = [];
    this.animatedHalos = [];
    this.floatingBanners = [];
    this.colliders = [];
    this.districtGateMeshes = new Map(); // districtId -> Group[]
    this.remotePlayers = new Map();
    this.checkpointGroup = new THREE.Group();
    this.scene.add(this.checkpointGroup);

    // Player physics state
    this.playerGroup = new THREE.Group();
    this.scene.add(this.playerGroup);
    this.playerPos = new THREE.Vector3(0, 0, 26);
    this.playerYaw = 0;
    this.playerSpeed = 0;
    this.currentVehicleId = 'car';
    this.currentRankColor = '#38bdf8';
    this.cameraYawOffset = 0;
    this.cameraPitch = 0.36;
    this.cameraDist = 18;

    // Input state
    this.keys = new Set();
    this.isDragging = false;
    this.dragMoved = false;
    this.lastMouse = { x: 0, y: 0 };
    this.raycaster = new THREE.Raycaster();
    this.pointerNDC = new THREE.Vector2();

    // Game mode state
    this.gameMode = 'city'; // 'city' | 'focused' | 'multiplayer'
    this.focusedCleared = {}; // { [districtId]: number }
    this.currentDistrictId = null;
    this.lockedDistrictId = null;
    this.raceCheckpoints = [];
    this.activeCheckpointIdx = 0;
    this.lastTollPopupAt = 0;
    this.lastCheckpointPopupAt = 0;

    this._setupLighting();
    this._setupSkyDome();
    this._setupGroundAndRoads();
    this._setupStreetLights();
    this._setupStarfield();
    this._bindEvents();

    this.clock = new THREE.Clock();
    this._raf = null;
    this._animate();
  }

  _setupLighting() {
    this.ambientLight = new THREE.HemisphereLight('#7dd3fc', '#0f172a', 0.85);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight('#e0f2fe', 1.75);
    this.dirLight.position.set(140, 210, 120);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(2048, 2048);
    this.dirLight.shadow.camera.near = 20;
    this.dirLight.shadow.camera.far = 620;
    const d = 240;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -0.0005;
    this.scene.add(this.dirLight);

    const rimLight = new THREE.DirectionalLight('#a855f7', 0.55);
    rimLight.position.set(-140, 90, -140);
    this.scene.add(rimLight);
  }

  _setupSkyDome() {
    this.skyUniforms = {
      uTopColor: { value: new THREE.Color('#040818') },
      uMidColor: { value: new THREE.Color('#0d1b3e') },
      uHorizonColor: { value: new THREE.Color('#1a2a52') },
      uSunDir: { value: new THREE.Vector3(0.45, 0.32, -0.82).normalize() },
      uSunColor: { value: new THREE.Color('#bae6fd') },
      uCloudTint: { value: new THREE.Color('#38bdf8') },
      uCloudStrength: { value: 0.22 },
      uTime: { value: 0 },
    };

    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uCloudTint;
        uniform float uCloudStrength;
        uniform float uTime;
        varying vec3 vWorldPos;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash(i);
          float b = hash(i + vec2(1.0, 0.0));
          float c = hash(i + vec2(0.0, 1.0));
          float d = hash(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p *= 2.04;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y, 0.0, 1.0);

          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
          col = mix(col, uTopColor, smoothstep(0.24, 0.85, h));

          // Sun / Moon disc and atmospheric halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 16.0) * 0.42;
          col += uSunColor * smoothstep(0.9965, 0.9992, sunDot) * 1.4;

          // Procedural drifting clouds above horizon
          if (dir.y > 0.03) {
            vec2 uv = dir.xz / (dir.y + 0.18) * 1.35 + vec2(uTime * 0.012, uTime * 0.005);
            float c = fbm(uv);
            float cloudMask = smoothstep(0.48, 0.78, c) * smoothstep(0.03, 0.22, dir.y);
            col = mix(col, uCloudTint, cloudMask * uCloudStrength);
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(720, 32, 24), skyMat);
    this.scene.add(this.skyDome);
  }

  _setupStarfield() {
    const count = 1100;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 420 + Math.random() * 200;
      const theta = Math.random() * Math.PI * 2;
      const phi = 0.08 + Math.random() * Math.PI * 0.4;
      pos[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      pos[i * 3 + 1] = 35 + r * Math.sin(phi);
      pos[i * 3 + 2] = r * Math.sin(theta) * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.starMat = new THREE.PointsMaterial({
      color: '#e0f2fe',
      size: 1.6,
      transparent: true,
      opacity: 0.78,
      fog: false,
    });
    this.starfield = new THREE.Points(geo, this.starMat);
    this.scene.add(this.starfield);
  }

  _setupStreetLights() {
    // Collect pole placements along main boundary avenues (x = ±62, z = ±62) & major cross axes
    const placements = [];
    const avenueLines = [-DISTRICT_SPACING / 2, DISTRICT_SPACING / 2, -DISTRICT_SPACING, 0, DISTRICT_SPACING];
    const roadOffsets = [-DISTRICT_SPACING / 2, DISTRICT_SPACING / 2];
    const skipCoords = new Set(avenueLines);

    for (const c of roadOffsets) {
      const curbOffset = 8.4;
      for (let d = -182; d <= 182; d += 26) {
        // Avoid intersections and central plaza
        let nearCross = false;
        for (const sc of skipCoords) {
          if (Math.abs(d - sc) < 13) nearCross = true;
        }
        if (nearCross) continue;

        // North-South avenue curbs (both sides)
        placements.push({ x: c - curbOffset, z: d, armDirX: 1, armDirZ: 0 });
        placements.push({ x: c + curbOffset, z: d, armDirX: -1, armDirZ: 0 });
        // East-West avenue curbs (both sides)
        placements.push({ x: d, z: c - curbOffset, armDirX: 0, armDirZ: 1 });
        placements.push({ x: d, z: c + curbOffset, armDirX: 0, armDirZ: -1 });
      }
    }

    // Add perimeter lights around Central Civic Plaza
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const r = 32;
      placements.push({
        x: Math.cos(ang) * r,
        z: Math.sin(ang) * r,
        armDirX: -Math.cos(ang),
        armDirZ: -Math.sin(ang),
      });
    }

    const n = placements.length;
    const poleGeo = new THREE.CylinderGeometry(0.14, 0.2, 6.2, 8);
    const poleMat = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.78, roughness: 0.3 });
    const armGeo = new THREE.BoxGeometry(1.8, 0.14, 0.14);
    const lampGeo = new THREE.BoxGeometry(0.85, 0.16, 0.42);
    this.streetLampMat = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#7dd3fc',
      emissiveIntensity: 2.3,
    });
    const poolGeo = new THREE.CircleGeometry(5.2, 16);
    poolGeo.rotateX(-Math.PI / 2);
    this.streetPoolMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });

    const poles = new THREE.InstancedMesh(poleGeo, poleMat, n);
    const arms = new THREE.InstancedMesh(armGeo, poleMat, n);
    const lamps = new THREE.InstancedMesh(lampGeo, this.streetLampMat, n);
    const pools = new THREE.InstancedMesh(poolGeo, this.streetPoolMat, n);

    const dummy = new THREE.Object3D();
    this.staticPoleColliders = [];

    placements.forEach((p, idx) => {
      const yaw = Math.atan2(-p.armDirZ, p.armDirX);

      // Pole
      dummy.position.set(p.x, 3.1, p.z);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      poles.setMatrixAt(idx, dummy.matrix);

      // Cantilevered arm
      dummy.position.set(p.x + p.armDirX * 0.85, 6.1, p.z + p.armDirZ * 0.85);
      dummy.rotation.set(0, yaw, 0);
      dummy.updateMatrix();
      arms.setMatrixAt(idx, dummy.matrix);

      // Glowing lamp head
      dummy.position.set(p.x + p.armDirX * 1.65, 5.98, p.z + p.armDirZ * 1.65);
      dummy.rotation.set(0, yaw, 0);
      dummy.updateMatrix();
      lamps.setMatrixAt(idx, dummy.matrix);

      // Ground light pool
      dummy.position.set(p.x + p.armDirX * 1.65, 0.08, p.z + p.armDirZ * 1.65);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      pools.setMatrixAt(idx, dummy.matrix);

      this.staticPoleColliders.push({
        minX: p.x - 0.35,
        maxX: p.x + 0.35,
        minZ: p.z - 0.35,
        maxZ: p.z + 0.35,
        height: 6.4,
      });
    });

    this.scene.add(poles, arms, lamps, pools);

    // Real accent PointLights at key avenue intersections for road/vehicle reflections
    this.avenueLights = [];
    const lightSpots = [
      [0, 12, 0],
      [-62, 10, -62],
      [62, 10, -62],
      [-62, 10, 62],
      [62, 10, 62],
    ];
    for (const [lx, ly, lz] of lightSpots) {
      const pl = new THREE.PointLight('#38bdf8', 45, 78, 1.6);
      pl.position.set(lx, ly, lz);
      this.scene.add(pl);
      this.avenueLights.push(pl);
    }
  }

  _setupGroundAndRoads() {
    // Master urban base plane
    const groundGeo = new THREE.PlaneGeometry(1100, 1100);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#090e1c',
      roughness: 0.92,
      metalness: 0.1,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Subtle global architectural grid
    const grid = new THREE.GridHelper(520, 52, '#1e293b', '#111827');
    grid.position.y = 0.02;
    this.scene.add(grid);

    // Main avenues between the 3x3 grid of districts
    // District centers are at -124, 0, +124. Avenues run along x = -62, +62 and z = -62, +62, plus cross axes 0
    const roadTex = getRoadTexture();
    const roadMat = new THREE.MeshStandardMaterial({
      map: roadTex,
      roughness: 0.78,
      metalness: 0.12,
    });

    const avenueCoords = [-DISTRICT_SPACING, 0, DISTRICT_SPACING];
    const roadLength = 420;

    // Cross-avenues through each district center & boundary avenues
    const roadLines = [-DISTRICT_SPACING / 2, DISTRICT_SPACING / 2, ...avenueCoords];
    for (const c of roadLines) {
      const isMainBoundary = Math.abs(Math.abs(c) - DISTRICT_SPACING / 2) < 1;
      const roadW = isMainBoundary ? 15 : 10;

      // North-South road
      const ns = new THREE.Mesh(new THREE.PlaneGeometry(roadW, roadLength), roadMat);
      ns.rotation.x = -Math.PI / 2;
      ns.position.set(c, 0.05, 0);
      ns.receiveShadow = true;
      this.scene.add(ns);

      // East-West road
      const ew = new THREE.Mesh(new THREE.PlaneGeometry(roadLength, roadW), roadMat);
      ew.rotation.x = -Math.PI / 2;
      ew.rotation.z = Math.PI / 2;
      ew.position.set(0, 0.06, c);
      ew.receiveShadow = true;
      this.scene.add(ew);
    }
  }

  loadCity(cityData) {
    this.cityData = cityData;
    // Clear previous city meshes
    while (this.cityGroup.children.length > 0) {
      this.cityGroup.remove(this.cityGroup.children[0]);
    }
    this.clickableTargets = [];
    this.buildingMeshes = [];
    this.animatedHalos = [];
    this.floatingBanners = [];
    this.colliders = [...(this.staticPoleColliders || [])];
    this.districtGateMeshes.clear();

    // 1. Build District Pads, Neon Borders, Signboards & Focused-Mode Toll Gates
    for (const dist of DISTRICTS) {
      const stats = cityData.districtStats[dist.id];
      const cx = stats.centerX;
      const cz = stats.centerZ;
      const size = DISTRICT_HALF_SIZE * 2;

      // District ground plinth
      const padMat = new THREE.MeshStandardMaterial({
        color: stats.fogged ? '#0b101d' : '#10182b',
        roughness: 0.85,
        metalness: 0.15,
      });
      const pad = new THREE.Mesh(new THREE.BoxGeometry(size, 0.16, size), padMat);
      pad.position.set(cx, 0.03, cz);
      pad.receiveShadow = true;
      this.cityGroup.add(pad);

      // Glowing district border outline
      const borderMat = new THREE.MeshStandardMaterial({
        color: dist.color,
        emissive: dist.color,
        emissiveIntensity: stats.fogged ? 0.25 : 1.15,
      });
      const thickness = 0.45;
      const nBar = new THREE.Mesh(new THREE.BoxGeometry(size, 0.22, thickness), borderMat);
      nBar.position.set(cx, 0.16, cz - DISTRICT_HALF_SIZE);
      const sBar = nBar.clone();
      sBar.position.z = cz + DISTRICT_HALF_SIZE;
      const wBar = new THREE.Mesh(new THREE.BoxGeometry(thickness, 0.22, size), borderMat);
      wBar.position.set(cx - DISTRICT_HALF_SIZE, 0.16, cz);
      const eBar = wBar.clone();
      eBar.position.x = cx + DISTRICT_HALF_SIZE;
      this.cityGroup.add(nBar, sBar, wBar, eBar);

      // Overhead District Signboard at south entrance
      const signTex = getDistrictSignTexture(
        dist.shortName,
        `STAGE ${stats.stage} • ${stats.points} PTS • ${stats.solvedCount} SOLVED`,
        dist.color
      );
      const signMat = new THREE.MeshBasicMaterial({ map: signTex });
      const signBoard = new THREE.Mesh(new THREE.BoxGeometry(16, 4.8, 0.4), signMat);
      signBoard.position.set(cx, 11.5, cz + DISTRICT_HALF_SIZE - 2);
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 11.5, 8), borderMat);
      postL.position.set(cx - 7, 5.75, cz + DISTRICT_HALF_SIZE - 2);
      const postR = postL.clone();
      postR.position.x = cx + 7;
      this.cityGroup.add(signBoard, postL, postR);

      // Register signboard post colliders
      this.colliders.push(
        {
          minX: cx - 7 - 0.5,
          maxX: cx - 7 + 0.5,
          minZ: cz + DISTRICT_HALF_SIZE - 2 - 0.5,
          maxZ: cz + DISTRICT_HALF_SIZE - 2 + 0.5,
          height: 11.5,
        },
        {
          minX: cx + 7 - 0.5,
          maxX: cx + 7 + 0.5,
          minZ: cz + DISTRICT_HALF_SIZE - 2 - 0.5,
          maxZ: cz + DISTRICT_HALF_SIZE - 2 + 0.5,
          height: 11.5,
        }
      );

      // Compute stage progress ratio (0..1) for visual progress bar & 3D ground arc
      let stageRatio = 1;
      let nextGoalLabel = 'MAX STAGE 4';
      if (stats.points < 5) {
        stageRatio = stats.points / 5;
        nextGoalLabel = `${stats.points}/5 PTS TO STAGE 2`;
      } else if (stats.points < 15) {
        stageRatio = (stats.points - 5) / 10;
        nextGoalLabel = `${stats.points}/15 PTS TO STAGE 3`;
      } else if (stats.points < 60) {
        stageRatio = (stats.points - 15) / 45;
        nextGoalLabel = `${stats.points}/60 PTS TO STAGE 4`;
      }

      // 3D Ground Progress Arc around District Landmark Plinth
      const arcAngle = Math.max(0.18, stageRatio * Math.PI * 2);
      const progArc = new THREE.Mesh(
        new THREE.TorusGeometry(9.6, 0.28, 8, 40, arcAngle),
        new THREE.MeshStandardMaterial({
          color: dist.glowColor,
          emissive: dist.glowColor,
          emissiveIntensity: 2.0,
        })
      );
      progArc.rotation.x = Math.PI / 2;
      progArc.position.set(cx, 0.3, cz);
      this.cityGroup.add(progArc);

      // Big Floating Sky Banner above each district (always readable from across the city!)
      const skyBannerTex = getSkyBannerTexture(
        dist.name,
        `${stats.solvedCount} SOLVED • ${nextGoalLabel}`,
        `STAGE ${stats.stage} • ${stats.stageName}`,
        dist.glowColor,
        stageRatio
      );
      const bannerSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: skyBannerTex, transparent: true, depthWrite: false })
      );
      const bannerY = Math.max(30, stats.landmarkHeight + 17);
      bannerSprite.position.set(cx, bannerY, cz);
      bannerSprite.scale.set(36, 9.0, 1);
      bannerSprite.userData.baseY = bannerY;
      bannerSprite.userData.phase = dist.gridX * 1.3 + dist.gridZ * 2.1;
      this.floatingBanners.push(bannerSprite);
      this.cityGroup.add(bannerSprite);

      // Subtle holographic vertical light tether from landmark top to sky banner
      const tetherH = Math.max(4, bannerY - stats.landmarkHeight - 4.5);
      const tether = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, tetherH, 8),
        new THREE.MeshBasicMaterial({
          color: dist.glowColor,
          transparent: true,
          opacity: 0.28,
        })
      );
      tether.position.set(cx, stats.landmarkHeight + tetherH / 2 + 1, cz);
      this.cityGroup.add(tether);

      // Focused-mode exit lock barriers on all 4 roads leading out of the district
      const gates = [];
      const gatePositions = [
        { x: cx, z: cz - DISTRICT_HALF_SIZE, rotY: 0 },
        { x: cx, z: cz + DISTRICT_HALF_SIZE, rotY: 0 },
        { x: cx - DISTRICT_HALF_SIZE, z: cz, rotY: Math.PI / 2 },
        { x: cx + DISTRICT_HALF_SIZE, z: cz, rotY: Math.PI / 2 },
      ];
      const barrierMat = new THREE.MeshStandardMaterial({
        color: '#f43f5e',
        emissive: '#f43f5e',
        emissiveIntensity: 1.6,
        transparent: true,
        opacity: 0.42,
      });
      const stripeMat = new THREE.MeshStandardMaterial({
        map: getHazardStripeTexture(),
        roughness: 0.5,
      });

      for (const gp of gatePositions) {
        const gGroup = new THREE.Group();
        gGroup.position.set(gp.x, 0, gp.z);
        gGroup.rotation.y = gp.rotY;

        const field = new THREE.Mesh(new THREE.BoxGeometry(13, 6.5, 0.5), barrierMat);
        field.position.y = 3.25;
        const beam = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.65, 0.8), stripeMat);
        beam.position.y = 6.7;
        gGroup.add(field, beam);
        gGroup.visible = false;
        this.cityGroup.add(gGroup);
        gates.push(gGroup);
      }
      this.districtGateMeshes.set(dist.id, gates);
    }

    // 2. Central Civic Plaza Monument (scaled by user rating & contests)
    this._buildCentralPlaza(cityData);

    // 3. All Solved Problem Buildings & District Landmarks + Solid Colliders
    for (const b of cityData.buildings) {
      const mesh = createBuildingMesh(b, this.clickableTargets);
      if (mesh.userData.floatingHalo) {
        this.animatedHalos.push(mesh.userData.floatingHalo);
      }
      this.buildingMeshes.push({ data: b, mesh });
      this.cityGroup.add(mesh);

      const halfW = b.isLandmark
        ? b.stage === 1
          ? 4.6
          : 7.4
        : (b.width || 6) / 2 + 0.35;
      const halfD = b.isLandmark ? halfW : (b.depth || 6) / 2 + 0.35;
      this.colliders.push({
        minX: b.x - halfW,
        maxX: b.x + halfW,
        minZ: b.z - halfD,
        maxZ: b.z + halfD,
        height: b.height + 1.5,
        mesh,
      });
    }

    // 4. Set player vehicle based on user's rating tier
    this.setVehicle(cityData.tier.vehicleId, cityData.tier.rankColor);
    this._syncGateVisibility();
  }

  _buildCentralPlaza(cityData) {
    const plazaMat = new THREE.MeshStandardMaterial({
      color: '#11192e',
      roughness: 0.7,
      metalness: 0.25,
    });
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(32, 34, 0.35, 32), plazaMat);
    plaza.position.set(0, 0.17, 0);
    plaza.receiveShadow = true;
    this.cityGroup.add(plaza);

    const rankColor = cityData.tier.rankColor || '#38bdf8';
    const glowMat = new THREE.MeshStandardMaterial({
      color: rankColor,
      emissive: rankColor,
      emissiveIntensity: 1.9,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(28, 0.3, 8, 48), glowMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.45;
    this.cityGroup.add(ring);

    // Central CodeVerse Spire
    const spireH = Math.min(58, 12 + (cityData.user.rating || 800) / 70);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#0f172a',
      metalness: 0.88,
      roughness: 0.16,
    });
    const core = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 5.2, spireH, 6), coreMat);
    core.position.y = spireH / 2 + 0.35;
    core.castShadow = true;
    this.cityGroup.add(core);
    this.colliders.push({
      minX: -5.4,
      maxX: 5.4,
      minZ: -5.4,
      maxZ: 5.4,
      height: spireH + 1,
    });

    // Big Central Civic Plaza Sky Banner
    const plazaTex = getSkyBannerTexture(
      `@${cityData.user.handle}'s ${cityData.tier.cityLevel}`,
      `CF ${cityData.user.rating} • ${cityData.totalSolved} SOLVED • ${cityData.totalPoints} PTS`,
      `${cityData.tier.rankTitle} • CODEVERSE`,
      rankColor
    );
    const plazaBanner = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: plazaTex, transparent: true, depthWrite: false })
    );
    const plazaBannerY = spireH + 14;
    plazaBanner.position.set(0, plazaBannerY, 0);
    plazaBanner.scale.set(34, 8.5, 1);
    plazaBanner.userData.baseY = plazaBannerY;
    plazaBanner.userData.phase = 0;
    this.floatingBanners.push(plazaBanner);
    this.cityGroup.add(plazaBanner);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(6.2, 0.28, 12, 36), glowMat);
    halo.position.y = spireH * 0.72;
    halo.rotation.x = Math.PI / 3;
    this.animatedHalos.push(halo);
    this.cityGroup.add(halo);

    // Contest stadiums around plaza (1 per 5 contests, up to 8)
    const stadiumCount = Math.min(8, Math.max(1, Math.ceil((cityData.contests?.length || 1) / 4)));
    for (let i = 0; i < stadiumCount; i++) {
      const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const sx = Math.cos(ang) * 21;
      const sz = Math.sin(ang) * 21;
      const stad = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 2.4, 16), coreMat);
      stad.position.set(sx, 1.2, sz);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.14, 8, 24), glowMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(sx, 2.45, sz);
      this.cityGroup.add(stad, rim);
      this.colliders.push({
        minX: sx - 3.8,
        maxX: sx + 3.8,
        minZ: sz - 3.8,
        maxZ: sz + 3.8,
        height: 3.0,
      });
    }
  }

  setVehicle(vehicleId, color = this.currentRankColor) {
    this.currentVehicleId = vehicleId;
    this.currentRankColor = color;
    while (this.playerGroup.children.length > 0) {
      this.playerGroup.remove(this.playerGroup.children[0]);
    }
    this.playerMesh = buildVehicleMesh(vehicleId, color);
    this.playerGroup.add(this.playerMesh);
    if (!this.playerMesh.userData.canFly) {
      this.playerPos.y = 0;
    }
  }

  setLightingPreset(preset) {
    if (preset === 'day') {
      this.scene.background = new THREE.Color('#7dd3fc');
      this.scene.fog = new THREE.FogExp2('#bae6fd', 0.0012);
      this.ambientLight.intensity = 1.45;
      this.dirLight.intensity = 2.15;
      this.bloomPass.strength = 0.16;
      if (this.skyUniforms) {
        this.skyUniforms.uTopColor.value.set('#0284c7');
        this.skyUniforms.uMidColor.value.set('#38bdf8');
        this.skyUniforms.uHorizonColor.value.set('#e0f2fe');
        this.skyUniforms.uSunDir.value.set(0.42, 0.52, -0.74).normalize();
        this.skyUniforms.uSunColor.value.set('#fef9c3');
        this.skyUniforms.uCloudTint.value.set('#ffffff');
        this.skyUniforms.uCloudStrength.value = 0.55;
      }
      if (this.starMat) this.starMat.opacity = 0.0;
      if (this.streetLampMat) this.streetLampMat.emissiveIntensity = 0.3;
      if (this.streetPoolMat) this.streetPoolMat.opacity = 0.0;
      this.avenueLights?.forEach((l) => (l.intensity = 6));
    } else if (preset === 'sunset') {
      this.scene.background = new THREE.Color('#1e1433');
      this.scene.fog = new THREE.FogExp2('#3b1654', 0.0018);
      this.ambientLight.intensity = 0.95;
      this.dirLight.intensity = 1.6;
      this.bloomPass.strength = 0.36;
      if (this.skyUniforms) {
        this.skyUniforms.uTopColor.value.set('#0f0a2a');
        this.skyUniforms.uMidColor.value.set('#4c1d95');
        this.skyUniforms.uHorizonColor.value.set('#f97316');
        this.skyUniforms.uSunDir.value.set(-0.6, 0.14, -0.78).normalize();
        this.skyUniforms.uSunColor.value.set('#fdba74');
        this.skyUniforms.uCloudTint.value.set('#fb7185');
        this.skyUniforms.uCloudStrength.value = 0.38;
      }
      if (this.starMat) this.starMat.opacity = 0.35;
      if (this.streetLampMat) this.streetLampMat.emissiveIntensity = 1.8;
      if (this.streetPoolMat) this.streetPoolMat.opacity = 0.12;
      this.avenueLights?.forEach((l) => (l.intensity = 32));
    } else {
      // cyber-night
      this.scene.background = new THREE.Color('#070b18');
      this.scene.fog = new THREE.FogExp2('#0c142c', 0.0019);
      this.ambientLight.intensity = 0.85;
      this.dirLight.intensity = 1.75;
      this.bloomPass.strength = 0.42;
      if (this.skyUniforms) {
        this.skyUniforms.uTopColor.value.set('#040818');
        this.skyUniforms.uMidColor.value.set('#0d1b3e');
        this.skyUniforms.uHorizonColor.value.set('#1a2a52');
        this.skyUniforms.uSunDir.value.set(0.45, 0.32, -0.82).normalize();
        this.skyUniforms.uSunColor.value.set('#bae6fd');
        this.skyUniforms.uCloudTint.value.set('#38bdf8');
        this.skyUniforms.uCloudStrength.value = 0.22;
      }
      if (this.starMat) this.starMat.opacity = 0.78;
      if (this.streetLampMat) this.streetLampMat.emissiveIntensity = 2.3;
      if (this.streetPoolMat) this.streetPoolMat.opacity = 0.16;
      this.avenueLights?.forEach((l) => (l.intensity = 45));
    }
  }

  setCameraMode(mode) {
    this.cameraMode = mode;
    this.orbit.enabled = mode === 'overview';
    if (mode === 'overview') {
      this.orbit.target.set(this.playerPos.x, 4, this.playerPos.z);
      this.camera.position.set(this.playerPos.x + 80, 95, this.playerPos.z + 110);
      this.orbit.update();
    }
  }

  teleportToDistrict(districtId) {
    const dist = DISTRICTS.find((d) => d.id === districtId);
    if (!dist) return;
    const cx = dist.gridX * DISTRICT_SPACING;
    const cz = dist.gridZ * DISTRICT_SPACING;
    // Land on the district south entrance avenue so you don't spawn inside the landmark
    this.playerPos.set(cx, this.playerMesh?.userData?.canFly ? 6 : 0, cz + 28);
    this.playerYaw = 0;
    this.playerSpeed = 0;
    if (this.cameraMode === 'overview') {
      this.orbit.target.set(cx, 6, cz);
    }
  }

  teleportToCenter() {
    this.playerPos.set(0, 0, 26);
    this.playerYaw = 0;
    this.playerSpeed = 0;
  }

  updateTimeline(cutoffSec) {
    for (const item of this.buildingMeshes) {
      const b = item.data;
      if (b.isLandmark) continue;
      if (!b.solvedAt) continue;
      item.mesh.visible = b.solvedAt <= cutoffSec;
    }
  }

  setGameMode(mode, focusedCleared = {}) {
    this.gameMode = mode;
    this.focusedCleared = focusedCleared;
    this._syncGateVisibility();
  }

  updateFocusedCleared(focusedCleared) {
    this.focusedCleared = focusedCleared;
    this._syncGateVisibility();
  }

  _syncGateVisibility() {
    for (const [distId, gates] of this.districtGateMeshes.entries()) {
      const cleared = this.focusedCleared[distId] || 0;
      const shouldLock = this.gameMode === 'focused' && cleared < 2 && this.lockedDistrictId === distId;
      for (const g of gates) {
        g.visible = shouldLock;
      }
    }
  }

  setRaceCheckpoints(checkpoints = [], activeIdx = 0) {
    this.raceCheckpoints = checkpoints;
    this.activeCheckpointIdx = activeIdx;
    while (this.checkpointGroup.children.length > 0) {
      this.checkpointGroup.remove(this.checkpointGroup.children[0]);
    }
    checkpoints.forEach((cp, idx) => {
      const isCurrent = idx === activeIdx;
      const isDone = idx < activeIdx;
      const color = isDone ? '#10b981' : isCurrent ? '#f59e0b' : '#475569';
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: isCurrent ? 2.4 : 0.9,
        transparent: true,
        opacity: isDone ? 0.22 : isCurrent ? 0.72 : 0.25,
      });
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, isCurrent ? 90 : 35, 24, 1, true), mat);
      beam.position.set(cp.x, isCurrent ? 45 : 17.5, cp.z);
      this.checkpointGroup.add(beam);

      if (isCurrent) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(6.5, 0.35, 10, 32),
          new THREE.MeshStandardMaterial({
            color: '#fbbf24',
            emissive: '#fbbf24',
            emissiveIntensity: 2.5,
          })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.set(cp.x, 3.2, cp.z);
        this.checkpointGroup.add(ring);
      }
    });
  }

  syncRemotePlayers(players = [], myClientId = null) {
    const activeIds = new Set();
    for (const p of players) {
      if (p.id === myClientId) continue;
      activeIds.add(p.id);
      let entry = this.remotePlayers.get(p.id);
      if (!entry) {
        const group = new THREE.Group();
        const mesh = buildVehicleMesh(p.vehicle || 'car', p.color || '#38bdf8');
        const sprite = createNameplateSprite(p.handle, p.rating, p.color || '#38bdf8');
        sprite.position.set(0, 4.6, 0);
        group.add(mesh, sprite);
        group.position.set(p.x || 0, p.y || 0, p.z || 0);
        this.scene.add(group);
        entry = {
          group,
          mesh,
          vehicle: p.vehicle,
          targetPos: new THREE.Vector3(p.x || 0, p.y || 0, p.z || 0),
          targetYaw: p.yaw || 0,
        };
        this.remotePlayers.set(p.id, entry);
      } else {
        if (p.vehicle && p.vehicle !== entry.vehicle) {
          entry.group.remove(entry.mesh);
          entry.mesh = buildVehicleMesh(p.vehicle, p.color || '#38bdf8');
          entry.group.add(entry.mesh);
          entry.vehicle = p.vehicle;
        }
        entry.targetPos.set(p.x || 0, p.y || 0, p.z || 0);
        entry.targetYaw = p.yaw || 0;
      }
    }

    for (const [id, entry] of this.remotePlayers.entries()) {
      if (!activeIds.has(id)) {
        this.scene.remove(entry.group);
        this.remotePlayers.delete(id);
      }
    }
  }

  setVirtualKey(code, active) {
    if (active) this.keys.add(code);
    else this.keys.delete(code);
  }

  _bindEvents() {
    this._onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      this.keys.add(e.code);
      if (e.code === 'KeyC') {
        const next = this.cameraMode === 'follow' ? 'overview' : 'follow';
        this.setCameraMode(next);
        this.callbacks.onCameraModeChange?.(next);
      }
    };
    this._onKeyUp = (e) => {
      this.keys.delete(e.code);
    };

    const dom = this.renderer.domElement;
    this._onPointerDown = (e) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.lastMouse = { x: e.clientX, y: e.clientY };
    };
    this._onPointerMove = (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastMouse.x;
      const dy = e.clientY - this.lastMouse.y;
      if (Math.hypot(dx, dy) > 4) this.dragMoved = true;
      this.lastMouse = { x: e.clientX, y: e.clientY };
      if (this.cameraMode === 'follow') {
        this.cameraYawOffset -= dx * 0.0055;
        this.cameraPitch = Math.max(0.12, Math.min(1.15, this.cameraPitch + dy * 0.0045));
      }
    };
    this._onPointerUp = (e) => {
      if (!this.dragMoved) {
        this._handlePick(e);
      }
      this.isDragging = false;
    };
    this._onWheel = (e) => {
      if (this.cameraMode === 'follow') {
        this.cameraDist = Math.max(8, Math.min(55, this.cameraDist + e.deltaY * 0.02));
      }
    };
    this._onResize = () => {
      if (!this.container) return;
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer.setSize(w, h);
    };

    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    dom.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    dom.addEventListener('pointerup', this._onPointerUp);
    dom.addEventListener('wheel', this._onWheel, { passive: true });
    window.addEventListener('resize', this._onResize);
  }

  _handlePick(e) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNDC, this.camera);
    const hits = this.raycaster.intersectObjects(this.clickableTargets, false);
    if (hits.length > 0) {
      const building = hits[0].object.userData?.building;
      if (building) {
        this.callbacks.onSelectBuilding?.(building);
      }
    }
  }

  _detectDistrict(x, z) {
    for (const d of DISTRICTS) {
      const cx = d.gridX * DISTRICT_SPACING;
      const cz = d.gridZ * DISTRICT_SPACING;
      if (Math.abs(x - cx) <= DISTRICT_HALF_SIZE - 1 && Math.abs(z - cz) <= DISTRICT_HALF_SIZE - 1) {
        return d.id;
      }
    }
    return null;
  }

  _resolveCollisions(x, y, z, radius = 1.35) {
    let rx = x;
    let rz = z;
    let collided = false;

    for (let pass = 0; pass < 2; pass++) {
      for (const c of this.colliders) {
        if (c.mesh && !c.mesh.visible) continue;
        if (y >= c.height) continue;

        const closestX = Math.max(c.minX, Math.min(rx, c.maxX));
        const closestZ = Math.max(c.minZ, Math.min(rz, c.maxZ));
        const dx = rx - closestX;
        const dz = rz - closestZ;
        const distSq = dx * dx + dz * dz;

        if (distSq < radius * radius) {
          collided = true;
          if (distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const push = radius - dist;
            rx += (dx / dist) * push;
            rz += (dz / dist) * push;
          } else {
            // Inside AABB: push out along nearest edge
            const penLeft = Math.abs(rx - c.minX);
            const penRight = Math.abs(c.maxX - rx);
            const penTop = Math.abs(rz - c.minZ);
            const penBot = Math.abs(c.maxZ - rz);
            const minPen = Math.min(penLeft, penRight, penTop, penBot);
            if (minPen === penLeft) rx = c.minX - radius;
            else if (minPen === penRight) rx = c.maxX + radius;
            else if (minPen === penTop) rz = c.minZ - radius;
            else rz = c.maxZ + radius;
          }
        }
      }
    }

    return { x: rx, z: rz, collided };
  }

  _updatePlayer(dt) {
    const tierInfo = RATING_TIERS.find((t) => t.vehicleId === this.currentVehicleId) || RATING_TIERS[0];
    const boost = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') ? 1.45 : 1.0;
    const maxSpeed = tierInfo.speed * boost;

    const fwd = (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
      (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
    const turn = (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0) -
      (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0);

    if (turn !== 0) {
      this.playerYaw += turn * 2.25 * dt;
    }

    const targetSpeed = fwd * maxSpeed;
    this.playerSpeed += (targetSpeed - this.playerSpeed) * Math.min(1, dt * 6.5);

    const vx = -Math.sin(this.playerYaw) * this.playerSpeed;
    const vz = -Math.cos(this.playerYaw) * this.playerSpeed;

    let nextX = Math.max(-210, Math.min(210, this.playerPos.x + vx * dt));
    let nextZ = Math.max(-210, Math.min(210, this.playerPos.z + vz * dt));

    // Solid object collision resolution (buildings, landmarks, spire, poles)
    const playerRadius = this.currentVehicleId === 'walk' ? 0.85 : 1.45;
    const resolved = this._resolveCollisions(nextX, this.playerPos.y, nextZ, playerRadius);
    nextX = resolved.x;
    nextZ = resolved.z;
    if (resolved.collided) {
      this.playerSpeed *= 0.65;
    }

    // Focused Mode Enforcement: cannot exit locked district until >= 2 tasks solved!
    if (this.gameMode === 'focused' && this.lockedDistrictId) {
      const cleared = this.focusedCleared[this.lockedDistrictId] || 0;
      if (cleared < 2) {
        const d = DISTRICTS.find((x) => x.id === this.lockedDistrictId);
        if (d) {
          const cx = d.gridX * DISTRICT_SPACING;
          const cz = d.gridZ * DISTRICT_SPACING;
          const limit = DISTRICT_HALF_SIZE - 2.2;
          let hitBarrier = false;
          if (nextX > cx + limit) {
            nextX = cx + limit;
            hitBarrier = true;
          } else if (nextX < cx - limit) {
            nextX = cx - limit;
            hitBarrier = true;
          }
          if (nextZ > cz + limit) {
            nextZ = cz + limit;
            hitBarrier = true;
          } else if (nextZ < cz - limit) {
            nextZ = cz - limit;
            hitBarrier = true;
          }
          if (hitBarrier && Date.now() - this.lastTollPopupAt > 1800) {
            this.lastTollPopupAt = Date.now();
            this.callbacks.onFocusedBarrierHit?.(this.lockedDistrictId);
          }
        }
      }
    }

    this.playerPos.x = nextX;
    this.playerPos.z = nextZ;

    // Altitude for Helicopter / Jet
    if (this.playerMesh?.userData?.canFly) {
      const up = this.keys.has('Space') || this.keys.has('KeyE') ? 1 : 0;
      const down = this.keys.has('KeyQ') || this.keys.has('ControlLeft') ? 1 : 0;
      const altDelta = (up - down) * 26 * dt;
      this.playerPos.y = Math.max(0.5, Math.min(72, this.playerPos.y + altDelta));
    } else {
      this.playerPos.y = 0;
    }

    // Subtle walk bobbing & rotor spin
    if (this.playerMesh?.userData?.animType === 'walk' && Math.abs(this.playerSpeed) > 0.5) {
      this.playerMesh.position.y = Math.abs(Math.sin(performance.now() * 0.014)) * 0.25;
    } else if (this.playerMesh) {
      this.playerMesh.position.y = 0;
    }
    if (this.playerMesh?.userData?.rotor) {
      this.playerMesh.userData.rotor.rotation.y += dt * 22;
    }

    this.playerGroup.position.copy(this.playerPos);
    this.playerGroup.rotation.y = this.playerYaw;

    // District entry detection
    const detected = this._detectDistrict(this.playerPos.x, this.playerPos.z);
    if (detected !== this.currentDistrictId) {
      this.currentDistrictId = detected;
      if (this.gameMode === 'focused' && detected && (this.focusedCleared[detected] || 0) < 2) {
        this.lockedDistrictId = detected;
        this._syncGateVisibility();
      } else if (!detected) {
        this.lockedDistrictId = null;
        this._syncGateVisibility();
      }
      this.callbacks.onDistrictChange?.(detected);
    }

    // Multiplayer Race Checkpoint Proximity Check
    if (
      this.gameMode === 'multiplayer' &&
      this.raceCheckpoints.length > 0 &&
      this.activeCheckpointIdx < this.raceCheckpoints.length
    ) {
      const cp = this.raceCheckpoints[this.activeCheckpointIdx];
      const dist2D = Math.hypot(this.playerPos.x - cp.x, this.playerPos.z - cp.z);
      if (dist2D < 8.5 && Date.now() - this.lastCheckpointPopupAt > 2000) {
        this.lastCheckpointPopupAt = Date.now();
        this.callbacks.onReachCheckpoint?.(cp);
      }
    }

    this.callbacks.onPlayerMove?.({
      x: this.playerPos.x,
      y: this.playerPos.y,
      z: this.playerPos.z,
      yaw: this.playerYaw,
      speed: Math.abs(this.playerSpeed),
      vehicle: this.currentVehicleId,
    });
  }

  _updateCamera() {
    if (this.cameraMode === 'overview') {
      this.orbit.update();
      return;
    }
    const angle = this.playerYaw + this.cameraYawOffset;
    const horiz = Math.cos(this.cameraPitch) * this.cameraDist;
    const vert = Math.sin(this.cameraPitch) * this.cameraDist + 2.5;
    const targetCamPos = new THREE.Vector3(
      this.playerPos.x + Math.sin(angle) * horiz,
      this.playerPos.y + vert,
      this.playerPos.z + Math.cos(angle) * horiz
    );
    this.camera.position.lerp(targetCamPos, 0.14);
    this.camera.lookAt(this.playerPos.x, this.playerPos.y + 2.2, this.playerPos.z);
  }

  _animate() {
    this._raf = requestAnimationFrame(() => this._animate());
    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    if (this.skyUniforms) {
      this.skyUniforms.uTime.value = elapsed;
    }

    this._updatePlayer(dt);
    this._updateCamera();

    // Rotate orbital landmark halos
    for (const halo of this.animatedHalos) {
      halo.rotation.z += dt * 0.55;
    }

    // Gentle hover on district sky banners
    for (const banner of this.floatingBanners) {
      banner.position.y = banner.userData.baseY + Math.sin(elapsed * 1.4 + banner.userData.phase) * 0.85;
    }

    // Interpolate remote multiplayer players
    for (const [, entry] of this.remotePlayers) {
      entry.group.position.lerp(entry.targetPos, 0.22);
      entry.group.rotation.y = entry.targetYaw;
      if (entry.mesh?.userData?.rotor) {
        entry.mesh.userData.rotor.rotation.y += dt * 20;
      }
    }

    this.composer.render();
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    const dom = this.renderer.domElement;
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    dom.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    dom.removeEventListener('pointerup', this._onPointerUp);
    dom.removeEventListener('wheel', this._onWheel);
    window.removeEventListener('resize', this._onResize);
    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}
