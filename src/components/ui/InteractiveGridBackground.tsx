"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/store";

export default function InteractiveGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { visualMode } = useAppStore();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let idleId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let running = true;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let width = 0;
    let height = 0;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const drawGrid = () => {
      if (!running || document.hidden) return;
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      const gridSize = 48;
      const cols = Math.ceil(width / gridSize) + 1;
      const rows = Math.ceil(height / gridSize) + 1;

      ctx.strokeStyle =
        visualMode === "signal"
          ? "rgba(0, 255, 65, 0.15)"
          : "rgba(154, 154, 154, 0.05)";
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize;
          const y = j * gridSize;
          const dx = mouseX - x;
          const dy = mouseY - y;
          const distSq = dx * dx + dy * dy;

          let displaceX = 0;
          let displaceY = 0;
          if (distSq > 0 && distSq < 90000) {
            const dist = Math.sqrt(distSq);
            const force = (300 - dist) / 300;
            displaceX = (dx / dist) * force * 14;
            displaceY = (dy / dist) * force * 14;
          }

          const px = x - displaceX;
          const py = y - displaceY;
          ctx.moveTo(px - 2, py);
          ctx.lineTo(px + 2, py);
          ctx.moveTo(px, py - 2);
          ctx.lineTo(px, py + 2);
        }
      }
      ctx.stroke();

      animationFrameId = requestAnimationFrame(drawGrid);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else if (running) {
        animationFrameId = requestAnimationFrame(drawGrid);
      }
    };

    const start = () => {
      if (!running) return;
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas, { passive: true });
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);
      animationFrameId = requestAnimationFrame(drawGrid);
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(start, { timeout: 1200 });
    } else {
      timeoutId = globalThis.setTimeout(start, 200);
    }

    return () => {
      running = false;
      if (idleId && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [visualMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 h-full w-full pointer-events-none z-0"
    />
  );
}
