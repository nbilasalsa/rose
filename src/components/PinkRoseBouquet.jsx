import React, { useEffect, useRef, useState } from 'react';
import cuteMusic from '../assets/cute.mpeg';

export default function PinkRoseBouquet({ className = '' }) {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const [replayKey, setReplayKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          cleanup();
        })
        .catch(() => {
          setIsPlaying(false);
        });
    };

    const cleanup = () => {
      window.removeEventListener('click', tryPlay);
      window.removeEventListener('touchstart', tryPlay);
      window.removeEventListener('keydown', tryPlay);
      window.removeEventListener('pointerdown', tryPlay);
    };

    tryPlay();

    window.addEventListener('click', tryPlay, { passive: true });
    window.addEventListener('touchstart', tryPlay, { passive: true });
    window.addEventListener('keydown', tryPlay, { passive: true });
    window.addEventListener('pointerdown', tryPlay, { passive: true });

    return cleanup;
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const CHARS = ['.', ':', ',', ';', '+', '*', 'x', 'X', '#', '@'];
    const SPARKLE_CHARS = ['*', '+', '.', '·', '✦', '✧'];

    const ROSE_PALETTES = [
      { deep: '#4a0425', outer: '#a21caf', mid: '#f472b6', inner: '#fbcfe8', tip: '#ffffff' },
      { deep: '#500724', outer: '#be123c', mid: '#fb7185', inner: '#fecdd3', tip: '#fff1f2' },
      { deep: '#4c0519', outer: '#be185d', mid: '#ec4899', inner: '#f9a8d4', tip: '#fdf2f8' },
      { deep: '#5b0b2d', outer: '#db2777', mid: '#f472b6', inner: '#fce7f3', tip: '#ffffff' },
      { deep: '#3f0722', outer: '#9d174d', mid: '#f43f5e', inner: '#fda4af', tip: '#fff1f2' },
    ];

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

    const buildAsciiTextPoints = (text) => {
      const off = document.createElement('canvas');
      off.width = 960;
      off.height = 100;
      const octx = off.getContext('2d');
      octx.clearRect(0, 0, off.width, off.height);
      octx.font = 'bold 46px monospace';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = '#ffffff';
      octx.fillText(text, off.width / 2, off.height / 2);

      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const pts = [];
      const step = 4;

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const idx = (y * off.width + x) * 4;
          const a = data[idx + 3];
          if (a > 90) {
            const normA = a / 255;
            const char =
              normA > 0.85 ? '@' : normA > 0.65 ? '#' : normA > 0.45 ? '*' : '+';
            const normX = x / off.width;
            const color =
              normX > 0.35 && normX < 0.65
                ? '#ffffff'
                : normA > 0.78
                ? '#fbcfe8'
                : '#f472b6';
            pts.push({
              ox: x - off.width / 2,
              oy: y - off.height / 2,
              char,
              color,
              normX,
            });
          }
        }
      }
      return pts;
    };

    const asciiTextPts = buildAsciiTextPoints('woi semangat agniy sempronya nyak-!!');

    const roseLayouts = [
      { ox: 0, oy: -465, r: 84, tilt: 0.0, delay: 0.0, pal: 0 },
      { ox: -102, oy: -435, r: 76, tilt: -0.18, delay: 0.05, pal: 1 },
      { ox: 102, oy: -430, r: 78, tilt: 0.18, delay: 0.07, pal: 2 },
      { ox: -198, oy: -380, r: 68, tilt: -0.32, delay: 0.12, pal: 3 },
      { ox: 198, oy: -375, r: 70, tilt: 0.3, delay: 0.14, pal: 4 },
      { ox: -52, oy: -355, r: 78, tilt: -0.08, delay: 0.1, pal: 4 },
      { ox: 56, oy: -350, r: 80, tilt: 0.1, delay: 0.11, pal: 0 },
      { ox: -158, oy: -315, r: 72, tilt: -0.26, delay: 0.16, pal: 1 },
      { ox: 158, oy: -310, r: 72, tilt: 0.25, delay: 0.18, pal: 2 },
      { ox: -255, oy: -285, r: 60, tilt: -0.42, delay: 0.22, pal: 3 },
      { ox: 255, oy: -280, r: 62, tilt: 0.4, delay: 0.24, pal: 4 },
      { ox: -98, oy: -260, r: 74, tilt: -0.16, delay: 0.2, pal: 0 },
      { ox: 0, oy: -265, r: 80, tilt: 0.02, delay: 0.19, pal: 1 },
      { ox: 98, oy: -255, r: 74, tilt: 0.16, delay: 0.21, pal: 2 },
      { ox: -195, oy: -220, r: 64, tilt: -0.34, delay: 0.27, pal: 3 },
      { ox: 195, oy: -215, r: 66, tilt: 0.34, delay: 0.29, pal: 4 },
      { ox: -115, oy: -175, r: 66, tilt: -0.22, delay: 0.32, pal: 0 },
      { ox: 0, oy: -170, r: 72, tilt: 0.0, delay: 0.3, pal: 2 },
      { ox: 118, oy: -172, r: 66, tilt: 0.22, delay: 0.34, pal: 1 },
    ];

    const buildRosePoints = (radius, palette) => {
      const pts = [];
      const layers = 8;

      for (let l = 0; l < layers; l++) {
        const lr = l / (layers - 1);
        const petals = 5 + Math.floor(l * 1.15);
        const angleOffset = l * 0.92;
        const baseR = radius * (0.15 + lr * 0.85);

        const angleSteps = Math.floor(36 + l * 12);
        const radialSteps = Math.floor(4 + l * 2);

        for (let a = 0; a < angleSteps; a++) {
          const theta = (a / angleSteps) * Math.PI * 2;
          const petalShape = Math.cos((theta + angleOffset) * (petals / 2));
          const wave = Math.pow(Math.abs(petalShape), 0.65);
          const curl = Math.sin(theta * petals + l * 0.7) * 0.06;

          for (let s = 0; s < radialSteps; s++) {
            const sr = s / (radialSteps - 1);
            const r = baseR * (0.48 + 0.52 * sr) * (0.76 + 0.3 * wave + curl);

            const px = Math.cos(theta) * r;
            const py = Math.sin(theta) * r * (0.86 - lr * 0.04);

            const edgeGlow = Math.pow(sr, 2.1);
            const depthShade = 0.26 + 0.42 * (1 - lr * 0.45) + 0.38 * edgeGlow;
            const brightness = Math.min(1, Math.max(0.14, depthShade));

            let color;
            if (sr > 0.88 && wave > 0.45) color = palette.tip;
            else if (sr > 0.66) color = lr < 0.45 ? palette.inner : palette.mid;
            else if (sr > 0.36) color = palette.outer;
            else color = palette.deep;

            const charIdx = Math.min(
              CHARS.length - 1,
              Math.floor(brightness * CHARS.length)
            );

            pts.push({ x: px, y: py, color, char: CHARS[charIdx], brightness, lr });
          }
        }
      }
      return pts;
    };

    const generateLeaves = (idx) => [
      { t: 0.25, side: -1, len: 62 + (idx % 3) * 14, angleOffset: -0.38 },
      { t: 0.4, side: 1, len: 68 + (idx % 2) * 12, angleOffset: 0.35 },
      { t: 0.56, side: -1, len: 52 + (idx % 2) * 10, angleOffset: -0.3 },
      { t: 0.7, side: 1, len: 46 + (idx % 3) * 8, angleOffset: 0.28 },
    ];

    const roses = roseLayouts.map((layout, idx) => ({
      ...layout,
      palette: ROSE_PALETTES[layout.pal],
      points: buildRosePoints(layout.r, ROSE_PALETTES[layout.pal]),
      stemCtrlX: layout.ox * 0.32 + (idx % 2 === 0 ? -16 : 16),
      stemCtrlY: layout.oy * 0.48,
      leaves: generateLeaves(idx),
    }));

    const stars = Array.from({ length: 240 }, () => {
      const isSparkle = Math.random() < 0.28;
      return {
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.4 + 0.3,
        alpha: Math.random() * 0.75 + 0.15,
        speed: Math.random() * 0.008 + 0.003,
        phase: Math.random() * Math.PI * 2,
        isSparkle,
        char: SPARKLE_CHARS[Math.floor(Math.random() * SPARKLE_CHARS.length)],
        color: Math.random() < 0.35 ? '#fbcfe8' : Math.random() < 0.25 ? '#fef08a' : '#ffffff',
      };
    });

    const BUTTERFLY_COLORS = [
      { color: '#f9a8d4', accent: '#ffffff' },
      { color: '#fef08a', accent: '#ffffff' },
      { color: '#f472b6', accent: '#fbcfe8' },
      { color: '#e9d5ff', accent: '#ffffff' },
      { color: '#fda4af', accent: '#fff1f2' },
      { color: '#fbcfe8', accent: '#ffffff' },
    ];

    const butterflies = Array.from({ length: 18 }, (_, i) => {
      const pal = BUTTERFLY_COLORS[i % BUTTERFLY_COLORS.length];
      const angle = Math.random() * Math.PI * 2;
      const speed = 42 + Math.random() * 48;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        baseSpeed: speed,
        wobbleFreq: 1.4 + Math.random() * 1.8,
        wobbleAmp: 0.4 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        color: pal.color,
        accent: pal.accent,
        wingSpeed: 9 + Math.random() * 5,
        size: 0.68 + Math.random() * 0.48,
        trail: [],
      };
    });

    const drawButterfly = (x, y, heading, flap, color, accent, s, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(heading + Math.PI / 2);
      ctx.globalAlpha = alpha;

      const wingScaleX = 0.28 + 0.72 * Math.abs(Math.cos(flap));

      ctx.shadowColor = color;
      ctx.shadowBlur = 12 * s;

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side * wingScaleX, 1);

        const grad = ctx.createRadialGradient(8 * s, -4 * s, 1, 10 * s, -2 * s, 18 * s);
        grad.addColorStop(0, accent);
        grad.addColorStop(0.55, color);
        grad.addColorStop(1, color + '88');
        ctx.fillStyle = grad;

        ctx.beginPath();
        ctx.moveTo(0, -2 * s);
        ctx.bezierCurveTo(6 * s, -16 * s, 20 * s, -14 * s, 18 * s, -2 * s);
        ctx.bezierCurveTo(16 * s, 4 * s, 6 * s, 5 * s, 0, 2 * s);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, 1 * s);
        ctx.bezierCurveTo(10 * s, 3 * s, 14 * s, 11 * s, 9 * s, 15 * s);
        ctx.bezierCurveTo(4 * s, 17 * s, 1 * s, 10 * s, 0, 4 * s);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      ctx.shadowBlur = 4 * s;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(0, 1 * s, 1.3 * s, 6 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(0.8, 0.9 * s);
      ctx.beginPath();
      ctx.moveTo(0, -4 * s);
      ctx.quadraticCurveTo(-2.5 * s, -9 * s, -4.5 * s, -11 * s);
      ctx.moveTo(0, -4 * s);
      ctx.quadraticCurveTo(2.5 * s, -9 * s, 4.5 * s, -11 * s);
      ctx.stroke();

      ctx.restore();
    };

    const drawBackWrap = (centerX, baseY, scale, progress, sway) => {
      if (progress <= 0) return;
      const alpha = easeOutCubic(progress);
      ctx.save();
      ctx.translate(centerX + sway * 3, baseY);
      ctx.globalAlpha = alpha;

      const wrapY = -56 * scale;
      const topY = -178 * scale;

      ctx.beginPath();
      ctx.moveTo(-210 * scale, topY + 26 * scale);
      ctx.quadraticCurveTo(-115 * scale, topY - 12 * scale, 0, topY + 14 * scale);
      ctx.quadraticCurveTo(115 * scale, topY - 12 * scale, 210 * scale, topY + 26 * scale);
      ctx.lineTo(42 * scale, wrapY);
      ctx.lineTo(-42 * scale, wrapY);
      ctx.closePath();

      const innerGrad = ctx.createLinearGradient(0, topY, 0, wrapY);
      innerGrad.addColorStop(0, '#f472b6');
      innerGrad.addColorStop(0.35, '#be185d');
      innerGrad.addColorStop(0.8, '#831843');
      innerGrad.addColorStop(1, '#500724');
      ctx.fillStyle = innerGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 240, 246, 0.65)';
      ctx.lineWidth = 1.6 * scale;
      ctx.stroke();

      ctx.save();
      ctx.clip();
      for (let i = -6; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 34 * scale, topY - 10 * scale);
        ctx.lineTo(i * 6 * scale, wrapY + 5 * scale);
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.18)';
        ctx.lineWidth = 12 * scale;
        ctx.stroke();
      }
      ctx.restore();

      ctx.restore();
    };

    const drawFrontWrapAndRibbon = (centerX, baseY, scale, progress, sway) => {
      if (progress <= 0) return;
      const alpha = easeOutCubic(progress);
      ctx.save();
      ctx.translate(centerX + sway * 3, baseY);
      ctx.globalAlpha = alpha;

      const wrapY = -56 * scale;
      const bottomY = 34 * scale;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-34 * scale, wrapY);
      ctx.lineTo(34 * scale, wrapY);
      ctx.lineTo(96 * scale, bottomY);
      ctx.quadraticCurveTo(0, bottomY + 18 * scale, -96 * scale, bottomY);
      ctx.closePath();

      const skirtGrad = ctx.createLinearGradient(-90 * scale, wrapY, 90 * scale, bottomY);
      skirtGrad.addColorStop(0, '#db2777');
      skirtGrad.addColorStop(0.22, '#f9a8d4');
      skirtGrad.addColorStop(0.42, '#fce7f3');
      skirtGrad.addColorStop(0.55, '#f472b6');
      skirtGrad.addColorStop(0.76, '#fbcfe8');
      skirtGrad.addColorStop(1, '#be185d');
      ctx.fillStyle = skirtGrad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 1.4 * scale;
      ctx.stroke();

      ctx.clip();
      const pleats = [-68, -42, -16, 16, 42, 68];
      for (const px of pleats) {
        const g = ctx.createLinearGradient(px * 0.3 * scale, wrapY, px * scale, bottomY);
        g.addColorStop(0, 'rgba(131,24,67,0.28)');
        g.addColorStop(0.5, 'rgba(255,255,255,0.22)');
        g.addColorStop(1, 'rgba(131,24,67,0.24)');
        ctx.beginPath();
        ctx.moveTo(px * 0.3 * scale, wrapY);
        ctx.lineTo((px + 18) * scale, bottomY + 18 * scale);
        ctx.lineTo((px - 10) * scale, bottomY + 18 * scale);
        ctx.closePath();
        ctx.fillStyle = g;
        ctx.fill();
      }
      ctx.restore();

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);

        ctx.shadowColor = 'rgba(0,0,0,0.45)';
        ctx.shadowBlur = 12 * scale;
        ctx.shadowOffsetX = -side * 3 * scale;
        ctx.shadowOffsetY = 4 * scale;

        ctx.beginPath();
        ctx.moveTo(205 * scale, -148 * scale);
        ctx.quadraticCurveTo(132 * scale, -138 * scale, 18 * scale, -62 * scale);
        ctx.lineTo(36 * scale, wrapY);
        ctx.quadraticCurveTo(126 * scale, -84 * scale, 205 * scale, -148 * scale);
        ctx.closePath();

        const flapGrad = ctx.createLinearGradient(18 * scale, -62 * scale, 205 * scale, -148 * scale);
        flapGrad.addColorStop(0, '#be185d');
        flapGrad.addColorStop(0.28, '#ec4899');
        flapGrad.addColorStop(0.62, '#f9a8d4');
        flapGrad.addColorStop(0.88, '#fce7f3');
        flapGrad.addColorStop(1, '#ffffff');
        ctx.fillStyle = flapGrad;
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1.6 * scale;
        ctx.stroke();

        ctx.save();
        ctx.clip();
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          ctx.moveTo(28 * scale, wrapY);
          ctx.lineTo((145 + k * 24) * scale, -155 * scale);
          ctx.strokeStyle = k % 2 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(131,24,67,0.18)';
          ctx.lineWidth = 10 * scale;
          ctx.stroke();
        }
        ctx.restore();

        ctx.restore();
      }

      ctx.save();
      ctx.shadowColor = 'rgba(244, 114, 182, 0.7)';
      ctx.shadowBlur = 16 * scale;

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);

        const tailGrad = ctx.createLinearGradient(6 * scale, wrapY, 64 * scale, bottomY + 14 * scale);
        tailGrad.addColorStop(0, '#be185d');
        tailGrad.addColorStop(0.35, '#f9a8d4');
        tailGrad.addColorStop(0.68, '#fdf2f8');
        tailGrad.addColorStop(1, '#db2777');
        ctx.fillStyle = tailGrad;

        ctx.beginPath();
        ctx.moveTo(4 * scale, wrapY + 4 * scale);
        ctx.quadraticCurveTo(34 * scale, wrapY + 34 * scale, 64 * scale, bottomY + 12 * scale);
        ctx.lineTo(42 * scale, bottomY + 4 * scale);
        ctx.lineTo(32 * scale, bottomY + 18 * scale);
        ctx.quadraticCurveTo(18 * scale, wrapY + 38 * scale, -2 * scale, wrapY + 10 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 1.2 * scale;
        ctx.stroke();

        ctx.restore();
      }

      const bandGrad = ctx.createLinearGradient(-44 * scale, wrapY, 44 * scale, wrapY);
      bandGrad.addColorStop(0, '#be185d');
      bandGrad.addColorStop(0.3, '#f472b6');
      bandGrad.addColorStop(0.5, '#fdf2f8');
      bandGrad.addColorStop(0.7, '#f472b6');
      bandGrad.addColorStop(1, '#be185d');
      ctx.fillStyle = bandGrad;
      ctx.beginPath();
      ctx.roundRect(-42 * scale, wrapY - 8 * scale, 84 * scale, 16 * scale, 7 * scale);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 1.2 * scale;
      ctx.stroke();

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);

        const loopGrad = ctx.createRadialGradient(34 * scale, wrapY - 5 * scale, 4 * scale, 42 * scale, wrapY, 56 * scale);
        loopGrad.addColorStop(0, '#ffffff');
        loopGrad.addColorStop(0.38, '#fbcfe8');
        loopGrad.addColorStop(0.76, '#ec4899');
        loopGrad.addColorStop(1, '#9d174d');
        ctx.fillStyle = loopGrad;

        ctx.beginPath();
        ctx.moveTo(4 * scale, wrapY - 2 * scale);
        ctx.bezierCurveTo(28 * scale, wrapY - 38 * scale, 78 * scale, wrapY - 34 * scale, 76 * scale, wrapY + 2 * scale);
        ctx.bezierCurveTo(74 * scale, wrapY + 32 * scale, 26 * scale, wrapY + 28 * scale, 4 * scale, wrapY + 6 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.88)';
        ctx.lineWidth = 1.3 * scale;
        ctx.stroke();

        ctx.fillStyle = 'rgba(131, 24, 67, 0.36)';
        ctx.beginPath();
        ctx.ellipse(38 * scale, wrapY + 1 * scale, 18 * scale, 6.5 * scale, -0.08, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      const knotGrad = ctx.createRadialGradient(-2 * scale, wrapY - 4 * scale, 2 * scale, 0, wrapY, 18 * scale);
      knotGrad.addColorStop(0, '#ffffff');
      knotGrad.addColorStop(0.45, '#f9a8d4');
      knotGrad.addColorStop(1, '#be185d');
      ctx.fillStyle = knotGrad;
      ctx.beginPath();
      ctx.roundRect(-13 * scale, wrapY - 12 * scale, 26 * scale, 24 * scale, 8 * scale);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.lineWidth = 1.4 * scale;
      ctx.stroke();

      ctx.restore();
      ctx.restore();
    };

    const drawAsciiText = (centerX, scale, elapsed) => {
      const progress = Math.max(0, Math.min(1, (elapsed - 0.8) / 2.0));
      if (progress <= 0) return;

      const ty = Math.max(58, height * 0.145);
      const textScale = Math.min(width / 980, scale * 1.15);
      const charSize = Math.max(4.2, 5.2 * textScale);

      ctx.save();
      ctx.font = `bold ${charSize}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = '#ec4899';
      ctx.shadowBlur = 6 * scale;

      for (let i = 0; i < asciiTextPts.length; i++) {
        const p = asciiTextPts[i];
        if (p.normX > progress * 1.1) continue;
        const localAlpha = Math.min(1, (progress * 1.1 - p.normX) * 6);
        const waveY = Math.sin(elapsed * 2.4 + p.normX * 8) * 1.8 * textScale;
        const archOffset = Math.pow((p.normX - 0.5) * 2, 2) * 34 * textScale;
        ctx.globalAlpha = localAlpha * 0.95;
        ctx.fillStyle = p.color;
        ctx.fillText(
          p.char,
          centerX + p.ox * textScale,
          ty + p.oy * textScale + archOffset + waveY
        );
      }
      ctx.restore();
    };

    const getStemPoint = (t, rose, centerX, baseY, scale, sway) => {
      const p0x = centerX + rose.ox * 0.07 * scale;
      const p0y = baseY;
      const p1x = centerX + rose.stemCtrlX * scale + sway * 7;
      const p1y = baseY + rose.stemCtrlY * scale;
      const p2x = centerX + rose.ox * scale + sway * 16;
      const p2y = baseY + rose.oy * scale;

      const inv = 1 - t;
      return {
        x: inv * inv * p0x + 2 * inv * t * p1x + t * t * p2x,
        y: inv * inv * p0y + 2 * inv * t * p1y + t * t * p2y,
      };
    };

    const startTime = performance.now();
    let lastTime = startTime;

    const render = (now) => {
      const elapsed = (now - startTime) / 1000;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const scale = Math.min(width / 820, height / 740);
      const centerX = width / 2;
      const baseY = height * 0.935;

      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(now * s.speed + s.phase), 2);
        const driftY = (s.y * height - elapsed * 5 * s.r + height * 12) % height;
        const sx = s.x * width;

        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        if (s.isSparkle) {
          ctx.font = `bold ${Math.max(7, (7 + s.r * 3) * scale)}px monospace`;
          ctx.fillText(s.char, sx, driftY);
        } else {
          ctx.beginPath();
          ctx.arc(sx, driftY, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const swayStrength = Math.min(1, Math.max(0, (elapsed - 1.8) / 2.2));
      const sway = Math.sin(now * 0.0011) * swayStrength;

      const wrapProgress = Math.max(0, Math.min(1, (elapsed - 3.8) / 1.4));
      drawBackWrap(centerX, baseY, scale, wrapProgress, sway);

      const stemProgress = easeOutCubic(Math.min(1, elapsed / 1.8));
      const fontSize = Math.max(5.5, 7.6 * scale);
      ctx.font = `bold ${fontSize}px monospace`;

      for (let rIdx = 0; rIdx < roses.length; rIdx++) {
        const rose = roses[rIdx];
        const stemSteps = 50;
        const maxStep = Math.floor(stemSteps * stemProgress);

        for (let i = 0; i <= maxStep; i++) {
          const t = i / stemSteps;
          const pt = getStemPoint(t, rose, centerX, baseY, scale, sway);
          ctx.globalAlpha = 0.92;
          ctx.fillStyle = i % 3 === 0 ? '#4ade80' : '#16a34a';
          ctx.fillText(i % 2 === 0 ? '|' : '/', pt.x, pt.y);
          ctx.fillStyle = '#14532d';
          ctx.fillText(':', pt.x + 1.4 * scale, pt.y);
        }

        for (let lIdx = 0; lIdx < rose.leaves.length; lIdx++) {
          const leaf = rose.leaves[lIdx];
          if (stemProgress < leaf.t) continue;
          const leafGrow = easeOutCubic(Math.min(1, (stemProgress - leaf.t) / 0.25));
          const origin = getStemPoint(leaf.t, rose, centerX, baseY, scale, sway);
          const angle = -Math.PI / 2 + leaf.angleOffset + sway * 0.08;
          const len = leaf.len * scale * leafGrow;
          const steps = 12;

          for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            const spread = Math.sin(u * Math.PI) * (len * 0.14);
            const lx = origin.x + Math.cos(angle) * (u * len);
            const ly = origin.y + Math.sin(angle) * (u * len);
            const px = -Math.sin(angle) * spread;
            const py = Math.cos(angle) * spread;

            ctx.globalAlpha = 0.85 * (0.5 + 0.5 * u);
            ctx.fillStyle = u > 0.65 ? '#86efac' : u > 0.3 ? '#22c55e' : '#15803d';
            ctx.fillText(':', lx, ly);
            if (spread > 1.2) {
              ctx.fillText('.', lx + px, ly + py);
              ctx.fillText('.', lx - px, ly - py);
            }
          }
        }
      }

      drawFrontWrapAndRibbon(centerX, baseY, scale, wrapProgress, sway);

      ctx.font = `bold ${fontSize}px monospace`;
      for (let rIdx = 0; rIdx < roses.length; rIdx++) {
        const rose = roses[rIdx];
        const bloomStart = 1.3 + rose.delay * 2.1;
        const rawBloom = Math.max(0, Math.min(1, (elapsed - bloomStart) / 2.3));
        if (rawBloom <= 0) continue;

        const bloom = easeInOutSine(rawBloom);
        const head = getStemPoint(1, rose, centerX, baseY, scale, sway);

        const glowR = rose.r * scale * (0.5 + 0.9 * bloom);
        const grad = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, glowR);
        grad.addColorStop(0, `${rose.palette.mid}32`);
        grad.addColorStop(0.55, `${rose.palette.outer}12`);
        grad.addColorStop(1, 'transparent');
        ctx.globalAlpha = bloom * 0.85;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(head.x, head.y, glowR, 0, Math.PI * 2);
        ctx.fill();

        const rot = rose.tilt + sway * 0.06;
        const cosR = Math.cos(rot);
        const sinR = Math.sin(rot);
        const expand = 0.16 + 0.84 * bloom;

        const pts = rose.points;
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          if (p.lr > bloom * 1.18) continue;

          const rx = (p.x * cosR - p.y * sinR) * scale * expand;
          const ry = (p.x * sinR + p.y * cosR) * scale * expand;

          ctx.globalAlpha = Math.min(1, p.brightness * (0.35 + 0.65 * bloom));
          ctx.fillStyle = p.color;
          ctx.fillText(p.char, head.x + rx, head.y + ry);
        }
      }

      if (elapsed > 1.0) {
        const bfFade = Math.min(1, (elapsed - 1.0) / 1.4);
        const pad = 40;

        for (let bIdx = 0; bIdx < butterflies.length; bIdx++) {
          const b = butterflies[bIdx];
          const turn = Math.sin(elapsed * b.wobbleFreq + b.phase) * b.wobbleAmp * dt;
          const curAngle = Math.atan2(b.vy, b.vx) + turn;
          b.vx = Math.cos(curAngle) * b.baseSpeed;
          b.vy = Math.sin(curAngle) * b.baseSpeed;

          b.x += b.vx * dt;
          b.y += b.vy * dt;

          if (b.x < -pad) b.x = width + pad;
          else if (b.x > width + pad) b.x = -pad;
          if (b.y < -pad) b.y = height + pad;
          else if (b.y > height + pad) b.y = -pad;

          const heading = Math.atan2(b.vy, b.vx);

          if (Math.random() < 0.7) {
            b.trail.push({
              x: b.x + (Math.random() - 0.5) * 6 * scale,
              y: b.y + (Math.random() - 0.5) * 6 * scale,
              life: 1,
              r: (Math.random() * 2 + 0.7) * scale,
              color: Math.random() < 0.45 ? '#ffffff' : b.color,
              vx: (Math.random() - 0.5) * 0.4,
              vy: Math.random() * 0.3 + 0.08,
            });
          }

          for (let j = b.trail.length - 1; j >= 0; j--) {
            const p = b.trail[j];
            p.life -= 0.024;
            p.x += p.vx;
            p.y += p.vy;

            if (p.life <= 0) {
              b.trail.splice(j, 1);
              continue;
            }

            ctx.save();
            ctx.globalAlpha = p.life * 0.85 * bfFade;
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 7 * p.life * scale;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          const flap = elapsed * b.wingSpeed + b.phase;
          drawButterfly(b.x, b.y, heading, flap, b.color, b.accent, b.size * scale, bfFade);
        }
      }

      drawAsciiText(centerX, scale, elapsed);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [replayKey]);

  return (
    <div className={`relative w-full h-screen bg-black overflow-hidden ${className}`}>
      <audio ref={audioRef} src={cuteMusic} loop autoPlay preload="auto" />
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <button
          onClick={handleReplay}
          className="px-4 py-1.5 rounded-full bg-zinc-900/75 hover:bg-pink-600/80 border border-pink-400/35 text-pink-100 text-xs font-medium backdrop-blur-md transition cursor-pointer shadow-lg shadow-pink-950/30"
        >
          ↻ Replay
        </button>
        <button
          onClick={toggleMusic}
          className="px-4 py-1.5 rounded-full bg-zinc-900/75 hover:bg-pink-600/80 border border-pink-400/35 text-pink-100 text-xs font-medium backdrop-blur-md transition cursor-pointer shadow-lg shadow-pink-950/30"
        >
          {isPlaying ? '♫ Pause' : '♫ Play'}
        </button>
      </div>
    </div>
  );
}