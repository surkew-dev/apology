import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef, useMemo } from "react";

interface Props { onComplete: () => void; }

function heartPoint(t: number, scale: number) {
  const x = scale * 16 * Math.pow(Math.sin(t), 3);
  const y = -scale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
  return { x, y };
}

const PARTICLE_COUNT = 160;

export const SceneParticleHeart = ({ onComplete }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const stoppedRef = useRef(false);
  const [phase, setPhase] = useState(0);
  const [message, setMessage] = useState("");

  const heartParticles = useMemo(() =>
    Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const t = (i / PARTICLE_COUNT) * Math.PI * 2;
      const { x, y } = heartPoint(t, 7);
      return {
        targetX: x + (Math.random() - 0.5) * 3,
        targetY: y + (Math.random() - 0.5) * 3,
        startX: (Math.random() - 0.5) * 320,
        startY: (Math.random() - 0.5) * 320,
        hue: 300 + Math.random() * 55,
        size: 1.5 + Math.random() * 2,
        speed: 0.28 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
      };
    }), []);

  useEffect(() => {
    stoppedRef.current = false;
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setMessage("assembling…"), 600),
      setTimeout(() => setMessage(""), 3500),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setMessage("for you."), 5500),
      setTimeout(() => setPhase(3), 9000),
      setTimeout(() => {
        stoppedRef.current = true;
        cancelAnimationFrame(animRef.current);
        onComplete();
      }, 14000),
    ];
    return () => {
      stoppedRef.current = true;
      cancelAnimationFrame(animRef.current);
      timers.forEach(clearTimeout);
    };
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    stoppedRef.current = false;

    const dpr = window.devicePixelRatio || 1;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);
    const cx = W / 2;
    const cy = H / 2;

    const particles = heartParticles.map(p => ({
      ...p,
      x: cx + p.startX,
      y: cy + p.startY,
      vx: 0, vy: 0,
    }));

    const draw = (ts: number) => {
      if (stoppedRef.current) {
        ctx.clearRect(0, 0, W, H);
        return;
      }

      const elapsed = ts / 1000;

      // Full clear each frame — prevents any bleeding
      ctx.clearRect(0, 0, W, H);
      
      

      particles.forEach(p => {
        const tx = cx + p.targetX;
        const ty = cy + p.targetY;
        const dx = tx - p.x;
        const dy = ty - p.y;
        p.vx = p.vx * 0.84 + dx * p.speed * 0.055;
        p.vy = p.vy * 0.84 + dy * p.speed * 0.055;
        p.x += p.vx;
        p.y += p.vy;

        const atTarget = Math.abs(dx) < 8 && Math.abs(dy) < 8;
        const pulse = atTarget ? 1 + 0.25 * Math.sin(elapsed * 3 + p.phase) : 1;
        const r = p.size * pulse;

        // Glow via radial gradient — zero shadowBlur
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
        glow.addColorStop(0, `hsla(${p.hue},88%,78%,0.9)`);
        glow.addColorStop(0.35, `hsla(${p.hue},80%,65%,0.45)`);
        glow.addColorStop(1, `hsla(${p.hue},75%,60%,0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      });

      // Name in center
      if (elapsed > 5.5) {
        const textAlpha = Math.min((elapsed - 5.5) * 0.45, 0.85);
        ctx.font = `italic ${Math.min(W * 0.11, 48)}px 'Cormorant Garamond', serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = `hsla(40,90%,78%,${textAlpha})`;
        ctx.fillText("Erivan", cx, cy);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      stoppedRef.current = true;
      cancelAnimationFrame(animRef.current);
      ctx.clearRect(0, 0, W, H);
    };
  }, [heartParticles]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden bg-background">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="absolute bottom-[18%] left-0 right-0 text-center pointer-events-none">
        <AnimatePresence mode="wait">
          {message && (
            <motion.p key={message}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.6, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-base md:text-xl text-foreground/50 italic">
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="absolute bottom-[8%] left-0 right-0 text-center px-8 pointer-events-none z-10">
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 40px hsla(320,80%,75%,0.6)" }}>
              160 pieces. One picture.<br />Always you. 💗
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
