import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo, useRef } from "react";
 
interface Props { onComplete: () => void; }
 
export const SceneAuroraMessage = ({ onComplete }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const stoppedRef = useRef(false);
  const [phase, setPhase] = useState(0);
 
  // Real aurora borealis colors only: greens, teals, soft purples, pale magenta
  const layers = useMemo(() => [
    { hue: 145, sat: 80, amplitude: 35, frequency: 0.007, speed: 0.25, yBase: 0.28, alpha: 0.13, width: 70 },
    { hue: 160, sat: 75, amplitude: 50, frequency: 0.010, speed: 0.18, yBase: 0.34, alpha: 0.18, width: 90 },
    { hue: 170, sat: 70, amplitude: 45, frequency: 0.008, speed: 0.30, yBase: 0.40, alpha: 0.14, width: 80 },
    { hue: 285, sat: 55, amplitude: 38, frequency: 0.012, speed: 0.22, yBase: 0.30, alpha: 0.09, width: 60 },
    { hue: 195, sat: 65, amplitude: 55, frequency: 0.006, speed: 0.15, yBase: 0.36, alpha: 0.11, width: 100 },
    { hue: 130, sat: 70, amplitude: 30, frequency: 0.014, speed: 0.35, yBase: 0.32, alpha: 0.10, width: 55 },
  ], []);
 
  const bgStars = useMemo(() => Array.from({ length: 90 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 38,
    size: 0.5 + Math.random() * 1.4,
    brightness: 0.2 + Math.random() * 0.55,
    speed: 1.5 + Math.random() * 2.5,
    offset: Math.random() * Math.PI * 2,
  })), []);
 
  useEffect(() => {
    stoppedRef.current = false;
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 6000),
      setTimeout(() => setPhase(3), 11000),
      setTimeout(() => setPhase(4), 16000),
      setTimeout(() => {
        stoppedRef.current = true;
        cancelAnimationFrame(animRef.current);
        onComplete();
      }, 22000),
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
 
    let t = 0;
    let startTime = 0;
 
    const draw = (ts: number) => {
      if (stoppedRef.current) {
        ctx.clearRect(0, 0, W, H);
        return;
      }
      if (!startTime) startTime = ts;
      const elapsed = (ts - startTime) / 1000;
 
      ctx.clearRect(0, 0, W, H);
 
      // Stars
      bgStars.forEach(s => {
        const twinkle = s.brightness * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.offset));
        ctx.beginPath();
        ctx.arc(s.x / 100 * W, s.y / 100 * H, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${twinkle})`;
        ctx.fill();
      });
 
      // Aurora ribbons — real colors
      layers.forEach(layer => {
        const yBase = H * layer.yBase;
 
        ctx.beginPath();
        ctx.moveTo(0, yBase);
        for (let x = 0; x <= W; x += 3) {
          const y = yBase
            + Math.sin(x * layer.frequency + t * layer.speed) * layer.amplitude
            + Math.sin(x * layer.frequency * 1.6 + t * layer.speed * 0.7 + 1.2) * layer.amplitude * 0.45;
          ctx.lineTo(x, y);
        }
        for (let x = W; x >= 0; x -= 3) {
          const y = yBase + layer.width
            + Math.sin(x * layer.frequency + t * layer.speed + 0.4) * layer.amplitude * 0.85
            + Math.sin(x * layer.frequency * 1.6 + t * layer.speed * 0.7 + 1.8) * layer.amplitude * 0.35;
          ctx.lineTo(x, y);
        }
        ctx.closePath();
 
        const grad = ctx.createLinearGradient(0, yBase - layer.amplitude, 0, yBase + layer.width + layer.amplitude);
        grad.addColorStop(0,   `hsla(${layer.hue},${layer.sat}%,65%,0)`);
        grad.addColorStop(0.2, `hsla(${layer.hue},${layer.sat}%,68%,${layer.alpha * 0.6})`);
        grad.addColorStop(0.5, `hsla(${layer.hue},${layer.sat}%,72%,${layer.alpha})`);
        grad.addColorStop(0.8, `hsla(${layer.hue},${layer.sat}%,68%,${layer.alpha * 0.6})`);
        grad.addColorStop(1,   `hsla(${layer.hue},${layer.sat}%,65%,0)`);
        ctx.fillStyle = grad;
        ctx.fill();
      });
 
      t += 0.011;
      animRef.current = requestAnimationFrame(draw);
    };
 
    animRef.current = requestAnimationFrame(draw);
    return () => {
      stoppedRef.current = true;
      cancelAnimationFrame(animRef.current);
      ctx.clearRect(0, 0, W, H);
    };
  }, [layers, bgStars]);
 
  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden bg-background">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
 
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none px-8">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1"
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 0.7, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3 }}
              className="font-display text-lg md:text-2xl text-foreground/65 italic text-center">
              They say the aurora can only be seen<br />
              by those who wait in the dark.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
              animate={{ opacity: 0.85, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic leading-relaxed text-center">
              You've waited in the dark<br />
              longer than most people would.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 15, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 3 }}
              className="font-display text-xl md:text-3xl text-foreground/90 italic leading-relaxed text-center">
              And I think that's why<br />
              everything beautiful<br />
              <motion.span
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1.5 }}
                className="text-glow-warm"
                style={{ textShadow: "0 0 30px hsla(350,60%,72%,0.5)" }}>
                finds its way to you.
              </motion.span>
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.div key="p4"
              initial={{ opacity: 0, scale: 0.88, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 3 }}
              className="space-y-3 text-center">
              <p className="font-display text-3xl md:text-5xl text-glow-pink italic"
                style={{ textShadow: "0 0 50px hsla(320,80%,75%,0.6), 0 0 100px hsla(320,80%,75%,0.2)" }}>
                You are the aurora, Erivan.
              </p>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
                transition={{ delay: 2, duration: 2 }}
                className="font-display text-base md:text-xl text-foreground/55 italic">
                rare, breathtaking, worth every dark night. 🌌
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
 