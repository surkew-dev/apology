import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneRainWindow = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const drops = useMemo(() => Array.from({ length: 35 }, (_, i) => ({
    id: i, x: Math.random() * 100, delay: Math.random() * 3,
    dur: 0.8 + Math.random() * 0.6, len: 12 + Math.random() * 20,
    opacity: 0.2 + Math.random() * 0.35,
  })), []);

  const streaks = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    id: i, x: 10 + i * 10 + Math.random() * 5,
    startY: 5 + Math.random() * 30, delay: Math.random() * 6,
    dur: 4 + Math.random() * 4,
  })), []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 9500),
      setTimeout(() => setPhase(4), 13500),
      setTimeout(() => onComplete(), 18000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Dark rainy atmosphere */}
      <div className="absolute inset-0"
        className="bg-background" />

      {/* Rain drops */}
      {drops.map(d => (
        <motion.div key={d.id} className="absolute rounded-full pointer-events-none"
          style={{
            left: `${d.x}%`, top: "-5%",
            width: 1.5, height: d.len,
            background: `linear-gradient(180deg, transparent, hsla(210,60%,70%,${d.opacity}), transparent)`,
          }}
          animate={{ y: ["0vh", "115vh"] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {/* Window frame */}
      <div className="absolute inset-4 md:inset-8 rounded-sm pointer-events-none"
        style={{
          border: "6px solid hsla(30,30%,25%,0.7)",
          boxShadow: "inset 0 0 40px hsla(0,0%,0%,0.3)",
        }}>
        <div className="absolute left-1/2 top-0 bottom-0 w-1.5 -translate-x-1/2"
          style={{ background: "hsla(30,30%,25%,0.7)" }} />
        <div className="absolute top-1/2 left-0 right-0 h-1.5 -translate-y-1/2"
          style={{ background: "hsla(30,30%,25%,0.7)" }} />
      </div>

      {/* Water streaks on glass */}
      {streaks.map(s => (
        <motion.div key={s.id} className="absolute pointer-events-none"
          style={{
            left: `${s.x}%`, top: `${s.startY}%`,
            width: 1.5,
            background: `linear-gradient(180deg, transparent, hsla(210,50%,75%,0.25), hsla(210,50%,75%,0.1), transparent)`,
          }}
          animate={{ height: [0, 60 + Math.random() * 80], opacity: [0, 0.6, 0] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, repeatDelay: 3 + Math.random() * 4 }}
        />
      ))}

      {/* Condensation fog on glass — bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(180deg, transparent, hsla(210,40%,60%,0.04))" }} />

      <div className="relative z-10 text-center px-10 space-y-6">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1"
              initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-lg md:text-2xl text-foreground/50 italic">
              Rainy days always make me think of you.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.8, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/75 italic">
              Something about the quiet. The grey.<br />
              How the world slows down<br />and there's nothing to do but feel things.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.9, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/85 italic">
              And what I feel, every time,<br />
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1.2 }}
                className="text-glow-pink" style={{ textShadow: "0 0 20px hsla(320,80%,75%,0.4)" }}>
                is you.
              </motion.span>
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 30px hsla(45,90%,70%,0.4)" }}>
              You're my favourite kind of weather. 🌧️
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
