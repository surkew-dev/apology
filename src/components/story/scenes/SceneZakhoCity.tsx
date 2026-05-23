import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

export const SceneZakhoCity = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 3500),
      setTimeout(() => setPhase(3), 7000),
      setTimeout(() => setPhase(4), 11000),
      setTimeout(() => onComplete(), 17000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  // Draw Zakho bridge + river + stars on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width = canvas.offsetWidth;
    const H = canvas.height = canvas.offsetHeight;
    let t = 0;

    const stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H * 0.55,
      r: Math.random() * 1.5 + 0.3,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.015;

      // Night sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
      sky.addColorStop(0, "#0a0518");
      sky.addColorStop(1, "#1a0a2e");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H * 0.65);

      // Stars
      stars.forEach(s => {
        const alpha = 0.5 + 0.5 * Math.sin(t * 1.2 + s.twinkle);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,240,${alpha})`;
        ctx.fill();
      });

      // Moon
      ctx.beginPath();
      ctx.arc(W * 0.82, H * 0.12, 22, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,245,200,0.9)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(W * 0.87, H * 0.1, 18, 0, Math.PI * 2);
      ctx.fillStyle = "#0d0620";
      ctx.fill();

      // Mountain silhouette (Zakho hills)
      ctx.beginPath();
      ctx.moveTo(0, H * 0.55);
      ctx.lineTo(W * 0.1, H * 0.32);
      ctx.lineTo(W * 0.22, H * 0.48);
      ctx.lineTo(W * 0.35, H * 0.25);
      ctx.lineTo(W * 0.5, H * 0.42);
      ctx.lineTo(W * 0.63, H * 0.18);
      ctx.lineTo(W * 0.78, H * 0.38);
      ctx.lineTo(W * 0.88, H * 0.28);
      ctx.lineTo(W, H * 0.45);
      ctx.lineTo(W, H * 0.65);
      ctx.lineTo(0, H * 0.65);
      ctx.closePath();
      ctx.fillStyle = "#1a1030";
      ctx.fill();

      // River (Khabur) flowing - animated
      const riverY = H * 0.72;
      const riverH = H * 0.1;
      const riverGrad = ctx.createLinearGradient(0, riverY, 0, riverY + riverH);
      riverGrad.addColorStop(0, "rgba(30,80,120,0.8)");
      riverGrad.addColorStop(1, "rgba(20,60,100,0.6)");
      ctx.fillStyle = riverGrad;
      ctx.fillRect(0, riverY, W, riverH);

      // River shimmer
      for (let i = 0; i < 8; i++) {
        const wx = ((i / 8) * W + t * 30) % W;
        ctx.beginPath();
        ctx.ellipse(wx, riverY + riverH * 0.4, 18, 3, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(150,210,255,0.15)";
        ctx.fill();
      }

      // Old Zakho bridge arches
      const bridgeY = riverY - 2;
      ctx.fillStyle = "#2a1a45";
      ctx.fillRect(0, bridgeY, W, 8);
      // Arches
      for (let i = 0; i < 5; i++) {
        const ax = W * 0.1 + i * W * 0.17;
        ctx.beginPath();
        ctx.arc(ax, bridgeY, 22, Math.PI, 0, false);
        ctx.fillStyle = "#1a0a2e";
        ctx.fill();
      }

      // City lights reflection in river
      for (let i = 0; i < 20; i++) {
        const lx = (i / 20) * W + 10;
        const alpha = 0.3 + 0.2 * Math.sin(t * 2 + i);
        const hue = [30, 60, 200, 280, 320][i % 5];
        ctx.beginPath();
        ctx.ellipse(lx + Math.sin(t + i) * 3, riverY + riverH * 0.55, 2, 8, 0, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 80%, 70%, ${alpha})`;
        ctx.fill();
      }

      // Simple building silhouettes
      const buildings = [
        { x: 0.05, w: 0.06, h: 0.18 }, { x: 0.12, w: 0.05, h: 0.12 },
        { x: 0.18, w: 0.07, h: 0.22 }, { x: 0.26, w: 0.04, h: 0.15 },
        { x: 0.55, w: 0.06, h: 0.2 }, { x: 0.62, w: 0.05, h: 0.13 },
        { x: 0.68, w: 0.08, h: 0.25 }, { x: 0.77, w: 0.05, h: 0.16 },
        { x: 0.83, w: 0.06, h: 0.18 }, { x: 0.9, w: 0.07, h: 0.12 },
      ];
      buildings.forEach(b => {
        const bx = b.x * W, bw = b.w * W, bh = b.h * H, by = riverY - bh;
        ctx.fillStyle = "#110828";
        ctx.fillRect(bx, by, bw, bh);
        // Windows
        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 3; col++) {
            if (Math.sin(bx * 3 + row * 7 + col * 11) > 0.1) {
              const wx2 = bx + col * (bw / 3) + 2;
              const wy = by + row * (bh / 5) + 4;
              ctx.fillStyle = `hsla(${40 + row * 20}, 80%, 75%, 0.6)`;
              ctx.fillRect(wx2, wy, bw / 3 - 4, bh / 6 - 3);
            }
          }
        }
      });

      // Ground
      ctx.fillStyle = "#0d0620";
      ctx.fillRect(0, riverY + riverH, W, H);

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Overlay text */}
      <div className="relative z-10 text-center px-8 pointer-events-none">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/60 italic">
              somewhere in the mountains of Kurdistan…
            </motion.p>
          )}
          {phase === 2 && (
            <motion.div key="p2"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="space-y-3">
              <motion.p
                className="font-display text-4xl md:text-6xl font-bold italic"
                style={{ textShadow: "0 0 40px hsla(140,70%,60%,0.5), 0 0 80px hsla(280,60%,60%,0.3)", color: "hsla(140,60%,75%,1)" }}>
                Zakho
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 0.7 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="font-body text-sm text-foreground/60">
                the city that shaped you
              </motion.p>
            </motion.div>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic leading-relaxed max-w-md mx-auto">
              the Khabur still flows through it,<br/>
              carrying stories to places that never asked for them 
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-2xl md:text-4xl italic"
              style={{ color: "hsla(140,70%,75%,1)", textShadow: "0 0 30px hsla(140,70%,60%,0.4)" }}>
              just like I carry you. 🏔️
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
