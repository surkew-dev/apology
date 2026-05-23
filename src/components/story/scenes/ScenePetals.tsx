import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

export const ScenePetals = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1000),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 9500),
      setTimeout(() => setPhase(4), 14000),
      setTimeout(() => onComplete(), 19500),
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

    // "ERIVAN" letter outlines — where petals settle
    const NAME = "ERIVAN";
    const letterW = W * 0.13;
    const startX = (W - NAME.length * letterW) / 2;
    const letterY = H * 0.42;

    // Petals
    type Petal = {
      x: number; y: number; vx: number; vy: number;
      rot: number; rotSpeed: number;
      size: number; hue: number; alpha: number;
      settled: boolean; tx: number; ty: number;
      wobble: number;
    };

    const petals: Petal[] = Array.from({ length: 120 }, (_, i) => {
      // Each petal eventually targets a point near the letters
      const letterIdx = Math.floor(Math.random() * NAME.length);
      const tx = startX + letterIdx * letterW + letterW / 2 + (Math.random() - 0.5) * letterW * 0.6;
      const ty = letterY + (Math.random() - 0.5) * H * 0.12;
      return {
        x: Math.random() * W,
        y: -20 - Math.random() * H * 0.4,
        vx: (Math.random() - 0.5) * 1.5,
        vy: 0.6 + Math.random() * 1.2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.08,
        size: 5 + Math.random() * 9,
        hue: 300 + Math.random() * 60,
        alpha: 0.7 + Math.random() * 0.3,
        settled: false,
        tx, ty,
        wobble: Math.random() * Math.PI * 2,
      };
    });

    // Draw a soft petal shape
    const drawPetal = (px: number, py: number, size: number, rot: number, hue: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(px, py);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.3, size * 0.35, size * 0.65, 0, 0, Math.PI * 2);
      const grad = ctx.createRadialGradient(0, -size * 0.3, 0, 0, -size * 0.3, size * 0.7);
      grad.addColorStop(0, `hsla(${hue},90%,92%,1)`);
      grad.addColorStop(0.6, `hsla(${hue},80%,80%,1)`);
      grad.addColorStop(1, `hsla(${hue - 20},70%,65%,0.6)`);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    // Bloom center for scattered petals
    const drawPetalSmall = (px: number, py: number, size: number, rot: number, hue: number, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha * 0.8;
      ctx.translate(px, py);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.3, size * 0.3, size * 0.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${hue},85%,85%,1)`;
      ctx.fill();
      ctx.restore();
    };

    let settleStartTime = -1;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.016;

      // Deep background
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "hsl(260,40%,5%)");
      bg.addColorStop(1, "hsl(280,35%,9%)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Subtle letter ghost outlines (glow guide)
      ctx.save();
      ctx.font = `bold ${letterW * 0.85}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let li = 0; li < NAME.length; li++) {
        const lx = startX + li * letterW + letterW / 2;
        ctx.fillStyle = `rgba(255,180,220,${0.03 + 0.02 * Math.sin(t + li)})`;
        ctx.fillText(NAME[li], lx, letterY);
      }
      ctx.restore();

      // Settling trigger at t ~ 6s
      if (t > 6 && settleStartTime < 0) settleStartTime = t;

      const settleProgress = settleStartTime > 0 ? Math.min((t - settleStartTime) / 4, 1) : 0;

      // Update and draw petals
      petals.forEach(p => {
        if (!p.settled) {
          if (settleProgress > 0.1) {
            // Lerp toward target position
            const pull = settleProgress * 0.04;
            p.vx += (p.tx - p.x) * pull;
            p.vy += (p.ty - p.y) * pull - p.vy * 0.08;
            p.vx *= 0.92;
          } else {
            p.vy += 0.02;
            p.vx += Math.sin(t * 0.7 + p.wobble) * 0.03;
          }
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.rotSpeed;

          if (settleProgress > 0.85 && Math.abs(p.x - p.tx) < 8 && Math.abs(p.y - p.ty) < 8) {
            p.settled = true;
            p.x = p.tx;
            p.y = p.ty;
          }
        } else {
          // Gentle settled wobble
          p.x = p.tx + Math.sin(t * 0.8 + p.wobble) * 1.5;
          p.y = p.ty + Math.cos(t * 0.6 + p.wobble) * 1;
          p.rot += p.rotSpeed * 0.2;
        }

        drawPetal(p.x, p.y, p.size, p.rot, p.hue, p.alpha);
      });

      // When settled: glow the name
      if (settleProgress > 0.7) {
        const nameAlpha = (settleProgress - 0.7) / 0.3;
        ctx.save();
        ctx.font = `italic bold ${letterW * 0.8}px serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = `hsla(320,80%,75%,${nameAlpha * 0.8})`;
        ctx.shadowBlur = 30;
        ctx.fillStyle = `rgba(255,200,230,${nameAlpha * 0.4})`;
        for (let li = 0; li < NAME.length; li++) {
          ctx.fillText(NAME[li], startX + li * letterW + letterW / 2, letterY);
        }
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

      <div className="relative z-10 pointer-events-none text-center px-8 mt-72 md:mt-80">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-base md:text-xl text-foreground/45 italic">
              every petal knows where it belongs.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.8, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-2xl text-foreground/70 italic">
              they land where they're meant to.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl italic"
              style={{ color: "hsla(320,70%,80%,1)", textShadow: "0 0 25px hsla(320,70%,65%,0.4)" }}>
              just like my thoughts , always back to you. 🌸
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }}
              transition={{ duration: 2 }}
              className="font-display text-base text-foreground/40 italic">
              Erivan. spelled in petals. 🌸
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
