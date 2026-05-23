import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneUniverseBorn = ({ onComplete }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const stoppedRef = useRef(false);
  const [phase, setPhase] = useState(0);

  const stars = useMemo(() => Array.from({ length: 220 }, () => ({
    angle: Math.random() * Math.PI * 2,
    speed: 0.4 + Math.random() * 1.8,
    hue: [320, 280, 220, 40, 160, 350][Math.floor(Math.random() * 6)],
    size: 1 + Math.random() * 2,
    delay: Math.random() * 0.5,
  })), []);

  useEffect(() => {
    stoppedRef.current = false;
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 6000),
      setTimeout(() => setPhase(3), 11000),
      setTimeout(() => setPhase(4), 15000),
      setTimeout(() => {
        stoppedRef.current = true;
        cancelAnimationFrame(animRef.current);
        onComplete();
      }, 20000),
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

    const starState = stars.map(s => ({ ...s, x: cx, y: cy, dist: 0 }));
    let startTime = 0;

    const draw = (ts: number) => {
      if (stoppedRef.current) {
        ctx.clearRect(0, 0, W, H);
        return;
      }
      if (!startTime) startTime = ts;
      const elapsed = (ts - startTime) / 1000;

      ctx.clearRect(0, 0, W, H);

      const bangStarted = elapsed > 0.3;
      starState.forEach(s => {
        if (!bangStarted || elapsed < s.delay) return;
        const t = elapsed - s.delay;
        const eased = 1 - Math.pow(1 - Math.min(t / 5, 1), 3);
        s.dist = eased * Math.max(W, H) * 0.7 * s.speed;
        s.x = cx + Math.cos(s.angle) * s.dist;
        s.y = cy + Math.sin(s.angle) * s.dist;
        if (s.x < -20 || s.x > W + 20 || s.y < -20 || s.y > H + 20) return;
        const fadeIn = Math.min(t * 2, 1);
        const fadeOut = 1 - Math.max(0, (s.dist - Math.max(W, H) * 0.45) / (Math.max(W, H) * 0.25));
        const alpha = fadeIn * Math.max(0, fadeOut);
        if (alpha <= 0) return;
        const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 3);
        glow.addColorStop(0, `hsla(${s.hue},80%,80%,${alpha})`);
        glow.addColorStop(0.4, `hsla(${s.hue},75%,65%,${alpha * 0.5})`);
        glow.addColorStop(1, `hsla(${s.hue},75%,65%,0)`);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
      });

      if (elapsed < 2.5) {
        const r = Math.min(elapsed * 100, 220);
        const a = Math.max(0, 1 - elapsed * 0.55);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, `hsla(40,100%,95%,${a})`);
        g.addColorStop(0.25, `hsla(320,80%,70%,${a * 0.6})`);
        g.addColorStop(0.7, `hsla(280,60%,50%,${a * 0.2})`);
        g.addColorStop(1, "hsla(0,0%,0%,0)");
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      stoppedRef.current = true;
      cancelAnimationFrame(animRef.current);
      ctx.clearRect(0, 0, W, H);
    };
  }, [stars]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden bg-background">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <AnimatePresence>
        {phase === 1 && (
          <motion.div key="bang"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: [0, 0.5, 4], opacity: [1, 0.9, 0] }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute rounded-full pointer-events-none z-10"
            style={{
              width: 40, height: 40,
              background: "radial-gradient(circle, hsla(40,100%,98%,1), hsla(320,80%,72%,0.7), transparent)",
            }} />
        )}
      </AnimatePresence>

      {/* Text — centered both axes, above canvas */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none px-8">
        <AnimatePresence mode="wait">
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 0.8, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl text-foreground/75 italic text-center">
              Before any of this existed 
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 0.9, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl text-foreground/85 italic leading-relaxed text-center">
              before the stars,<br />before the light,<br />
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1.5 }}
                className="text-glow-gold"
                style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.5)" }}>
                there was something like you.
              </motion.span>
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4"
              initial={{ opacity: 0, filter: "blur(12px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 2.5 }}
              className="font-display text-3xl md:text-5xl text-glow-pink italic text-center"
              style={{ textShadow: "0 0 50px hsla(320,80%,75%,0.6)" }}>
              The universe began<br />so we could meet. 🌌
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
