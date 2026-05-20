// Pixel art sprite definitions for the fishing game
// Each sprite is a 2D array of hex color strings (null = transparent)
// All sprites are designed for 48x48 pixel rendering

// Pixel art sprite definitions

// Color palette
const PAL = {
  // Water
  water1: '#1a3a5c', water2: '#1e4d7a', water3: '#2566a0', waterLight: '#3a8fd4',
  waterFoam: '#a8d8ea', waterDeep: '#0e2a42',
  // Sky
  skyDay: '#87ceeb', skyNoon: '#5da9e0', skySunset: '#ff7e47', skyNight: '#0a1628',
  sunYellow: '#ffe066', sunOrange: '#ff9933', moonWhite: '#e8e8f0',
  starWhite: '#ffffff',
  // Land/ground
  sand: '#e6c98a', sandDark: '#c9a860', dirt: '#8b6b3d', dirtDark: '#6b4f2d',
  grass: '#3a8c3a', grassDark: '#2d6b2d', grassLight: '#5ab05a',
  rock: '#7a7a7a', rockDark: '#5a5a5a', rockLight: '#9a9a9a',
  // Wood
  wood: '#8b6b3d', woodDark: '#6b4f2d', woodLight: '#ab8b5d',
  // Fish colors
  fishRed: '#e04040', fishOrange: '#e88030', fishYellow: '#e8c830',
  fishGreen: '#40b040', fishBlue: '#4080d0', fishPurple: '#8040c0',
  fishPink: '#e060a0', fishSilver: '#b0b8c0', fishGold: '#d4a843',
  fishWhite: '#e8e8e8', fishDark: '#2a2a3a',
  // UI
  white: '#ffffff', black: '#000000', red: '#e04040', green: '#40c040',
  gold: '#d4a843', goldLight: '#f0d078',
  // Bobber
  bobberRed: '#e03030', bobberWhite: '#f0f0f0',
  // Line
  line: '#c0c0c0',
};

