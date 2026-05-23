import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneSameMoon = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const stars = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    id: i, x: Math.random() * 100, y: Math.random() * 70,
    size: 0.8 + Math.random() * 2.2, delay: Math.random() * 4, dur: 2 + Math.random() * 3,
  })), []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 4500),
      setTimeout(() => setPhase(3), 8500),
      setTimeout(() => setPhase(4), 12500),
      setTimeout(() => onComplete(), 17500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, hsla(230,40%,6%,1) 0%, hsla(250,30%,10%,1) 100%)" }} />

      {stars.map(s => (
        <motion.div key={s.id} className="absolute rounded-full bg-white pointer-events-none"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Moon */}
      <div className="absolute top-[12%] right-[20%] w-14 h-14 rounded-full"
        style={{ background: "hsla(45,90%,85%,0.9)", boxShadow: "0 0 30px 10px hsla(45,80%,70%,0.2)" }} />

      <div className="relative z-10 text-center px-8 space-y-0">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1" initial={{ opacity: 0 }} animate={{ opacity: 0.55 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-lg md:text-2xl text-foreground/50 italic">
              right now, somewhere over Zakho…
            </motion.p>
          )}
          {phase === 2 && (
            <motion.div key="p2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }} className="space-y-3">
              <p className="font-display text-2xl md:text-4xl text-foreground/85 italic">
                there's a moon.
              </p>
              <p className="font-display text-base md:text-xl text-foreground/50 italic">
                and right now, I'm looking at it too.
              </p>
            </motion.div>
          )}
          {phase === 3 && (
            <motion.p key="p3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic leading-relaxed">
              we've never been in the same room.<br/>
             
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-3xl italic text-glow-warm"
              style={{ textShadow: "0 0 25px hsla(45,80%,65%,0.4)" }}>
              but we share this moon. 🌙<br/>
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
                transition={{ delay: 1.5, duration: 2 }}
                className="text-base md:text-xl text-foreground/60">
                that counts for something.
              </motion.span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
