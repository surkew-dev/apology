import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

// Long distance: "one day" feels heavy — it's a wish, not just a dream
const lines = [
  "One day I want to actually meet you.",
  "not on a screen. not through a voice note.",
  "just you, in front of me.",
  "and I'll probably forget everything I planned to say.",
  "and that's okay.",
];

export const SceneOneDay = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [lineIdx, setLineIdx] = useState(0);

  const floatingDots = useMemo(() => Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: 10 + Math.random() * 80,
    y: 10 + Math.random() * 80,
    size: 3 + Math.random() * 5,
    duration: 4 + Math.random() * 4,
    delay: Math.random() * 3,
    hue: [320, 280, 40, 140][Math.floor(Math.random() * 4)],
  })), []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      ...lines.map((_, i) =>
        setTimeout(() => setLineIdx(i), 800 + i * 3000)
      ),
      setTimeout(() => setPhase(2), 800 + lines.length * 3000 + 500),
      setTimeout(() => onComplete(), 800 + lines.length * 3000 + 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {floatingDots.map(d => (
        <motion.div key={d.id}
          className="absolute rounded-full pointer-events-none"
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size,
            background: `hsla(${d.hue}, 60%, 65%, 0.3)` }}
          animate={{ y: [0, -10, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative z-10 text-center px-8 max-w-md space-y-6">
        <AnimatePresence mode="wait">
          {phase >= 1 && (
            <motion.p key={lineIdx}
              initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 1.5 }}
              className={`font-display italic leading-relaxed ${
                lineIdx === 0 ? "text-2xl md:text-4xl text-glow-pink" :
                lineIdx === lines.length - 1 ? "text-xl md:text-3xl text-glow-gold" :
                "text-lg md:text-2xl text-foreground/75"
              }`}
              style={lineIdx === 0 ? { textShadow: "0 0 25px hsla(320,70%,70%,0.4)" } :
                     lineIdx === lines.length - 1 ? { textShadow: "0 0 20px hsla(40,80%,65%,0.4)" } : {}}
            >
              {lines[lineIdx]}
            </motion.p>
          )}
        </AnimatePresence>

        {phase >= 2 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.4 }}
            transition={{ duration: 2 }}
            className="font-display text-sm text-foreground/30 italic">
            someday. 🛫
          </motion.p>
        )}
      </div>
    </div>
  );
};
