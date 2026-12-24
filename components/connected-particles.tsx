"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

export function ConnectedParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !surface || !context) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, active: false };
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame: number | null = null;
    let lastTime = 0;

    const draw = (delta: number) => {
      context.clearRect(0, 0, width, height);
      const seconds = Math.min(delta, 40) / 1000;

      for (const particle of particles) {
        if (!motionPreference.matches) {
          particle.x += particle.vx * seconds;
          particle.y += particle.vy * seconds;

          if (pointer.active) {
            const dx = pointer.x - particle.x;
            const dy = pointer.y - particle.y;
            const distance = Math.hypot(dx, dy);
            const radius = 170;
            if (distance < radius && distance > 0) {
              const influence = 1 - distance / radius;
              particle.x += dx * influence * seconds * 0.12;
              particle.y += dy * influence * seconds * 0.12;
            }
          }

          if (particle.x < -8) particle.x = width + 8;
          if (particle.x > width + 8) particle.x = -8;
          if (particle.y < -8) particle.y = height + 8;
          if (particle.y > height + 8) particle.y = -8;
        }
      }

      const connectionDistance = Math.min(136, Math.max(92, width * 0.105));
      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance >= connectionDistance) continue;

          context.beginPath();
          context.strokeStyle = `rgba(205, 208, 207, ${(1 - distance / connectionDistance) * 0.2})`;
          context.lineWidth = 0.65;
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }

        if (pointer.active) {
          const distance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);
          if (distance < 170) {
            context.beginPath();
            context.strokeStyle = `rgba(224, 222, 214, ${(1 - distance / 170) * 0.16})`;
            context.lineWidth = 0.7;
            context.moveTo(pointer.x, pointer.y);
            context.lineTo(particle.x, particle.y);
            context.stroke();
          }
        }

        context.beginPath();
        context.fillStyle = "rgba(223, 225, 223, 0.58)";
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const animate = (time: number) => {
      if (lastTime === 0) lastTime = time;
      draw(time - lastTime);
      lastTime = time;
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (frame === null && !motionPreference.matches && !document.hidden) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const stop = () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      lastTime = 0;
    };

    const resize = () => {
      const bounds = surface.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      context.setTransform(scale, 0, 0, scale, 0, 0);

      const count = Math.min(80, Math.max(22, Math.round((width * height) / 17000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 3,
        vy: (Math.random() - 0.5) * 3,
        radius: 0.75 + Math.random() * 0.8,
      }));
      draw(0);
    };

    const movePointer = (event: PointerEvent) => {
      const bounds = surface.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.active = true;
    };

    const leaveSurface = () => {
      pointer.active = false;
    };

    const handleMotionPreference = () => {
      stop();
      draw(0);
      start();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    surface.addEventListener("pointermove", movePointer, { passive: true });
    surface.addEventListener("pointerleave", leaveSurface);
    motionPreference.addEventListener("change", handleMotionPreference);
    document.addEventListener("visibilitychange", handleVisibility);
    resize();
    start();

    return () => {
      stop();
      observer.disconnect();
      surface.removeEventListener("pointermove", movePointer);
      surface.removeEventListener("pointerleave", leaveSurface);
      motionPreference.removeEventListener("change", handleMotionPreference);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="connected-particles" aria-hidden="true" />;
}
