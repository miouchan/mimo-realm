import { useRef, useEffect, useState, useCallback } from 'react';
import { GAME_PHASES } from '../engine/gameState';
import {
  drawSky, drawWater, drawLandscape, drawBobber, drawFishingRod,
  drawCharacter, drawRipple, drawRain,
} from '../engine/sprites';

const CANVAS_W = 800;
const CANVAS_H = 500;
const WATER_Y_RATIO = 0.55;

export default function FishingCanvas({ state, onCast, onReleaseCast, onHook }) {
  const canvasRef = useRef(null);
  const frameRef = useRef(0);
  const animRef = useRef(null);
  const [canvasSize, setCanvasSize] = useState({ w: CANVAS_W, h: CANVAS_H });

  // Responsive resize
  useEffect(() => {
    const handleResize = () => {
      const w = Math.min(window.innerWidth, 1200);
      const h = Math.min(window.innerHeight * 0.65, 600);
      setCanvasSize({ w, h });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let running = true;
    const renderLoop = () => {
      if (!running) return;
      const canvas = canvasRef.current;
      if (!canvas) { animRef.current = requestAnimationFrame(renderLoop); return; }
      const ctx = canvas.getContext('2d');
      const { w, h } = canvasSize;
      const waterY = h * WATER_Y_RATIO;
      const frame = frameRef.current;

      ctx.clearRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = false;

      drawSky(ctx, w, waterY, state.timeOfDay, frame);
      drawLandscape(ctx, w, waterY, state.location, frame);
      drawWater(ctx, w, h, waterY, frame, state.timeOfDay);

      if (state.weather === 'rainy' || state.weather === 'stormy') {
        drawRain(ctx, w, h, waterY, frame, state.weather === 'stormy' ? 1.5 : 0.8);
      }

      const charX = w * 0.12;
      const charY = waterY - 5;
      const isCasting = state.phase === GAME_PHASES.CASTING || state.phase === GAME_PHASES.WAITING
        || state.phase === GAME_PHASES.BITE || state.phase === GAME_PHASES.REELING;

      drawCharacter(ctx, charX, charY, frame, isCasting, 1);

      if (state.phase === GAME_PHASES.WAITING || state.phase === GAME_PHASES.BITE || state.phase === GAME_PHASES.REELING) {
        const bobX = charX + state.bobberX;
        const bobY = waterY + 10;
        drawFishingRod(ctx, charX, charY, bobX, bobY, 1);
        drawBobber(ctx, bobX, bobY, frame, state.phase === GAME_PHASES.BITE);
        if (state.phase === GAME_PHASES.WAITING) {
          const rippleR = (frame % 60) * 0.5 + 5;
          drawRipple(ctx, bobX, bobY + 8, rippleR, 1 - (frame % 60) / 60);
        }
        if (state.phase === GAME_PHASES.WAITING || state.phase === GAME_PHASES.BITE) {
          drawUnderwaterFish(ctx, w, h, waterY, frame);
        }
      } else if (state.phase === GAME_PHASES.FISHING) {
        drawFishingRod(ctx, charX, charY, charX + 35, charY - 45, 1);
      }

      if (state.phase === GAME_PHASES.CASTING) {
        drawCastPowerBar(ctx, charX - 20, charY - 80, state.castPower);
        drawFishingRod(ctx, charX, charY, charX + 35, charY - 45, 1);
      }

      if (state.phase === GAME_PHASES.BITE) {
        drawBiteIndicator(ctx, w, waterY, frame);
      }

      drawPhaseText(ctx, w, h, state.phase, frame);

      frameRef.current += 1;
      animRef.current = requestAnimationFrame(renderLoop);
    };
    animRef.current = requestAnimationFrame(renderLoop);
    return () => {
      running = false;
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [canvasSize, state]);

  // Cast power animation
  useEffect(() => {
    if (state.phase !== GAME_PHASES.CASTING) return;
    const interval = setInterval(() => {
      // We simulate the cast power bar oscillating
    }, 30);
    return () => clearInterval(interval);
  }, [state.phase]);

  const handleClick = useCallback(() => {
    if (state.phase === GAME_PHASES.FISHING) {
      onCast();
    } else if (state.phase === GAME_PHASES.CASTING) {
      onReleaseCast();
    } else if (state.phase === GAME_PHASES.BITE) {
      onHook();
    }
  }, [state.phase, onCast, onReleaseCast, onHook]);

  const handleKeyDown = useCallback((e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      handleClick();
    }
  }, [handleClick]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Animate cast power
  useEffect(() => {
    if (state.phase !== GAME_PHASES.CASTING) return;
    let power = 0;
    let dir = 1;
    const interval = setInterval(() => {
      power += dir * 3;
      if (power >= 100) { power = 100; dir = -1; }
      if (power <= 0) { power = 0; dir = 1; }
      // We need to update the parent state, but to keep it smooth,
      // we store it in a ref and read it in the render
      if (canvasRef.current) {
        canvasRef.current.__castPower = power;
      }
    }, 30);
    return () => clearInterval(interval);
  }, [state.phase]);

  // Read cast power from canvas ref for rendering
  useEffect(() => {
    if (state.phase === GAME_PHASES.CASTING) {
      const interval = setInterval(() => {
        const power = canvasRef.current?.__castPower ?? 0;
        // Small hack: store power in a data attribute so releaseCast can read it
        if (canvasRef.current) {
          canvasRef.current.dataset.castPower = power;
        }
      }, 30);
      return () => clearInterval(interval);
    }
  }, [state.phase]);

  return (
    <canvas
      ref={canvasRef}
      width={canvasSize.w}
      height={canvasSize.h}
      onClick={handleClick}
      className="block mx-auto cursor-pointer"
      style={{
        imageRendering: 'pixelated',
        background: '#0a1628',
        borderBottom: '3px solid rgba(212,168,67,0.3)',
      }}
      tabIndex={0}
    />
  );
}

function drawUnderwaterFish(ctx, w, h, waterY, frame) {
  ctx.globalAlpha = 0.3;
  const fishColors = ['#4080d0', '#e08030', '#40b040', '#e04040', '#8040c0'];
  for (let i = 0; i < 5; i++) {
    const x = (i * 157 + frame * (1 + i * 0.3)) % (w + 100) - 50;
    const y = waterY + 40 + i * 30 + Math.sin(frame * 0.05 + i) * 10;
    const size = 12 + (i % 3) * 6;
    const dir = i % 2 === 0 ? 1 : -1;
    ctx.fillStyle = fishColors[i % fishColors.length];
    ctx.save();
    ctx.translate(x, y);
    if (dir < 0) ctx.scale(-1, 1);
    // Simple fish shape
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Tail
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.lineTo(-size - size * 0.4, -size * 0.3);
    ctx.lineTo(-size - size * 0.4, size * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function drawCastPowerBar(ctx, x, y, power) {
  const barW = 12;
  const barH = 60;
  // Background
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.fillRect(x, y, barW, barH);
  ctx.strokeStyle = '#d4a843';
  ctx.lineWidth = 1;
  ctx.strokeRect(x, y, barW, barH);
  // Fill
  const fillH = (power / 100) * barH;
  const grad = ctx.createLinearGradient(x, y + barH, x, y);
  grad.addColorStop(0, '#40c040');
  grad.addColorStop(0.5, '#e8c830');
  grad.addColorStop(1, '#e04040');
  ctx.fillStyle = grad;
  ctx.fillRect(x + 1, y + barH - fillH, barW - 2, fillH);
  // Label
  ctx.fillStyle = '#fff';
  ctx.font = '10px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${Math.round(power)}%`, x + barW / 2, y + barH + 12);
}

function drawBiteIndicator(ctx, w, waterY, frame) {
  const pulse = Math.sin(frame * 0.4) * 0.5 + 0.5;
  ctx.fillStyle = `rgba(255, 50, 50, ${pulse * 0.8})`;
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('! BITE !', w / 2, waterY - 10);
  ctx.fillStyle = '#fff';
  ctx.font = '14px monospace';
  ctx.fillText('Click / Space to Hook!', w / 2, waterY + 10);
}

function drawPhaseText(ctx, w, h, phase, frame) {
  ctx.textAlign = 'center';
  if (phase === GAME_PHASES.FISHING) {
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = '14px monospace';
    ctx.fillText('Click or press Space to cast', w / 2, h - 15);
  } else if (phase === GAME_PHASES.CASTING) {
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.font = '14px monospace';
    ctx.fillText('Release to cast!', w / 2, h - 15);
  } else if (phase === GAME_PHASES.WAITING) {
    const dots = '.'.repeat((Math.floor(frame / 30) % 3) + 1);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '14px monospace';
    ctx.fillText(`Waiting for a bite${dots}`, w / 2, h - 15);
  }
}
