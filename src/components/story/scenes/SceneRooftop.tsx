import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneRooftop = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const cityLights = useMemo(() => Array.from({ length: 45 }, (_, i) => ({
    id: i, x: Math.random() * 100, y: 50 + Math.random() * 50,
    w: 2 + Math.random() * 8, h: 6 + Math.random() * 20,
    hue: [40, 220, 320, 160, 280][Math.floor(Math.random() * 5)],
    delay: Math.random() * 3, dur: 1.5 + Math.random() * 2,
  })), []);

  const stars = useMemo(() => Array.from({ length: 30 }, (_, i) => ({
    id: i, x: Math.random() * 100, y: Math.random() * 45,
    size: 0.8 + Math.random() * 2, delay: Math.random() * 4, dur: 2 + Math.random() * 3,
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
    <div className="relative flex items-end justify-center h-full w-full overflow-hidden">
      {/* Night sky */}
      <div className="absolute inset-0"
        className="bg-background" />

      {/* Stars */}
      {stars.map(s => (
        <motion.div key={s.id} className="absolute rounded-full bg-white"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.15, 0.8, 0.15] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }} />
      ))}

      {/* City lights below */}
      {cityLights.map(l => (
        <motion.div key={l.id} className="absolute rounded-sm"
          style={{
            left: `${l.x}%`, bottom: 0,
            width: l.w, height: l.h,
            background: `hsla(${l.hue}, 60%, 65%, 0.5)`,
          }}
          animate={{ opacity: [0.4, 0.7, 0.3, 0.65] }}
          transition={{ duration: l.dur, delay: l.delay, repeat: Infinity }} />
      ))}

      {/* Rooftop ledge */}
      <div className="absolute bottom-0 left-0 right-0 h-8"
        style={{ background: "hsla(220,20%,14%,1)", borderTop: "2px solid hsla(220,20%,22%,0.8)" }} />

      {/* Text content — floating above city */}
      <div className="relative z-10 text-center px-8 pb-20 space-y-6 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 0.6, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-lg md:text-2xl text-foreground/55 italic">
              If I could choose any moment to freeze 
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 0.85, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.8 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic leading-relaxed">
              it would be a rooftop somewhere,<br />
              city below, sky above,<br />
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1.5 }}>
                and you next to me.
              </motion.span>
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 0.9, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.8 }}
              className="font-display text-xl md:text-3xl text-foreground/85 italic">
              Not saying anything.<br />
              Just there. Just us.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 2 }}
              className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 35px hsla(45,90%,70%,0.45)" }}>
              That would be enough.<br />That would be everything. 🌆
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
