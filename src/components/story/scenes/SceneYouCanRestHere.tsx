import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneYouCanRestHere = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const particles = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i, x: Math.random() * 100, y: 40 + Math.random() * 60,
    size: 2 + Math.random() * 3, duration: 8 + Math.random() * 6, delay: Math.random() * 5,
    hue: [160, 180, 200, 220][Math.floor(Math.random() * 4)],
  })), []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 9500),
      setTimeout(() => setPhase(4), 14000),
      setTimeout(() => onComplete(), 19000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Soft green/teal ambient — calm, safe */}
      <motion.div className="absolute inset-0 pointer-events-none"
        animate={{ background: phase >= 2
          ? "radial-gradient(ellipse at 50% 60%, hsla(160,40%,15%,0.6), transparent 70%)"
          : "transparent" }}
        transition={{ duration: 3 }} />

      {/* Floating calm particles */}
      {particles.map(p => (
        <motion.div key={p.id} className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size,
            background: `hsla(${p.hue}, 50%, 65%, 0.3)`,
            filter: `blur(${p.size}px)`,
          }}
          animate={{ y: [0, -15, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative z-10 text-center space-y-8 px-8 max-w-lg">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1"
              initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl text-foreground/55 italic">
              You've been carrying a lot.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.85, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic">
              I'm not asking you to drop it.<br />
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1.5 }}
                className="text-foreground/55 text-base md:text-xl">
                I know it doesn't work like that.
              </motion.span>
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-2xl md:text-4xl text-foreground/90 italic leading-relaxed">
              But while you're figuring it out 
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.div key="p4"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              className="space-y-4">
              <p className="font-display text-2xl md:text-5xl text-foreground/90 italic"
                style={{
                  color: "hsla(160, 55%, 68%, 1)",
                  textShadow: "0 0 40px hsla(160,55%,65%,0.4)",
                }}>
                you can rest here.
              </p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
                transition={{ delay: 1.5, duration: 1.5 }}
                className="font-display text-base md:text-xl text-foreground/50 italic">
                No pressure. No performance. Just this. 🌿
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
