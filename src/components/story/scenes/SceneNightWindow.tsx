import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

export const SceneNightWindow = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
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

    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * W, y: Math.random() * H * 0.7,
      r: 0.4 + Math.random() * 1.6,
      tw: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.5,
    }));

    // Rain drops on glass
    const rainDrops = Array.from({ length: 35 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      speed: 2 + Math.random() * 4,
      length: 8 + Math.random() * 20,
      alpha: 0.08 + Math.random() * 0.15,
    }));

    // Condensation circles (like breathing on cold glass)
    const breathCircles = Array.from({ length: 3 }, (_, i) => ({
      x: W * (0.3 + i * 0.2), y: H * (0.45 + i * 0.08),
      maxR: 30 + i * 15, phase: i * 1.5,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.014;

      // Outside — deep night sky
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.85);
      sky.addColorStop(0, "hsl(225,45%,6%)");
      sky.addColorStop(0.6, "hsl(245,40%,9%)");
      sky.addColorStop(1, "hsl(220,35%,14%)");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Stars outside (visible through glass)
      stars.forEach(s => {
        const alpha = (0.3 + 0.5 * Math.sin(t * s.speed + s.tw)) * 0.6; // dimmed by glass
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,240,${alpha})`;
        ctx.fill();
      });

      // Distant city lights (Zakho at night, viewed from window)
      for (let i = 0; i < 40; i++) {
        const lx = ((i * 157) % W);
        const ly = H * 0.72 + (((i * 93) % 60) - 30);
        const la = 0.15 + 0.1 * Math.sin(t * 1.2 + i);
        const lhue = [30, 60, 200, 280, 320, 45][i % 6];
        ctx.beginPath();
        ctx.arc(lx, ly, 1.5 + (i % 3) * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${lhue},80%,70%,${la})`;
        ctx.fill();
      }

      // Glass overlay — frosted window effect
      const glass = ctx.createLinearGradient(0, 0, W, H);
      glass.addColorStop(0, "rgba(180,200,230,0.04)");
      glass.addColorStop(0.5, "rgba(160,190,220,0.07)");
      glass.addColorStop(1, "rgba(180,200,230,0.04)");
      ctx.fillStyle = glass;
      ctx.fillRect(0, 0, W, H);

      // Rain on glass — streaks running down
      rainDrops.forEach(d => {
        d.y += d.speed;
        if (d.y > H + 30) { d.y = -30; d.x = Math.random() * W; }
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + 1, d.y + d.length);
        ctx.strokeStyle = `rgba(200,220,255,${d.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        // Little bead at bottom
        ctx.beginPath();
        ctx.arc(d.x + 0.5, d.y + d.length, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220,235,255,${d.alpha * 1.5})`;
        ctx.fill();
      });

      // Condensation / breath fog circles (the person is inside, warm)
      breathCircles.forEach(bc => {
        const r = bc.maxR * (0.7 + 0.3 * Math.sin(t * 0.4 + bc.phase));
        const grad = ctx.createRadialGradient(bc.x, bc.y, 0, bc.x, bc.y, r);
        grad.addColorStop(0, "rgba(255,255,255,0.04)");
        grad.addColorStop(0.6, "rgba(255,255,255,0.015)");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bc.x, bc.y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Window frame (dark wooden/metal border)
      const frameW = 8;
      const crossX = W / 2, crossY = H / 2;

      // Vertical divider
      ctx.fillStyle = "rgba(20,15,30,0.9)";
      ctx.fillRect(crossX - frameW / 2, 0, frameW, H);
      // Horizontal divider
      ctx.fillRect(0, crossY - frameW / 2, W, frameW);
      // Outer frame
      ctx.fillRect(0, 0, frameW, H);
      ctx.fillRect(W - frameW, 0, frameW, H);
      ctx.fillRect(0, 0, W, frameW);
      ctx.fillRect(0, H - frameW, W, frameW);

      // Warm interior glow reflecting on glass corners
      const warmGlow = ctx.createRadialGradient(W * 0.5, H * 1.1, 0, W * 0.5, H * 1.1, H * 0.8);
      warmGlow.addColorStop(0, "rgba(255,160,60,0.08)");
      warmGlow.addColorStop(1, "transparent");
      ctx.fillStyle = warmGlow;
      ctx.fillRect(0, H * 0.5, W, H * 0.5);

      // Finger-drawn heart on glass (appears mid-scene)
      if (t > 5) {
        const heartAlpha = Math.min((t - 5) / 2, 1) * 0.35;
        const hx = W * 0.5, hy = H * 0.38, hs = 22;
        ctx.save();
        ctx.globalAlpha = heartAlpha;
        ctx.beginPath();
        ctx.moveTo(hx, hy + hs * 0.3);
        ctx.bezierCurveTo(hx, hy, hx - hs, hy, hx - hs, hy - hs * 0.3);
        ctx.bezierCurveTo(hx - hs, hy - hs * 0.8, hx, hy - hs * 0.9, hx, hy - hs * 0.4);
        ctx.bezierCurveTo(hx, hy - hs * 0.9, hx + hs, hy - hs * 0.8, hx + hs, hy - hs * 0.3);
        ctx.bezierCurveTo(hx + hs, hy, hx, hy, hx, hy + hs * 0.3);
        ctx.strokeStyle = "rgba(255,240,255,0.8)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 pointer-events-none text-center px-8 mt-52 md:mt-64">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.8 }}
              className="font-display text-base md:text-xl text-foreground/45 italic">
              somewhere in the world, a window is fogged up.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.8, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-2xl text-foreground/70 italic leading-relaxed">
              someone is sitting by the rain,<br/>
              warm inside, looking at city lights,
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.85, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl italic"
              style={{ color: "hsla(220,70%,80%,1)", textShadow: "0 0 25px hsla(220,70%,65%,0.4)" }}>
              drawing little hearts on the cold glass.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-2xl italic text-foreground/75 leading-relaxed">
              I imagine you doing that.<br/>
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} transition={{ delay: 1.5, duration: 2 }}
                className="text-base text-foreground/45">
                and it makes me smile every time. 🌧️
              </motion.span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
