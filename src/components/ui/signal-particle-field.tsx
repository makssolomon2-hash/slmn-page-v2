"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  spreadX: number;
  spreadY: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  pale: boolean;
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

export default function SignalParticleField({
  intro = false,
}: {
  intro?: boolean;
}) {
  const ambientCanvasRef = useRef<HTMLCanvasElement>(null);
  const glyphCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ambientCanvas = ambientCanvasRef.current;
    const glyphCanvas = glyphCanvasRef.current;
    const ambientContext = ambientCanvas?.getContext("2d");
    const glyphContext = glyphCanvas?.getContext("2d");
    if (!ambientCanvas || !glyphCanvas || !ambientContext || !glyphContext) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lightweightMotion = window.matchMedia(
      "(max-width: 1199px), (hover: none), (pointer: coarse)",
    );
    let width = 1;
    let height = 1;
    let ambient: Particle[] = [];
    const glyphByColor: Particle[][] = [[], []];
    const ambientByColor: Particle[][] = [[], []];
    let animationFrame = 0;
    let lastTime = performance.now();
    let lastFrame = lastTime;
    const startedAt = lastTime;
    let pointerX = -1000;
    let pointerY = -1000;
    let pixelRatio = 1;
    const fastInterval = 1000 / 60;
    const lightInterval = 1000 / 30;
    let mobileInterval = lightInterval;
    let previousTick = 0;
    let sampleStart = lastTime;
    let sampleCount = 0;
    let delayedFrames = 0;
    let retryAfter = 0;

    const createGlow = (color: string) => {
      const canvas = document.createElement("canvas");
      canvas.width = 32;
      canvas.height = 32;
      const context = canvas.getContext("2d");
      if (!context) return canvas;
      const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, `rgba(${color}, 0.45)`);
      gradient.addColorStop(0.4, `rgba(${color}, 0.19)`);
      gradient.addColorStop(1, `rgba(${color}, 0)`);
      context.fillStyle = gradient;
      context.fillRect(0, 0, 32, 32);
      return canvas;
    };
    const cyanGlow = createGlow("0, 200, 232");
    const paleGlow = createGlow("215, 247, 251");

    const createParticles = () => {
      const rect = ambientCanvas.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      const lightweight = lightweightMotion.matches;
      pixelRatio = Math.min(window.devicePixelRatio || 1, lightweight ? 0.75 : 1.5);
      ambientCanvas.width = Math.round(width * pixelRatio);
      ambientCanvas.height = Math.round(height * pixelRatio);
      if (lightweight) {
        glyphCanvas.width = 1;
        glyphCanvas.height = 1;
      } else {
        glyphCanvas.width = Math.round(width * pixelRatio);
        glyphCanvas.height = Math.round(height * pixelRatio);
      }
      ambientContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (!lightweight) {
        glyphContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      }

      const glyphPoints: { x: number; y: number }[] = [];
      let shapeCanvas: HTMLCanvasElement | null = null;
      let shapeContext: CanvasRenderingContext2D | null = null;

      if (intro && !lightweight) {
        shapeCanvas = document.createElement("canvas");
        shapeCanvas.width = Math.ceil(width);
        shapeCanvas.height = Math.ceil(height);
        shapeContext = shapeCanvas.getContext("2d", {
          willReadFrequently: true,
        });
      }

      if (shapeCanvas && shapeContext) {
        const mobile = width < 640;
        const fontSize = mobile
          ? Math.min(width * 0.78, height * 0.58, 360)
          : Math.min(width * 0.45, height * 0.7, 500);
        shapeContext.clearRect(0, 0, width, height);
        shapeContext.font = `900 ${fontSize}px "Arial Black", Arial, sans-serif`;
        shapeContext.textAlign = "center";
        shapeContext.textBaseline = "middle";
        shapeContext.fillStyle = "#fff";
        shapeContext.fillText(mobile ? "S" : "SLMN", width / 2, height / 2, width * 0.78);

        const pixels = shapeContext.getImageData(
          0,
          0,
          shapeCanvas.width,
          shapeCanvas.height,
        ).data;
        for (let y = 0; y < height; y += 2) {
          for (let x = 0; x < width; x += 2) {
            if (pixels[(y * shapeCanvas.width + x) * 4 + 3] > 80) {
              glyphPoints.push({ x, y });
            }
          }
        }
      }

      for (let index = glyphPoints.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [glyphPoints[index], glyphPoints[swapIndex]] = [
          glyphPoints[swapIndex],
          glyphPoints[index],
        ];
      }

      const glyphCount = Math.min(glyphPoints.length, 4200);
      const glyphs = glyphPoints.slice(0, glyphCount).map(({ x, y }) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        startX: Math.random() * width,
        startY: Math.random() * height,
        targetX: x,
        targetY: y,
        spreadX: Math.random() * width,
        spreadY: Math.random() * height,
        vx: 0,
        vy: 0,
        size: 0.65 + Math.random() * 1.25,
        phase: Math.random() * Math.PI * 2,
        pale: Math.random() > 0.72,
      }));

      ambient = [];
      const ambientCount = lightweightMotion.matches
        ? Math.min(420, Math.max(180, Math.ceil((width * height) / 2200)))
        : Math.min(4200, Math.max(1500, Math.ceil((width * height) / 260)));
      for (let index = 0; index < ambientCount; index++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 90 + Math.random() * 390;
        const x = Math.random() * width;
        const y = Math.random() * height;
        ambient.push({
          x,
          y,
          startX: x,
          startY: y,
          targetX: x,
          targetY: y,
          spreadX: x,
          spreadY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 0.55 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          pale: Math.random() > 0.74,
        });
      }
      // Bucket once per resize, retaining particle references and the original draw order.
      for (const [index, pale] of [false, true].entries()) {
        glyphByColor[index] = glyphs.filter((particle) => particle.pale === pale);
        ambientByColor[index] = ambient.filter((particle) => particle.pale === pale);
      }
    };

    const draw = (now: number) => {
      const elapsed = now - startedAt;
      const lightweight = lightweightMotion.matches;
      const formation = lightweight || reducedMotion.matches
        ? 1
        : clamp(elapsed / 1800, 0, 1);
      const settle = 1 - (1 - formation) ** 3;
      const dissolve = intro && !lightweight
        ? clamp(window.scrollY / Math.max(window.innerHeight * 0.68, 1), 0, 1)
        : 1;
      const ambientAlpha = reducedMotion.matches
        ? 0.38
        : intro && !lightweight
          ? clamp((elapsed - 1650) / 900, 0, 1)
          : 1;
      const dt = Math.min((now - lastTime) / 1000, 0.035);
      lastTime = now;

      ambientContext.clearRect(0, 0, width, height);
      if (!lightweight) glyphContext.clearRect(0, 0, width, height);

      if (ambientAlpha > 0.05 && !reducedMotion.matches) {
        ambientContext.beginPath();
        for (const particle of ambient) {
          const nextX = particle.x + particle.vx * dt;
          const nextY = particle.y + particle.vy * dt;
          ambientContext.moveTo(particle.x, particle.y);
          ambientContext.lineTo(nextX, nextY);

          particle.x = lightweight && nextX >= 0 && nextX < width
            ? nextX
            : ((nextX % width) + width) % width;
          particle.y = lightweight && nextY >= 0 && nextY < height
            ? nextY
            : ((nextY % height) + height) % height;

          if (!lightweight) {
            const dx = particle.x - pointerX;
            const dy = particle.y - pointerY;
            const distance = Math.abs(dx) < 150 && Math.abs(dy) < 150 ? Math.hypot(dx, dy) : 0;
            if (distance > 0 && distance < 150) {
              const force = (1 - distance / 150) * 190 * dt;
              particle.vx += (dx / distance) * force;
              particle.vy += (dy / distance) * force;
            }
            // Below this component bound the speed cannot reach the cap (360√2 < 520).
            const speed = Math.abs(particle.vx) > 360 || Math.abs(particle.vy) > 360
              ? Math.hypot(particle.vx, particle.vy)
              : 0;
            if (speed > 520) {
              particle.vx = (particle.vx / speed) * 520;
              particle.vy = (particle.vy / speed) * 520;
            }
          }
        }
        ambientContext.globalAlpha = ambientAlpha * (lightweight ? 0.06 : 0.28);
        ambientContext.strokeStyle = "#42dff7";
        ambientContext.lineWidth = 0.65;
        ambientContext.stroke();
      }

      if (!lightweight) {
        glyphContext.globalAlpha = 1;
        for (const [color, glyphs] of glyphByColor.entries()) {
          glyphContext.beginPath();
          for (const particle of glyphs) {
            const targetX =
              particle.targetX +
              (particle.spreadX - particle.targetX) * dissolve;
            const targetY =
              particle.targetY +
              (particle.spreadY - particle.targetY) * dissolve;
            particle.x =
              particle.startX +
              (targetX - particle.startX) * settle +
              Math.sin(
                elapsed * 0.0018 +
                  particle.phase +
                  particle.targetY * 0.025,
              ) *
                (2.4 + dissolve * 4);
            particle.y =
              particle.startY +
              (targetY - particle.startY) * settle +
              Math.cos(
                elapsed * 0.0016 +
                  particle.phase +
                  particle.targetX * 0.014,
              ) *
                (1.8 + dissolve * 4);

            const dx = particle.x - pointerX;
            const dy = particle.y - pointerY;
            const distance = Math.abs(dx) < 125 && Math.abs(dy) < 125 ? Math.hypot(dx, dy) : 0;
            if (distance > 0 && distance < 125) {
              const force = (1 - distance / 125) * 28;
              particle.x += (dx / distance) * force;
              particle.y += (dy / distance) * force;
            }
            glyphContext.rect(
              particle.x - particle.size,
              particle.y - particle.size,
              particle.size * 2,
              particle.size * 2,
            );
          }
          glyphContext.globalAlpha = Math.max(0.82, ambientAlpha);
          glyphContext.fillStyle = color === 1 ? "#dcfaff" : "#00c8e8";
          glyphContext.shadowColor = "transparent";
          glyphContext.shadowBlur = 0;
          glyphContext.fill();
        }
      }

      if (lightweight) {
        ambientContext.globalAlpha = ambientAlpha * 0.86;
        for (const particle of ambient) {
          const radius = particle.size + 4;
          ambientContext.drawImage(
            particle.pale ? paleGlow : cyanGlow,
            particle.x - radius,
            particle.y - radius,
            radius * 2,
            radius * 2,
          );
        }
      } else if (ambientAlpha > 0) {
        for (const [color, group] of ambientByColor.entries()) {
          ambientContext.beginPath();
          for (const particle of group) {
            ambientContext.rect(
              particle.x - particle.size,
              particle.y - particle.size,
              particle.size * 2,
              particle.size * 2,
            );
          }
          ambientContext.globalAlpha = ambientAlpha * 0.86;
          ambientContext.fillStyle = color === 1 ? "#d7f7fb" : "#00c8e8";
          ambientContext.shadowColor = "rgba(0, 200, 232, 0.9)";
          ambientContext.shadowBlur = 4;
          ambientContext.fill();
        }
      }
      ambientContext.shadowBlur = 0;
      ambientContext.globalAlpha = 1;
      glyphContext.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const lightweight = lightweightMotion.matches;
      if (lightweight) {
        if (previousTick) {
          sampleCount++;
          if (now - previousTick > 25) delayedFrames++;
        }
        previousTick = now;

        // Raise the frame rate only when the page is keeping up, and back off under load.
        if (now - sampleStart >= 3000 && sampleCount) {
          const delayedRatio = delayedFrames / sampleCount;
          if (mobileInterval === fastInterval && delayedRatio > 0.1) {
            mobileInterval = lightInterval;
            retryAfter = now + 15000;
          } else if (
            mobileInterval === lightInterval &&
            now >= retryAfter &&
            delayedRatio < 0.03
          ) {
            mobileInterval = fastInterval;
          }
          sampleStart = now;
          sampleCount = 0;
          delayedFrames = 0;
        }
      }

      const sinceLastFrame = now - lastFrame;
      if (!lightweight || sinceLastFrame >= mobileInterval) {
        draw(now);
        lastFrame = lightweight
          ? now - (sinceLastFrame % mobileInterval)
          : now;
      }
      animationFrame = window.requestAnimationFrame(tick);
    };

    const syncMotion = () => {
      window.cancelAnimationFrame(animationFrame);
      lastTime = performance.now();
      lastFrame = lastTime;
      mobileInterval = lightInterval;
      previousTick = 0;
      sampleStart = lastTime;
      sampleCount = 0;
      delayedFrames = 0;
      retryAfter = lastTime + 3000;
      if (document.visibilityState === "visible" && !reducedMotion.matches) {
        animationFrame = window.requestAnimationFrame(tick);
      } else {
        draw(performance.now());
      }
    };

    const syncDeviceMode = () => {
      if (lightweightMotion.matches) {
        window.removeEventListener("pointermove", trackPointer);
      } else {
        window.addEventListener("pointermove", trackPointer, { passive: true });
      }
      createParticles();
      syncMotion();
    };

    const trackPointer = (event: PointerEvent) => {
      const bounds = glyphCanvas.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
    };

    createParticles();
    syncMotion();

    const resizeObserver = new ResizeObserver(() => {
      const rect = ambientCanvas.getBoundingClientRect();
      const nextRatio = Math.min(
        window.devicePixelRatio || 1,
        lightweightMotion.matches ? 0.75 : 1.5,
      );
      if (
        Math.max(rect.width, 1) === width &&
        Math.max(rect.height, 1) === height &&
        nextRatio === pixelRatio
      ) return;
      createParticles();
      if (reducedMotion.matches) draw(performance.now());
    });
    resizeObserver.observe(ambientCanvas);
    if (!lightweightMotion.matches) {
      window.addEventListener("pointermove", trackPointer, { passive: true });
    }
    document.addEventListener("visibilitychange", syncMotion);
    reducedMotion.addEventListener("change", syncMotion);
    lightweightMotion.addEventListener("change", syncDeviceMode);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", trackPointer);
      document.removeEventListener("visibilitychange", syncMotion);
      reducedMotion.removeEventListener("change", syncMotion);
      lightweightMotion.removeEventListener("change", syncDeviceMode);
    };
  }, [intro]);

  return (
    <>
      <canvas
        ref={ambientCanvasRef}
        className="signal-ambient-canvas"
        aria-hidden="true"
      />
      <canvas
        ref={glyphCanvasRef}
        className="signal-glyph-canvas"
        aria-hidden="true"
      />
    </>
  );
}
