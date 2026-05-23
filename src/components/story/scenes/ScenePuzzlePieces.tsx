import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const pieces = [
  { text: "your laugh", x: 18, y: 25, rot: -12 },
  { text: "your voice", x: 72, y: 20, rot: 8 },
  { text: "your kindness", x: 25, y: 65, rot: -5 },
  { text: "your weirdness", x: 68, y: 70, rot: 15 },
  { text: "your smile", x: 45, y: 15, rot: -8 },
  { text: "your silence", x: 50, y: 75, rot: 6 },
];

export const ScenePuzzlePieces = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 5500),
      setTimeout(() => setPhase(3), 8500),
      setTimeout(() => onComplete(), 12000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full overflow-hidden px-8">
      {/* Scattered puzzle pieces that merge to center */}
      {phase >= 1 && pieces.map((p, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 0,
            x: `${p.x - 50}vw`,
            y: `${p.y - 50}vh`,
            rotate: p.rot,
            scale: 0.8,
          }}
          animate={{
            opacity: phase >= 2 ? 0.2 : 1,
            x: phase >= 2 ? 0 : `${p.x - 50}vw`,
            y: phase >= 2 ? 0 : `${p.y - 50}vh`,
            rotate: phase >= 2 ? 0 : p.rot,
            scale: phase >= 2 ? 0.5 : 1,
          }}
          transition={{
            duration: phase >= 2 ? 2 : 1,
            delay: phase >= 2 ? 0 : i * 0.3,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="absolute px-4 py-2 rounded-lg border border-foreground/15 font-body text-sm md:text-base text-foreground/80"
          style={{
            background: `hsla(${280 + i * 15}, 40%, 45%, 0.15)`,
          }}
        >
          {p.text}
        </motion.div>
      ))}

      <div className="relative z-10 text-center space-y-5">
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-lg md:text-2xl text-foreground/60 italic"
          >
            Every little piece of you…
          </motion.p>
        )}

        {phase >= 3 && (
          <motion.p
            initial={{ opacity: 0, scale: 0.9, filter: "blur(5px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2 }}
            className="font-display text-2xl md:text-4xl text-glow-warm font-semibold"
            style={{ textShadow: "0 0 25px hsla(350, 60%, 72%, 0.4)" }}
          >
            makes the whole picture beautiful. 🧩
          </motion.p>
        )}
      </div>
    </div>
  );
};
