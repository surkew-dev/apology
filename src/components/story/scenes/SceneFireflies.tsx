import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

export const SceneFireflies = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 700),
      setTimeout(() => setPhase(2), 4500),
      setTimeout(() => setPhase(3), 9000),
      setTimeout(() => setPhase(4), 13500),
      setTimeout(() => onComplete(), 19000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const W = canvas.width, H = canvas.height;
    let t = 0;

    // Fireflies — each one has its own wandering path
    type Fly = {
      x: number; y: number;
      vx: number; vy: number;
      glowPhase: number; glowSpeed: number;
      hue: number; size: number;
      wanderAngle: number; wanderSpeed: number;
      trail: { x: number; y: number }[];
    };

    const flies: Fly[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * W,
      y: H * 0.25 + Math.random() * H * 0.6,
      vx: 0, vy: 0,
      glowPhase: Math.random() * Math.PI * 2,
      glowSpeed: 0.5 + Math.random() * 1.2,
      hue: [60, 80, 100, 120, 45][Math.floor(Math.random() * 5)],
      size: 2.5 + Math.random() * 3,
      wanderAngle: Math.random() * Math.PI * 2,
      wanderSpeed: 0.02 + Math.random() * 0.04,
      trail: [],
    }));

    // Trees silhouette
    const drawTrees = () => {
      ctx.fillStyle = "rgba(0,0,0,0.9)";
      // Ground
      ctx.fillRect(0, H * 0.82, W, H);

      // Tree trunks and crowns
      const trees = [
        { x: 0.05, h: 0.35 }, { x: 0.12, h: 0.28 }, { x: 0.22, h: 0.42 },
        { x: 0.35, h: 0.25 }, { x: 0.45, h: 0.38 }, { x: 0.58, h: 0.32 },
        { x: 0.68, h: 0.45 }, { x: 0.78, h: 0.28 }, { x: 0.88, h: 0.36 },
        { x: 0.95, h: 0.22 },
      ];
      trees.forEach(tr => {
        const tx = tr.x * W, ty = H * 0.82, th = tr.h * H;
        // Crown
        ctx.beginPath();
        ctx.moveTo(tx, ty - th);
        ctx.lineTo(tx - th * 0.28, ty - th * 0.35);
        ctx.lineTo(tx - th * 0.18, ty - th * 0.35);
        ctx.lineTo(tx - th * 0.35, ty - th * 0.1);
        ctx.lineTo(tx - th * 0.08, ty);
        ctx.lineTo(tx + th * 0.08, ty);
        ctx.lineTo(tx + th * 0.35, ty - th * 0.1);
        ctx.lineTo(tx + th * 0.18, ty - th * 0.35);
        ctx.lineTo(tx + th * 0.28, ty - th * 0.35);
        ctx.closePath();
        ctx.fillStyle = "rgba(5,3,12,0.95)";
        ctx.fill();
      });
    };

    // Two fireflies that meet in the center — representing two people
    const specialFly1 = { x: W * 0.1, y: H * 0.5, hue: 140, size: 5 };
    const specialFly2 = { x: W * 0.9, y: H * 0.5, hue: 320, size: 5 };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.015;

      // Night sky
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "hsl(240,50%,4%)");
      sky.addColorStop(0.5, "hsl(260,45%,7%)");
      sky.addColorStop(1, "hsl(270,40%,10%)");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Background stars
      for (let i = 0; i < 50; i++) {
        const sx = ((i * 127.3) % W);
        const sy = ((i * 83.7) % (H * 0.45));
        const sa = 0.15 + 0.15 * Math.sin(t + i * 0.7);
        ctx.beginPath();
        ctx.arc(sx, sy, 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,240,${sa})`;
        ctx.fill();
      }

      // Mist near ground
      const mist = ctx.createLinearGradient(0, H * 0.65, 0, H * 0.82);
      mist.addColorStop(0, "transparent");
      mist.addColorStop(1, "rgba(80,100,130,0.12)");
      ctx.fillStyle = mist;
      ctx.fillRect(0, H * 0.65, W, H * 0.17);

      // Regular fireflies
      flies.forEach(f => {
        // Wander
        f.wanderAngle += (Math.random() - 0.5) * f.wanderSpeed * 3;
        f.vx = Math.cos(f.wanderAngle) * 0.6;
        f.vy = Math.sin(f.wanderAngle) * 0.4;
        f.x += f.vx;
        f.y += f.vy;
        if (f.x < 0) f.x = W;
        if (f.x > W) f.x = 0;
        if (f.y < H * 0.2) f.y = H * 0.21;
        if (f.y > H * 0.8) f.y = H * 0.79;

        f.trail.push({ x: f.x, y: f.y });
        if (f.trail.length > 8) f.trail.shift();

        const glow = 0.4 + 0.6 * ((Math.sin(t * f.glowSpeed + f.glowPhase) + 1) / 2);

        // Trail
        f.trail.forEach((pt, i) => {
          const ta = (i / f.trail.length) * glow * 0.3;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, f.size * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${f.hue},90%,70%,${ta})`;
          ctx.fill();
        });

        // Glow aura
        const gr = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size * 6);
        gr.addColorStop(0, `hsla(${f.hue},90%,80%,${glow * 0.25})`);
        gr.addColorStop(1, "transparent");
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 6, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${f.hue},100%,90%,${glow})`;
        ctx.fill();
      });

      // Two special fireflies meeting in middle (after t > 7)
      if (t > 5) {
        const meetProgress = Math.min((t - 5) / 5, 1);
        const ease = meetProgress < 0.5 ? 2 * meetProgress * meetProgress : 1 - Math.pow(-2 * meetProgress + 2, 2) / 2;

        const mx = W * 0.5;
        const my = H * 0.45;

        const s1x = W * 0.1 + (mx - W * 0.1) * ease;
        const s1y = H * 0.5 + (my - H * 0.5) * ease + Math.sin(t * 2) * (1 - ease) * 20;
        const s2x = W * 0.9 + (mx - W * 0.9) * ease;
        const s2y = H * 0.5 + (my - H * 0.5) * ease + Math.sin(t * 2 + Math.PI) * (1 - ease) * 20;

        [[s1x, s1y, 140], [s2x, s2y, 320]].forEach(([fx, fy, fhue]) => {
          const fg = ctx.createRadialGradient(fx, fy, 0, fx, fy, 22);
          fg.addColorStop(0, `hsla(${fhue},90%,85%,0.7)`);
          fg.addColorStop(1, "transparent");
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.arc(fx, fy, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(fx, fy, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${fhue},100%,95%,0.95)`;
          ctx.fill();
        });

        // When they meet — a soft burst
        if (ease > 0.95) {
          const burst = ctx.createRadialGradient(mx, my, 0, mx, my, 60 * (ease - 0.95) / 0.05 * 0.8);
          burst.addColorStop(0, "rgba(255,255,200,0.15)");
          burst.addColorStop(1, "transparent");
          ctx.fillStyle = burst;
          ctx.beginPath();
          ctx.arc(mx, my, 60, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      drawTrees();

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 pointer-events-none text-center px-8" style={{ marginTop: "-30%" }}>
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.8 }}
              className="font-display text-base md:text-xl text-foreground/45 italic">
              two lights, far apart, blinking in the dark.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.8, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-2xl text-foreground/70 italic leading-relaxed">
              they can't touch.<br/>
              but they can still find each other.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.9, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-2xl md:text-3xl italic"
              style={{ color: "hsla(100,70%,75%,1)", textShadow: "0 0 25px hsla(100,70%,60%,0.4)" }}>
              the green one is you.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.div key="p4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 2 }} className="space-y-2">
              <p className="font-display text-xl md:text-2xl italic text-glow-warm"
                style={{ textShadow: "0 0 20px hsla(40,80%,65%,0.4)" }}>
                watch them find each other. 🌟
              </p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ delay: 1.5, duration: 2 }}
                className="font-display text-sm text-foreground/35 italic">
                that's what this feels like.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