export function createFishSprite(colors) {
  const { body, belly, fin, eye, mouth } = colors;
  // Generic fish shape — a 16x10 pixel fish scaled to fit in sprite space
  return {
    body, belly, fin, eye: eye || PAL.black, mouth: mouth || PAL.fishRed,
    draw(ctx, x, y, size, direction = 1, frame = 0) {
      const s = size / 16;
      const wobble = Math.sin(frame * 0.1) * 2;
      ctx.save();
      ctx.translate(x, y + wobble);
      if (direction < 0) {
        ctx.scale(-1, 1);
        ctx.translate(-size, 0);
      }
      const h = size * 0.6;
      // Tail
      ctx.fillStyle = fin;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.3);
      ctx.lineTo(s * 3, h * 0.5);
      ctx.lineTo(0, h * 0.7);
      ctx.closePath();
      ctx.fill();
      // Body
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.ellipse(size * 0.55, h * 0.5, size * 0.4, h * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      // Belly
      ctx.fillStyle = belly;
      ctx.beginPath();
      ctx.ellipse(size * 0.55, h * 0.6, size * 0.3, h * 0.2, 0, 0, Math.PI);
      ctx.fill();
      // Dorsal fin
      ctx.fillStyle = fin;
      ctx.beginPath();
      ctx.moveTo(size * 0.4, h * 0.15);
      ctx.lineTo(size * 0.6, 0);
      ctx.lineTo(size * 0.7, h * 0.15);
      ctx.closePath();
      ctx.fill();
      // Eye
      ctx.fillStyle = PAL.white;
      ctx.beginPath();
      ctx.arc(size * 0.75, h * 0.35, s * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = this.eye;
      ctx.beginPath();
      ctx.arc(size * 0.77, h * 0.35, s * 0.8, 0, Math.PI * 2);
      ctx.fill();
      // Mouth
      ctx.fillStyle = this.mouth;
      ctx.beginPath();
      ctx.arc(size * 0.92, h * 0.5, s * 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };
}

export function drawWater(ctx, width, height, waterY, frame, timeOfDay) {
  const colors = getWaterColors(timeOfDay);
  // Water gradient
  const grad = ctx.createLinearGradient(0, waterY, 0, height);
  grad.addColorStop(0, colors.surface);
  grad.addColorStop(0.3, colors.mid);
  grad.addColorStop(1, colors.deep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, waterY, width, height - waterY);
  // Animated wave lines
  ctx.strokeStyle = colors.wave;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.4;
  for (let row = 0; row < 8; row++) {
    const y = waterY + 15 + row * 20;
    ctx.beginPath();
    for (let x = -20; x <= width + 20; x += 4) {
      const wave = Math.sin((x + frame * 2 + row * 40) * 0.03) * 4
        + Math.sin((x + frame * 1.5 + row * 20) * 0.06) * 2;
      if (x === -20) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function drawSky(ctx, width, waterY, timeOfDay, frame) {
  const colors = getSkyColors(timeOfDay);
  const grad = ctx.createLinearGradient(0, 0, 0, waterY);
  grad.addColorStop(0, colors.top);
  grad.addColorStop(1, colors.bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, waterY);
  // Sun or moon
  if (timeOfDay < 0.25 || timeOfDay > 0.75) {
    // Night — moon and stars
    drawMoon(ctx, width * 0.8, waterY * 0.2, 20);
    drawStars(ctx, width, waterY, frame);
  } else {
    // Day — sun
    const sunProgress = (timeOfDay - 0.25) / 0.5;
    const sunX = width * (0.1 + sunProgress * 0.8);
    const sunY = waterY * 0.15 + Math.sin(sunProgress * Math.PI) * (-waterY * 0.15);
    drawSun(ctx, sunX, Math.max(20, sunY + 30), 25, frame, timeOfDay);
  }
  // Clouds
  drawClouds(ctx, width, waterY, frame, timeOfDay);
}

function drawSun(ctx, x, y, r, frame, timeOfDay) {
  const isSunset = timeOfDay > 0.6;
  const color = isSunset ? PAL.sunOrange : PAL.sunYellow;
  ctx.save();
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r + 8 + Math.sin(frame * 0.05) * 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMoon(ctx, x, y, r) {
  ctx.save();
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = PAL.moonWhite;
  ctx.beginPath();
  ctx.arc(x, y, r + 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = PAL.moonWhite;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  // Craters
  ctx.fillStyle = '#c8c8d8';
  ctx.beginPath();
  ctx.arc(x - 5, y - 3, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 4, y + 5, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStars(ctx, width, height, frame) {
  ctx.fillStyle = PAL.starWhite;
  const seed = 42;
  for (let i = 0; i < 40; i++) {
    const sx = ((seed * (i + 1) * 7) % width);
    const sy = ((seed * (i + 1) * 13) % (height * 0.7));
    const twinkle = Math.sin(frame * 0.08 + i * 1.5) * 0.5 + 0.5;
    ctx.globalAlpha = twinkle * 0.8;
    const size = (i % 3 === 0) ? 2 : 1;
    ctx.fillRect(sx, sy, size, size);
  }
  ctx.globalAlpha = 1;
}

function drawClouds(ctx, width, waterY, frame, timeOfDay) {
  const alpha = timeOfDay > 0.2 && timeOfDay < 0.8 ? 0.6 : 0.3;
  ctx.fillStyle = timeOfDay > 0.2 && timeOfDay < 0.8 ? '#ffffff' : '#4a5568';
  ctx.globalAlpha = alpha;
  const clouds = [
    { x: (frame * 0.3) % (width + 200) - 100, y: waterY * 0.15, w: 80, h: 25 },
    { x: (frame * 0.2 + 300) % (width + 200) - 100, y: waterY * 0.3, w: 100, h: 30 },
    { x: (frame * 0.15 + 600) % (width + 200) - 100, y: waterY * 0.1, w: 60, h: 20 },
  ];
  for (const c of clouds) {
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, c.w / 2, c.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(c.x - c.w * 0.3, c.y + 5, c.w * 0.3, c.h * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(c.x + c.w * 0.3, c.y + 3, c.w * 0.25, c.h * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawBobber(ctx, x, y, frame, hasBite) {
  const bob = hasBite
    ? Math.sin(frame * 0.5) * 6
    : Math.sin(frame * 0.06) * 2;
  const dy = y + bob;
  // Bobber stick
  ctx.fillStyle = PAL.woodLight;
  ctx.fillRect(x - 1, dy - 14, 3, 14);
  // Red top
  ctx.fillStyle = PAL.bobberRed;
  ctx.beginPath();
  ctx.ellipse(x + 0.5, dy - 14, 5, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // White bottom
  ctx.fillStyle = PAL.bobberWhite;
  ctx.beginPath();
  ctx.ellipse(x + 0.5, dy - 2, 3, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  // Splash ripples when bite
  if (hasBite && frame % 10 < 5) {
    ctx.strokeStyle = PAL.waterFoam;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.5;
    const r = 8 + (frame % 20);
    ctx.beginPath();
    ctx.ellipse(x, dy + 4, r, r * 0.3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

export function drawFishingRod(ctx, playerX, playerY, bobberX, bobberY, castProgress) {
  if (castProgress <= 0) return;
  const rodTipX = playerX + 30;
  const rodTipY = playerY - 40;
  // Rod body
  ctx.strokeStyle = PAL.wood;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(playerX, playerY);
  ctx.lineTo(rodTipX, rodTipY);
  ctx.stroke();
  ctx.strokeStyle = PAL.woodLight;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(playerX + 15, playerY - 20);
  ctx.lineTo(rodTipX, rodTipY);
  ctx.stroke();
  // Fishing line
  ctx.strokeStyle = PAL.line;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.moveTo(rodTipX, rodTipY);
  const cpX = (rodTipX + bobberX) / 2;
  const cpY = Math.min(rodTipY, bobberY) - 30;
  ctx.quadraticCurveTo(cpX, cpY, bobberX, bobberY);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

export function drawCharacter(ctx, x, y, frame, isCasting, direction = 1) {
  const s = 3; // pixel scale
  ctx.save();
  ctx.translate(x, y);
  if (direction < 0) {
    ctx.scale(-1, 1);
  }
  // Hat
  ctx.fillStyle = '#5b3a1a';
  ctx.fillRect(-4 * s, -16 * s, 8 * s, 2 * s);
  ctx.fillRect(-3 * s, -18 * s, 6 * s, 2 * s);
  // Head
  ctx.fillStyle = '#e8b88a';
  ctx.fillRect(-3 * s, -14 * s, 6 * s, 5 * s);
  // Eyes
  ctx.fillStyle = '#2a2a3a';
  ctx.fillRect(-1 * s, -12 * s, s, s);
  ctx.fillRect(2 * s, -12 * s, s, s);
  // Body (shirt)
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(-3 * s, -9 * s, 6 * s, 6 * s);
  // Arms
  const armAngle = isCasting ? -0.8 : Math.sin(frame * 0.05) * 0.1;
  ctx.fillStyle = '#2563eb';
  ctx.save();
  ctx.translate(3 * s, -8 * s);
  ctx.rotate(armAngle);
  ctx.fillRect(0, 0, 2 * s, 5 * s);
  ctx.fillStyle = '#e8b88a';
  ctx.fillRect(0, 5 * s, 2 * s, 2 * s);
  ctx.restore();
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(-4 * s, -8 * s, s, 5 * s);
  ctx.fillStyle = '#e8b88a';
  ctx.fillRect(-4 * s, -3 * s, s, 2 * s);
  // Pants
  ctx.fillStyle = '#4a3728';
  ctx.fillRect(-3 * s, -3 * s, 3 * s, 5 * s);
  ctx.fillRect(0, -3 * s, 3 * s, 5 * s);
  // Boots
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(-3 * s, 2 * s, 3 * s, 2 * s);
  ctx.fillRect(0, 2 * s, 3 * s, 2 * s);
  ctx.restore();
}

export function drawRipple(ctx, x, y, radius, alpha) {
  ctx.save();
  ctx.strokeStyle = PAL.waterFoam;
  ctx.lineWidth = 1;
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.ellipse(x, y, radius, radius * 0.3, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawRain(ctx, width, height, waterY, frame, intensity) {
  ctx.strokeStyle = '#8ab4f8';
  ctx.lineWidth = 1;
  const count = intensity * 60;
  for (let i = 0; i < count; i++) {
    const rx = (i * 37 + frame * 5) % width;
    const ry = (i * 53 + frame * 12) % (waterY + 20);
    ctx.globalAlpha = 0.3 + Math.random() * 0.3;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 2, ry + 10);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function drawSnow(ctx, width, waterY, frame) {
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 50; i++) {
    const sx = (i * 47 + frame * 0.8 + Math.sin(i + frame * 0.02) * 30) % width;
    const sy = (i * 61 + frame * 1.5) % waterY;
    ctx.globalAlpha = 0.5 + Math.sin(i) * 0.3;
    const size = 2 + (i % 3);
    ctx.beginPath();
    ctx.arc(sx, sy, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawLandscape(ctx, width, waterY, locationId, frame) {
  switch (locationId) {
    case 'lake': drawLakeLandscape(ctx, width, waterY); break;
    case 'river': drawRiverLandscape(ctx, width, waterY); break;
    case 'ocean': drawOceanLandscape(ctx, width, waterY, frame); break;
    case 'enchanted': drawEnchantedLandscape(ctx, width, waterY, frame); break;
    case 'volcanic': drawVolcanicLandscape(ctx, width, waterY, frame); break;
    default: drawLakeLandscape(ctx, width, waterY);
  }
}

function drawLakeLandscape(ctx, width, waterY) {
  // Gentle hills
  ctx.fillStyle = PAL.grassDark;
  ctx.beginPath();
  ctx.moveTo(0, waterY);
  for (let x = 0; x <= width; x += 10) {
    const h = Math.sin(x * 0.008) * 25 + Math.sin(x * 0.015) * 15;
    ctx.lineTo(x, waterY - 40 - h);
  }
  ctx.lineTo(width, waterY);
  ctx.closePath();
  ctx.fill();
  // Grass patches
  ctx.fillStyle = PAL.grass;
  ctx.beginPath();
  ctx.moveTo(0, waterY);
  for (let x = 0; x <= width; x += 10) {
    const h = Math.sin(x * 0.008) * 20 + Math.sin(x * 0.015) * 10;
    ctx.lineTo(x, waterY - 30 - h);
  }
  ctx.lineTo(width, waterY);
  ctx.closePath();
  ctx.fill();
  // Trees
  drawTree(ctx, 60, waterY - 55, 1.2);
  drawTree(ctx, width - 80, waterY - 50, 1);
  drawTree(ctx, width * 0.3, waterY - 60, 0.8);
  // Dock
  drawDock(ctx, width * 0.15, waterY);
}

function drawRiverLandscape(ctx, width, waterY) {
  // Rocky terrain
  ctx.fillStyle = PAL.dirtDark;
  ctx.beginPath();
  ctx.moveTo(0, waterY);
  for (let x = 0; x <= width; x += 10) {
    const h = Math.sin(x * 0.01) * 30 + Math.cos(x * 0.02) * 20;
    ctx.lineTo(x, waterY - 50 - h);
  }
  ctx.lineTo(width, waterY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PAL.dirt;
  ctx.beginPath();
  ctx.moveTo(0, waterY);
  for (let x = 0; x <= width; x += 10) {
    const h = Math.sin(x * 0.01) * 20 + Math.cos(x * 0.02) * 15;
    ctx.lineTo(x, waterY - 35 - h);
  }
  ctx.lineTo(width, waterY);
  ctx.closePath();
  ctx.fill();
  // Rocks
  drawRock(ctx, 40, waterY - 20, 20);
  drawRock(ctx, width - 50, waterY - 15, 15);
  drawRock(ctx, width * 0.5, waterY - 5, 12);
  // Pine trees
  drawPineTree(ctx, 80, waterY - 60, 1.2);
  drawPineTree(ctx, width - 70, waterY - 55, 1);
}

function drawOceanLandscape(ctx, width, waterY, frame) {
  // Sandy beach
  ctx.fillStyle = PAL.sand;
  ctx.beginPath();
  ctx.moveTo(0, waterY + 5);
  for (let x = 0; x <= width; x += 10) {
    ctx.lineTo(x, waterY - 10 + Math.sin(x * 0.02) * 5);
  }
  ctx.lineTo(width, waterY + 5);
  ctx.closePath();
  ctx.fill();
  // Pier
  drawPier(ctx, width * 0.2, waterY);
  // Palm trees
  drawPalmTree(ctx, width * 0.85, waterY - 20, frame);
  // Seagulls
  drawSeagull(ctx, (frame * 0.5) % (width + 100) - 50, waterY * 0.3 + Math.sin(frame * 0.03) * 10, frame);
  drawSeagull(ctx, (frame * 0.3 + 200) % (width + 100) - 50, waterY * 0.2 + Math.sin(frame * 0.04) * 8, frame);
}

function drawEnchantedLandscape(ctx, width, waterY, frame) {
  // Mystical ground
  ctx.fillStyle = '#1a2a1a';
  ctx.beginPath();
  ctx.moveTo(0, waterY);
  for (let x = 0; x <= width; x += 10) {
    const h = Math.sin(x * 0.012) * 30 + Math.sin(x * 0.025) * 15;
    ctx.lineTo(x, waterY - 45 - h);
  }
  ctx.lineTo(width, waterY);
  ctx.closePath();
  ctx.fill();
  // Glowing mushrooms
  drawGlowMushroom(ctx, 50, waterY - 25, frame);
  drawGlowMushroom(ctx, width - 60, waterY - 20, frame);
  drawGlowMushroom(ctx, width * 0.4, waterY - 30, frame);
  // Magic trees
  drawMagicTree(ctx, 90, waterY - 60, frame);
  drawMagicTree(ctx, width - 90, waterY - 55, frame);
  // Fireflies
  for (let i = 0; i < 15; i++) {
    const fx = (i * 73 + Math.sin(frame * 0.03 + i) * 40) % width;
    const fy = waterY - 20 - (i * 31) % 80;
    const glow = Math.sin(frame * 0.1 + i * 2) * 0.5 + 0.5;
    ctx.fillStyle = '#aaff44';
    ctx.globalAlpha = glow * 0.8;
    ctx.beginPath();
    ctx.arc(fx, fy, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = glow * 0.3;
    ctx.beginPath();
    ctx.arc(fx, fy, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawVolcanicLandscape(ctx, width, waterY, frame) {
  // Dark volcanic rock
  ctx.fillStyle = '#2a1a1a';
  ctx.beginPath();
  ctx.moveTo(0, waterY);
  for (let x = 0; x <= width; x += 10) {
    const h = Math.sin(x * 0.01) * 25 + Math.cos(x * 0.018) * 20;
    ctx.lineTo(x, waterY - 40 - h);
  }
  ctx.lineTo(width, waterY);
  ctx.closePath();
  ctx.fill();
  // Volcano in background
  ctx.fillStyle = '#3a2020';
  ctx.beginPath();
  ctx.moveTo(width * 0.6, waterY - 60);
  ctx.lineTo(width * 0.5, waterY * 0.1);
  ctx.lineTo(width * 0.55, waterY * 0.05);
  ctx.lineTo(width * 0.65, waterY * 0.05);
  ctx.lineTo(width * 0.7, waterY * 0.1);
  ctx.lineTo(width * 0.8, waterY - 60);
  ctx.closePath();
  ctx.fill();
  // Lava glow
  ctx.fillStyle = '#ff4400';
  ctx.globalAlpha = 0.4 + Math.sin(frame * 0.05) * 0.2;
  ctx.beginPath();
  ctx.ellipse(width * 0.6, waterY * 0.08, 15, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  // Smoke
  for (let i = 0; i < 5; i++) {
    const sx = width * 0.6 + Math.sin(frame * 0.02 + i * 2) * 15;
    const sy = waterY * 0.05 - (frame * 0.5 + i * 20) % 60;
    ctx.fillStyle = '#555555';
    ctx.globalAlpha = 0.3 - ((frame * 0.5 + i * 20) % 60) / 200;
    ctx.beginPath();
    ctx.arc(sx, sy, 8 + i * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Hot rocks
  drawLavaRock(ctx, 50, waterY - 15, frame);
  drawLavaRock(ctx, width - 60, waterY - 10, frame);
}

// Helper draw functions
function drawTree(ctx, x, y, scale) {
  const s = scale;
  ctx.fillStyle = PAL.woodDark;
  ctx.fillRect(x - 3 * s, y, 6 * s, 20 * s);
  ctx.fillStyle = PAL.grassDark;
  ctx.beginPath();
  ctx.moveTo(x, y - 30 * s);
  ctx.lineTo(x - 20 * s, y + 5);
  ctx.lineTo(x + 20 * s, y + 5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PAL.grass;
  ctx.beginPath();
  ctx.moveTo(x, y - 20 * s);
  ctx.lineTo(x - 15 * s, y + 5);
  ctx.lineTo(x + 15 * s, y + 5);
  ctx.closePath();
  ctx.fill();
}

function drawPineTree(ctx, x, y, scale) {
  const s = scale;
  ctx.fillStyle = PAL.woodDark;
  ctx.fillRect(x - 2 * s, y, 4 * s, 18 * s);
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i === 0 ? '#1a4a1a' : '#2a5a2a';
    const w = (18 - i * 5) * s;
    const ty = y - (10 + i * 12) * s;
    ctx.beginPath();
    ctx.moveTo(x, ty);
    ctx.lineTo(x - w, ty + 15 * s);
    ctx.lineTo(x + w, ty + 15 * s);
    ctx.closePath();
    ctx.fill();
  }
}

function drawPalmTree(ctx, x, y, frame) {
  ctx.fillStyle = '#8b6b3d';
  ctx.beginPath();
  ctx.moveTo(x - 4, y);
  ctx.quadraticCurveTo(x + 5, y - 40, x + 2, y - 70);
  ctx.lineTo(x + 6, y - 70);
  ctx.quadraticCurveTo(x + 9, y - 40, x + 4, y);
  ctx.closePath();
  ctx.fill();
  // Leaves
  const leafColor = '#2a7a2a';
  const sway = Math.sin(frame * 0.03) * 3;
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
    ctx.strokeStyle = leafColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 4, y - 70);
    ctx.quadraticCurveTo(
      x + 4 + Math.cos(angle) * 25 + sway,
      y - 70 + Math.sin(angle) * 15,
      x + 4 + Math.cos(angle) * 35 + sway,
      y - 70 + Math.sin(angle) * 25 + 5
    );
    ctx.stroke();
  }
}

function drawDock(ctx, x, y) {
  ctx.fillStyle = PAL.wood;
  ctx.fillRect(x, y - 5, 60, 5);
  ctx.fillStyle = PAL.woodDark;
  ctx.fillRect(x + 5, y, 4, 15);
  ctx.fillRect(x + 25, y, 4, 15);
  ctx.fillRect(x + 50, y, 4, 15);
  // Planks
  ctx.fillStyle = PAL.woodLight;
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(x + i * 10, y - 5, 9, 2);
  }
}

function drawPier(ctx, x, y) {
  ctx.fillStyle = PAL.wood;
  ctx.fillRect(x, y - 8, 80, 8);
  ctx.fillStyle = PAL.woodDark;
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(x + 5 + i * 22, y, 5, 20);
  }
  ctx.fillStyle = PAL.woodLight;
  for (let i = 0; i < 8; i++) {
    ctx.fillRect(x + i * 10, y - 8, 9, 3);
  }
}

function drawRock(ctx, x, y, size) {
  ctx.fillStyle = PAL.rockDark;
  ctx.beginPath();
  ctx.ellipse(x, y, size, size * 0.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PAL.rock;
  ctx.beginPath();
  ctx.ellipse(x - 2, y - 2, size * 0.8, size * 0.45, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PAL.rockLight;
  ctx.beginPath();
  ctx.ellipse(x - 3, y - 4, size * 0.3, size * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawGlowMushroom(ctx, x, y, frame) {
  const glow = Math.sin(frame * 0.08) * 0.3 + 0.7;
  ctx.fillStyle = '#e8e0d0';
  ctx.fillRect(x - 1, y, 3, 10);
  ctx.fillStyle = `rgba(100, 255, 100, ${glow})`;
  ctx.beginPath();
  ctx.ellipse(x, y, 8, 5, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = `rgba(100, 255, 100, ${glow * 0.3})`;
  ctx.beginPath();
  ctx.arc(x, y - 2, 12, 0, Math.PI * 2);
  ctx.fill();
}

function drawMagicTree(ctx, x, y, frame) {
  ctx.fillStyle = '#4a3a5a';
  ctx.fillRect(x - 4, y, 8, 25);
  ctx.fillStyle = '#5a3a7a';
  ctx.beginPath();
  ctx.arc(x, y - 15, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7a4aaa';
  ctx.beginPath();
  ctx.arc(x, y - 20, 16, 0, Math.PI * 2);
  ctx.fill();
  // Sparkles
  for (let i = 0; i < 5; i++) {
    const angle = frame * 0.03 + (i * Math.PI * 2) / 5;
    const r = 18 + Math.sin(frame * 0.05 + i) * 5;
    const sx = x + Math.cos(angle) * r;
    const sy = y - 15 + Math.sin(angle) * r;
    ctx.fillStyle = '#aa88ff';
    ctx.globalAlpha = Math.sin(frame * 0.1 + i * 1.5) * 0.5 + 0.5;
    ctx.beginPath();
    ctx.arc(sx, sy, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawLavaRock(ctx, x, y, frame) {
  ctx.fillStyle = '#3a2020';
  ctx.beginPath();
  ctx.ellipse(x, y, 15, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Lava cracks
  ctx.strokeStyle = '#ff6600';
  ctx.globalAlpha = 0.5 + Math.sin(frame * 0.1) * 0.3;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x - 8, y);
  ctx.lineTo(x - 2, y - 3);
  ctx.lineTo(x + 5, y + 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function drawSeagull(ctx, x, y, frame) {
  const wingAngle = Math.sin(frame * 0.15) * 0.5;
  ctx.strokeStyle = '#e8e8e8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 10, y + wingAngle * 8);
  ctx.quadraticCurveTo(x - 3, y - 5 - wingAngle * 5, x, y);
  ctx.quadraticCurveTo(x + 3, y - 5 - wingAngle * 5, x + 10, y + wingAngle * 8);
  ctx.stroke();
}

function getSkyColors(timeOfDay) {
  if (timeOfDay < 0.2) return { top: '#0a0a20', bottom: '#1a1a40' }; // night
  if (timeOfDay < 0.3) return { top: '#2a1a40', bottom: '#ff7e47' }; // dawn
  if (timeOfDay < 0.6) return { top: '#4a9ae0', bottom: '#87ceeb' }; // day
  if (timeOfDay < 0.75) return { top: '#e07030', bottom: '#ff9933' }; // sunset
  return { top: '#0a0a20', bottom: '#1a1a40' }; // night
}

function getWaterColors(timeOfDay) {
  if (timeOfDay < 0.2 || timeOfDay >= 0.75) {
    return { surface: '#0a1a30', mid: '#081428', deep: '#040a18', wave: '#1a3a5c' };
  }
  if (timeOfDay < 0.3) {
    return { surface: '#1a3050', mid: '#142840', deep: '#0a1a30', wave: '#2a5070' };
  }
  if (timeOfDay < 0.6) {
    return { surface: '#1a4a6a', mid: '#153a5a', deep: '#0e2a42', wave: '#3a8fd4' };
  }
  return { surface: '#2a3a50', mid: '#1a2a40', deep: '#0e1a30', wave: '#4a6a80' };
}

export { PAL };
