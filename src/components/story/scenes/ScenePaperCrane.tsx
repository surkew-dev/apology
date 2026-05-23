import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

export const ScenePaperCrane = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 4000),
      setTimeout(() => setPhase(3), 8500),
      setTimeout(() => setPhase(4), 13000),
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

    // Clouds
    const clouds = Array.from({ length: 6 }, (_, i) => ({
      x: (i / 6) * W * 1.5 - 50,
      y: 30 + Math.random() * H * 0.35,
      w: 60 + Math.random() * 80,
      speed: 0.18 + Math.random() * 0.12,
      alpha: 0.06 + Math.random() * 0.08,
    }));

    // Draw an origami crane using polygons
    const drawCrane = (cx: number, cy: number, size: number, flap: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(cx, cy);

      const s = size;
      const wing = Math.sin(flap) * 0.35;

      // Body
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-s * 0.6, s * 0.3);
      ctx.lineTo(0, s * 0.15);
      ctx.lineTo(s * 0.6, s * 0.3);
      ctx.closePath();
      ctx.fillStyle = "rgba(255,240,255,0.9)";
      ctx.fill();
      ctx.strokeStyle = "rgba(200,150,220,0.5)";
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Left wing (flaps)
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-s * 0.9, -s * 0.1 + wing * s * 0.7);
      ctx.lineTo(-s * 0.6, s * 0.3);
      ctx.closePath();
      ctx.fillStyle = "rgba(240,210,255,0.85)";
      ctx.fill();
      ctx.stroke();

      // Right wing (flaps opposite)
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(s * 0.9, -s * 0.1 - wing * s * 0.7);
      ctx.lineTo(s * 0.6, s * 0.3);
      ctx.closePath();
      ctx.fillStyle = "rgba(240,210,255,0.85)";
      ctx.fill();
      ctx.stroke();

      // Neck
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-s * 0.15, -s * 0.5);
      ctx.lineTo(0, -s * 0.35);
      ctx.closePath();
      ctx.fillStyle = "rgba(255,240,255,0.9)";
      ctx.fill();

      // Beak
      ctx.beginPath();
      ctx.moveTo(-s * 0.15, -s * 0.5);
      ctx.lineTo(-s * 0.35, -s * 0.7);
      ctx.lineTo(-s * 0.05, -s * 0.58);
      ctx.closePath();
      ctx.fillStyle = "rgba(220,180,240,0.9)";
      ctx.fill();

      // Tail
      ctx.beginPath();
      ctx.moveTo(s * 0.6, s * 0.3);
      ctx.lineTo(s * 0.95, s * 0.55);
      ctx.lineTo(s * 0.45, s * 0.42);
      ctx.closePath();
      ctx.fillStyle = "rgba(255,235,255,0.8)";
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    };

    // Trailing sparkles
    const sparkles: { x: number; y: number; life: number; hue: number }[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.018;

      // Sky gradient — soft dawn
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "hsl(240,35%,7%)");
      sky.addColorStop(0.5, "hsl(260,30%,10%)");
      sky.addColorStop(1, "hsl(280,25%,14%)");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Distant tiny stars
      for (let i = 0; i < 60; i++) {
        const sx = ((i * 137.5) % W);
        const sy = ((i * 97.3) % (H * 0.6));
        const alpha = 0.2 + 0.3 * Math.sin(t * 1.5 + i);
        ctx.beginPath();
        ctx.arc(sx, sy, 0.7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,240,${alpha})`;
        ctx.fill();
      }

      // Soft moon glow bottom-left (Zakho direction)
      const moonGlow = ctx.createRadialGradient(W * 0.12, H * 0.78, 0, W * 0.12, H * 0.78, 120);
      moonGlow.addColorStop(0, "rgba(180,140,220,0.12)");
      moonGlow.addColorStop(1, "transparent");
      ctx.fillStyle = moonGlow;
      ctx.fillRect(0, 0, W, H);

      // Glowing dot on the right — destination
      const destGlow = ctx.createRadialGradient(W * 0.88, H * 0.22, 0, W * 0.88, H * 0.22, 60);
      destGlow.addColorStop(0, "rgba(140,220,180,0.2)");
      destGlow.addColorStop(1, "transparent");
      ctx.fillStyle = destGlow;
      ctx.fillRect(0, 0, W, H);

      // Clouds drifting
      clouds.forEach(c => {
        c.x += c.speed;
        if (c.x > W + 100) c.x = -150;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, c.w, c.w * 0.4, 0, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,180,230,${c.alpha})`;
        ctx.fill();
      });

      // Crane path — lazy S-curve flying right
      const progress = (Math.sin(t * 0.22) * 0.5 + 0.5); // loops
      const cx = W * 0.08 + (W * 0.82) * ((t * 0.09) % 1);
      const cy = H * 0.35 + Math.sin(t * 0.6) * H * 0.15 + Math.sin(t * 1.1) * H * 0.06;

      // Trail sparkles
      if (Math.random() < 0.4) {
        sparkles.push({ x: cx, y: cy, life: 1, hue: 280 + Math.random() * 60 });
      }
      sparkles.forEach((s, i) => {
        s.life -= 0.03;
        ctx.beginPath();
        ctx.arc(s.x + (Math.random() - 0.5) * 4, s.y + (Math.random() - 0.5) * 4,
          2 * s.life, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue},70%,80%,${s.life * 0.5})`;
        ctx.fill();
      });
      for (let i = sparkles.length - 1; i >= 0; i--) {
        if (sparkles[i].life <= 0) sparkles.splice(i, 1);
      }

      // Crane
      const flap = t * 4;
      const craneAlpha = 0.92;
      const craneSize = Math.min(W, H) * 0.09;
      drawCrane(cx, cy, craneSize, flap, craneAlpha);

      // Label "Zakho" bottom-left and destination dot top-right
      ctx.save();
      ctx.font = `italic ${Math.min(W, H) * 0.035}px serif`;
      ctx.fillStyle = "rgba(180,140,220,0.35)";
      ctx.fillText("Zakho ♥", W * 0.04, H * 0.9);
      ctx.fillStyle = "rgba(140,220,180,0.35)";
      ctx.fillText("→ you", W * 0.78, H * 0.2);
      ctx.restore();

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 pointer-events-none text-center px-8 mt-64 md:mt-72">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1" initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-base md:text-xl text-foreground/50 italic">
              in Japan they say, fold 1000 cranes and your wish comes true.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.85, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic leading-relaxed">
              I don't have 1000.<br/>
              I just have one wish.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-2xl md:text-4xl italic"
              style={{ color: "hsla(280,70%,80%,1)", textShadow: "0 0 30px hsla(280,70%,65%,0.5)" }}>
              you.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-2xl italic text-foreground/65 leading-relaxed">
              so I'm sending this little crane your way.<br/>
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 1.5, duration: 2 }}
                className="text-base text-foreground/40">
                across however many miles it takes. 🕊️
              </motion.span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
