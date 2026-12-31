"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  depth: number;
  phase: number;
};

const FRAME_MS = 1000 / 30;
const MAX_STARS = 220;

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frame = 0;
    let lastTime = 0;
    let meteor: { x: number; y: number; life: number } | null = null;
    let nextMeteor = 4000;

    function resize() {
      if (!canvas || !context) return;

      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      // Mobile browsers change the height while scrolling: keep the same stars.
      if (newWidth !== width || stars.length === 0) {
        const count = Math.min(
          MAX_STARS,
          Math.round((newWidth * newHeight) / 6500)
        );

        stars = Array.from({ length: count }, () => ({
          x: Math.random(),
          y: Math.random(),
          depth: 0.2 + Math.random() ** 2 * 0.8,
          phase: Math.random() * Math.PI * 2,
        }));
      }

      width = newWidth;
      height = newHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(lastTime);
    }

    function draw(time: number) {
      if (!context) return;

      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = 0.75 + 0.25 * Math.sin(time / 900 + star.phase);

        context.globalAlpha = (0.2 + star.depth * 0.6) * twinkle;
        context.fillStyle = star.depth > 0.7 ? "#bfdbfe" : "#ffffff";
        context.beginPath();
        context.arc(
          star.x * width,
          star.y * height,
          0.4 + star.depth * 1.1,
          0,
          Math.PI * 2
        );
        context.fill();
      }

      if (meteor) {
        const tail = context.createLinearGradient(
          meteor.x,
          meteor.y,
          meteor.x - 110,
          meteor.y - 45
        );
        tail.addColorStop(0, "rgba(191, 219, 254, 0.8)");
        tail.addColorStop(1, "rgba(191, 219, 254, 0)");

        context.globalAlpha = Math.max(0, meteor.life);
        context.strokeStyle = tail;
        context.lineWidth = 1.5;
        context.beginPath();
        context.moveTo(meteor.x, meteor.y);
        context.lineTo(meteor.x - 110, meteor.y - 45);
        context.stroke();
      }

      context.globalAlpha = 1;
    }

    function animate(time: number) {
      frame = requestAnimationFrame(animate);

      const elapsed = time - lastTime;
      if (elapsed < FRAME_MS) return;

      lastTime = time;
      const seconds = Math.min(elapsed, 100) / 1000;

      // Nearer stars move faster, which gives the feeling of depth.
      for (const star of stars) {
        star.x -= (star.depth * 14 * seconds) / width;
        star.y -= (star.depth * 5 * seconds) / height;
        if (star.x < 0) star.x += 1;
        if (star.y < 0) star.y += 1;
      }

      if (meteor) {
        meteor.x += 620 * seconds;
        meteor.y += 255 * seconds;
        meteor.life -= 0.9 * seconds;
        if (meteor.life <= 0) meteor = null;
      } else if (time > nextMeteor) {
        meteor = {
          x: Math.random() * width * 0.7,
          y: Math.random() * height * 0.4,
          life: 1,
        };
        nextMeteor = time + 7000 + Math.random() * 8000;
      }

      draw(time);
    }

    // People who ask their device for less motion get still stars.
    function start() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        meteor = null;
        draw(lastTime);
      } else {
        frame = requestAnimationFrame(animate);
      }
    }

    resize();
    start();
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="space-background pointer-events-none fixed inset-0 -z-10"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
