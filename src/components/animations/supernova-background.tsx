"use client";

import { useEffect, useRef, useCallback } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
  life: number;
  maxLife: number;
}

interface DataStream {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  hue: number;
}

export function SupernovaBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const streamsRef = useRef<DataStream[]>([]);
  const timeRef = useRef(0);

  const initParticles = useCallback((width: number, height: number) => {
    const particles: Particle[] = [];
    const count = Math.min(120, Math.floor((width * height) / 12000));

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * Math.min(width, height) * 0.35;
      const cx = width * 0.5;
      const cy = height * 0.42;

      particles.push({
        x: cx + Math.cos(angle) * distance * 0.3,
        y: cy + Math.sin(angle) * distance * 0.3,
        vx: Math.cos(angle) * (0.2 + Math.random() * 0.8),
        vy: Math.sin(angle) * (0.2 + Math.random() * 0.8),
        size: 0.5 + Math.random() * 2,
        opacity: 0.1 + Math.random() * 0.6,
        hue: Math.random() > 0.5 ? 190 + Math.random() * 30 : 280 + Math.random() * 40,
        life: Math.random() * 200,
        maxLife: 200 + Math.random() * 300,
      });
    }
    particlesRef.current = particles;

    const streams: DataStream[] = [];
    for (let i = 0; i < 8; i++) {
      streams.push({
        x: width * 0.3 + Math.random() * width * 0.4,
        y: height * 0.2 + Math.random() * height * 0.3,
        length: 40 + Math.random() * 80,
        speed: 0.3 + Math.random() * 0.7,
        opacity: 0.05 + Math.random() * 0.15,
        hue: 190 + Math.random() * 90,
      });
    }
    streamsRef.current = streams;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      initParticles(rect.width, rect.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      timeRef.current += 0.005;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.42;
      const pulse = Math.sin(timeRef.current * 0.8) * 0.15 + 0.85;

      // Aurora mesh gradient background
      const gradient1 = ctx.createRadialGradient(
        cx, cy, 0,
        cx, cy, Math.min(width, height) * 0.5
      );
      gradient1.addColorStop(0, `rgba(0, 209, 255, ${0.08 * pulse})`);
      gradient1.addColorStop(0.3, `rgba(0, 123, 255, ${0.05 * pulse})`);
      gradient1.addColorStop(0.6, `rgba(191, 0, 255, ${0.04 * pulse})`);
      gradient1.addColorStop(1, "rgba(5, 5, 5, 0)");
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      // Supernova core
      const coreGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80 * pulse);
      coreGradient.addColorStop(0, `rgba(255, 255, 255, ${0.15 * pulse})`);
      coreGradient.addColorStop(0.2, `rgba(0, 209, 255, ${0.2 * pulse})`);
      coreGradient.addColorStop(0.5, `rgba(191, 0, 255, ${0.1 * pulse})`);
      coreGradient.addColorStop(1, "rgba(5, 5, 5, 0)");
      ctx.fillStyle = coreGradient;
      ctx.fillRect(cx - 100, cy - 100, 200, 200);

      // Orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(timeRef.current * 0.3);

      for (let ring = 0; ring < 2; ring++) {
        const ringRadius = 60 + ring * 25;
        const ringGradient = ctx.createLinearGradient(-ringRadius, 0, ringRadius, 0);
        ringGradient.addColorStop(0, `rgba(0, 209, 255, ${0.15 * pulse})`);
        ringGradient.addColorStop(0.5, `rgba(191, 0, 255, ${0.2 * pulse})`);
        ringGradient.addColorStop(1, `rgba(255, 0, 122, ${0.1 * pulse})`);

        ctx.beginPath();
        ctx.ellipse(0, 0, ringRadius, ringRadius * 0.3, ring * 0.5, 0, Math.PI * 2);
        ctx.strokeStyle = ringGradient;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();

      // Horizon lens flare
      const flareY = cy + 60;
      const flareGradient = ctx.createLinearGradient(cx - 200, flareY, cx + 200, flareY);
      flareGradient.addColorStop(0, "rgba(0, 123, 255, 0)");
      flareGradient.addColorStop(0.4, `rgba(0, 209, 255, ${0.08 * pulse})`);
      flareGradient.addColorStop(0.5, `rgba(255, 255, 255, ${0.12 * pulse})`);
      flareGradient.addColorStop(0.6, `rgba(191, 0, 255, ${0.08 * pulse})`);
      flareGradient.addColorStop(1, "rgba(255, 0, 122, 0)");
      ctx.fillStyle = flareGradient;
      ctx.fillRect(cx - 200, flareY - 1, 400, 2);

      // Data streams
      streamsRef.current.forEach((stream) => {
        stream.y += stream.speed;
        if (stream.y > height * 0.7) {
          stream.y = height * 0.15;
          stream.x = width * 0.3 + Math.random() * width * 0.4;
        }

        const streamGradient = ctx.createLinearGradient(
          stream.x, stream.y,
          stream.x, stream.y + stream.length
        );
        streamGradient.addColorStop(0, `hsla(${stream.hue}, 100%, 60%, 0)`);
        streamGradient.addColorStop(0.5, `hsla(${stream.hue}, 100%, 60%, ${stream.opacity})`);
        streamGradient.addColorStop(1, `hsla(${stream.hue}, 100%, 60%, 0)`);

        ctx.beginPath();
        ctx.moveTo(stream.x, stream.y);
        ctx.lineTo(stream.x, stream.y + stream.length);
        ctx.strokeStyle = streamGradient;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Particles
      particlesRef.current.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        if (p.life > p.maxLife) {
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.random() * 30;
          p.x = cx + Math.cos(angle) * distance;
          p.y = cy + Math.sin(angle) * distance;
          p.vx = Math.cos(angle) * (0.3 + Math.random() * 1);
          p.vy = Math.sin(angle) * (0.3 + Math.random() * 1);
          p.life = 0;
          p.opacity = 0.1 + Math.random() * 0.5;
        }

        const fadeOpacity = p.opacity * (1 - p.life / p.maxLife);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${fadeOpacity})`;
        ctx.fill();
      });

      // Digital pixel disintegration effect
      for (let i = 0; i < 5; i++) {
        const px = cx + 80 + Math.sin(timeRef.current + i) * 40 + i * 15;
        const py = cy - 20 + Math.cos(timeRef.current * 1.5 + i) * 20;
        const size = 2 + Math.sin(timeRef.current + i) * 1;
        ctx.fillStyle = `rgba(160, 174, 192, ${0.1 + Math.sin(timeRef.current + i) * 0.05})`;
        ctx.fillRect(px, py, size, size);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
