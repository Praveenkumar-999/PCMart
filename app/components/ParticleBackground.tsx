'use client';

import React, { useEffect, useRef } from 'react';

export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDarkMode, setIsDarkMode] = React.useState(false);

  useEffect(() => {
    // Check initial mode
    const checkMode = () => {
      if (typeof window !== 'undefined') {
        setIsDarkMode(document.documentElement.classList.contains('dark'));
      }
    };
    checkMode();

    // Observe theme class changes
    const observer = new MutationObserver(checkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const canvas = canvasRef.current;
    if (!canvas) return () => observer.disconnect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return () => observer.disconnect();

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particles array
    const particles: {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      alpha: number;
      phase: number;
    }[] = [];
    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.4 + 0.2,
        phase: Math.random() * Math.PI * 2
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Track mouse position for subtle attraction/repulsion (Stitch interaction)
    let mouseX = -1000;
    let mouseY = -1000;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Render loop
    let time = 0;
    const render = () => {
      time += 0.005;
      ctx.clearRect(0, 0, width, height);

      // Check current dark mode dynamically in loop
      const isDark = document.documentElement.classList.contains('dark');

      // Draw particle wave network
      particles.forEach((p, idx) => {
        // Slow organic wave drift
        p.x += p.speedX + Math.sin(time + p.phase) * 0.1;
        p.y += p.speedY + Math.cos(time + p.phase) * 0.1;

        // Wrap around bounds
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Mouse interaction
        const mDist = Math.hypot(p.x - mouseX, p.y - mouseY);
        if (mDist < 150) {
          // Push particles away slightly (interactive effect)
          const angle = Math.atan2(p.y - mouseY, p.x - mouseX);
          const force = (150 - mDist) * 0.05;
          p.x += Math.cos(angle) * force;
          p.y += Math.sin(angle) * force;
        }

        // Draw particle node
        ctx.fillStyle = isDark
          ? `rgba(0, 229, 255, ${p.alpha})` // Glowing cyan in dark mode
          : `rgba(0, 106, 52, ${p.alpha * 0.55})`; // Premium green in light mode
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect nodes to represent "stitching"
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.12;
            // Draw stitching threads
            ctx.strokeStyle = isDark
              ? `rgba(157, 78, 221, ${alpha})` // Purple threads in dark mode
              : `rgba(145, 76, 0, ${alpha * 0.7})`; // Soft gold/orange threads in light mode
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none -z-20 w-full h-full bg-transparent dark:bg-[#0a0b0d]"
      style={{ mixBlendMode: isDarkMode ? 'screen' : 'normal' }}
    />
  );
};
