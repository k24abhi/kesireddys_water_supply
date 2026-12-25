"use client";

import { useEffect, useRef } from "react";

export function WaterCaustics() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let frameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00042;
      ctx.clearRect(0, 0, width, height);

      // Soft aqua plaster tint on the lit side
      const base = ctx.createLinearGradient(width * 0.25, 0, width, height);
      base.addColorStop(0, "rgba(218, 238, 244, 0)");
      base.addColorStop(0.5, "rgba(199, 229, 239, 0.36)");
      base.addColorStop(1, "rgba(176, 217, 231, 0.44)");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, width, height);

      // Subtle overlapping water caustic ribbons
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const rows = 10;
      const stepX = 36;

      for (let r = 0; r < rows; r++) {
        const yBase = (height / (rows - 1)) * r;
        ctx.beginPath();

        for (let x = 0; x <= width + stepX; x += stepX) {
          const waveA = Math.sin(x * 0.009 + t * 1.4 + r * 0.9) * 26;
          const waveB = Math.cos(x * 0.015 - t * 1.1 + r * 1.5) * 14;
          const y = yBase + waveA + waveB;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          r % 2 === 0
            ? "rgba(255, 255, 255, 0.58)"
            : "rgba(232, 248, 253, 0.4)";
        ctx.lineWidth = r % 3 === 0 ? 2.2 : 1.2;
        ctx.stroke();
      }

      // Soft secondary cross-net
      const cols = 8;
      for (let c = 0; c < cols; c++) {
        const xBase = width * 0.3 + ((width * 0.75) / cols) * c;
        ctx.beginPath();

        for (let y = 0; y <= height + 40; y += 40) {
          const drift =
            Math.sin(y * 0.011 + t * 1.2 + c * 1.1) * 24 +
            Math.cos(y * 0.007 - t * 0.8 + c * 0.7) * 12;
          const x = xBase + drift;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      ctx.restore();
    };

    const tick = (timeMs: number) => {
      if (!isVisible || reducedMotion) return;
      drawFrame(timeMs);
      frameId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame(1200);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reducedMotion) {
          window.cancelAnimationFrame(frameId);
          frameId = window.requestAnimationFrame(tick);
        } else {
          window.cancelAnimationFrame(frameId);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const handleResize = () => {
      resize();
      if (reducedMotion || !isVisible) drawFrame(1200);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      window.cancelAnimationFrame(frameId);
      if (!reducedMotion && isVisible) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        drawFrame(1200);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    if (!reducedMotion) {
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero__caustics"
      aria-hidden="true"
    />
  );
}
