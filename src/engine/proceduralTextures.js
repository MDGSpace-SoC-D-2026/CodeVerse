import * as THREE from 'three';

const textureCache = new Map();

export function getWindowFacadeTexture({
  accentColor = '#38bdf8',
  baseColor = '#0f172a',
  litRatio = 0.65,
  rows = 16,
  cols = 8,
  circuitStyle = false,
  key = 'default',
} = {}) {
  const cacheKey = `win:${key}:${accentColor}:${baseColor}:${litRatio}:${rows}:${cols}:${circuitStyle}`;
  if (textureCache.has(cacheKey)) return textureCache.get(cacheKey);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Base metallic/glass facade
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 512);

  // Subtle vertical structural mullions
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let c = 0; c <= cols; c++) {
    ctx.fillRect((c * 256) / cols - 1, 0, 2, 512);
  }

  // Horizontal floor slabs
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  for (let r = 0; r <= rows; r++) {
    ctx.fillRect(0, (r * 512) / rows - 2, 256, 4);
  }

  // Deterministic pseudo-random for crisp window lighting
  let seed = 1337;
  for (let i = 0; i < cacheKey.length; i++) {
    seed = (seed * 31 + cacheKey.charCodeAt(i)) >>> 0;
  }
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const cellW = 256 / cols;
  const cellH = 512 / rows;

  for (let r = 0; r < rows; r++) {
    const floorLit = rand() < litRatio + 0.15;
    for (let c = 0; c < cols; c++) {
      const isLit = floorLit && rand() < litRatio;
      const x = c * cellW + 4;
      const y = r * cellH + 5;
      const w = cellW - 8;
      const h = cellH - 10;

      if (isLit) {
        const warm = rand() < 0.25;
        ctx.fillStyle = warm ? '#fde68a' : accentColor;
        ctx.globalAlpha = 0.65 + rand() * 0.35;
        ctx.fillRect(x, y, w, h);
        ctx.globalAlpha = 1;
      } else {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x, y, w, h);
      }
    }
  }

  // Optional futuristic circuit lines (inspired by reference design)
  if (circuitStyle) {
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.8;
    for (let i = 0; i < 6; i++) {
      const sx = Math.floor(rand() * cols) * cellW + cellW / 2;
      const sy = Math.floor(rand() * rows) * cellH;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx, sy + 64);
      ctx.lineTo(sx + (rand() > 0.5 ? 32 : -32), sy + 96);
      ctx.lineTo(sx + (rand() > 0.5 ? 32 : -32), sy + 180);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(cacheKey, tex);
  return tex;
}

export function getEmissiveWindowTexture({
  accentColor = '#38bdf8',
  litRatio = 0.65,
  rows = 16,
  cols = 8,
  circuitStyle = false,
  key = 'default',
} = {}) {
  return getWindowFacadeTexture({
    accentColor,
    baseColor: '#000000',
    litRatio,
    rows,
    cols,
    circuitStyle,
    key: `emissive:${key}`,
  });
}

export function getRoadTexture() {
  if (textureCache.has('road')) return textureCache.get('road');
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Asphalt base
  ctx.fillStyle = '#131926';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle asphalt noise
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect((i * 73) % 256, (i * 137) % 256, 2, 2);
  }

  // Side curbs
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 0, 14, 256);
  ctx.fillRect(242, 0, 14, 256);

  // Edge lane lines
  ctx.fillStyle = '#38bdf8';
  ctx.globalAlpha = 0.35;
  ctx.fillRect(18, 0, 3, 256);
  ctx.fillRect(235, 0, 3, 256);
  ctx.globalAlpha = 1;

  // Center dashed line
  ctx.fillStyle = '#e2e8f0';
  for (let y = 10; y < 256; y += 44) {
    ctx.fillRect(125, y, 6, 24);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 24);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set('road', tex);
  return tex;
}

export function getHazardStripeTexture() {
  if (textureCache.has('hazard')) return textureCache.get('hazard');
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#111827';
  for (let i = -128; i < 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 16, 0);
    ctx.lineTo(i - 112, 128);
    ctx.lineTo(i - 128, 128);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set('hazard', tex);
  return tex;
}

export function getHelipadTexture(accentColor = '#38bdf8') {
  const key = `helipad:${accentColor}`;
  if (textureCache.has(key)) return textureCache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 128, 92, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(78, 72, 22, 112);
  ctx.fillRect(156, 72, 22, 112);
  ctx.fillRect(78, 117, 100, 22);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getDistrictSignTexture(title, subtitle, color) {
  const key = `sign:${title}:${subtitle}:${color}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#090d1a';
  ctx.fillRect(0, 0, 512, 160);

  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 500, 148);

  ctx.fillStyle = color;
  ctx.fillRect(6, 6, 14, 148);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 34px Space Grotesk, Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title.toUpperCase(), 262, 68);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 22px JetBrains Mono, monospace';
  ctx.fillText(subtitle, 262, 116);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getSkyBannerTexture(
  title,
  subtitle,
  stageBadge,
  color = '#38bdf8',
  progressRatio = null
) {
  const key = `skybanner:${title}:${subtitle}:${stageBadge}:${color}:${progressRatio}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Deep translucent glass backing
  ctx.fillStyle = 'rgba(6, 10, 24, 0.88)';
  ctx.beginPath();
  ctx.roundRect(14, 18, 996, 220, 28);
  ctx.fill();

  // Glowing outer border
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.roundRect(14, 18, 996, 220, 28);
  ctx.stroke();

  // Top accent bar
  ctx.fillStyle = color;
  ctx.fillRect(46, 18, 932, 10);

  // Stage pill
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(332, 38, 360, 36, 18);
  ctx.fill();

  ctx.fillStyle = '#040711';
  ctx.font = '800 21px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  ctx.fillText(stageBadge.toUpperCase(), 512, 63);

  // Huge district title
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 58px Orbitron, Space Grotesk, sans-serif';
  ctx.fillText(title.toUpperCase(), 512, 134);

  // Subtitle stats
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 24px JetBrains Mono, monospace';
  ctx.fillText(subtitle, 512, 178);

  // Visual Progress Bar
  if (typeof progressRatio === 'number') {
    const barW = 720;
    const barH = 14;
    const bx = (1024 - barW) / 2;
    const by = 198;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.beginPath();
    ctx.roundRect(bx, by, barW, barH, 7);
    ctx.fill();

    const fillW = Math.max(24, Math.min(barW, barW * progressRatio));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(bx, by, fillW, barH, 7);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function createNameplateSprite(handle, rating, color = '#38bdf8') {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(9, 13, 26, 0.86)';
  ctx.beginPath();
  ctx.roundRect(8, 10, 344, 76, 18);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(8, 10, 344, 76, 18);
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${handle} • ${rating}`, 180, 58);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(8.5, 2.3, 1);
  return sprite;
}
