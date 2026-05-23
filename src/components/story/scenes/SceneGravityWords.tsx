import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

// Words that orbit — about a long-distance, never-met connection
const words = ["voice notes", "screenshots", "Monkeys", "long waits", "blue ticks", "distance", "you"];

export const SceneGravityWords = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const positions = useMemo(() =>
    words.map((_, i) => {
      const angle = (i / words.length) * Math.PI * 2;
      const radius = 120;
      return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
    }), []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 4500),
      setTimeout(() => setPhase(3), 7000),
      setTimeout(() => onComplete(), 11500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-8">
      <div className="relative flex items-center justify-center" style={{ width: 340, height: 340 }}>
        {words.map((word, i) => {
          const isLast = i === words.length - 1;
          return (
            <motion.div key={word}
              className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display whitespace-nowrap ${
                isLast ? "text-base md:text-xl text-glow-pink" : "text-sm md:text-base text-foreground/60"
              }`}
              style={isLast ? { textShadow: "0 0 20px hsla(320,70%,70%,0.5)" } : {}}
              initial={{ opacity: 0, scale: 0.8, filter: "blur(6px)" }}
              animate={phase === 0 ? {} : phase === 1 ? {
                opacity: 1, scale: 1, filter: "blur(0px)",
                x: positions[i].x, y: positions[i].y,
              } : phase === 2 ? {
                opacity: isLast ? 1 : 0.3, scale: isLast ? 1.3 : 0.8,
                x: isLast ? 0 : positions[i].x * 1.4, y: isLast ? 0 : positions[i].y * 1.4,
                filter: isLast ? "blur(0px)" : "blur(3px)",
              } : {
                opacity: isLast ? 1 : 0,
                x: isLast ? 0 : positions[i].x * 2, y: isLast ? 0 : positions[i].y * 2,
              }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            >
              {word}
            </motion.div>
          );
        })}

        {phase >= 3 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.4 }}
            transition={{ delay: 1.5, duration: 2 }}
            className="absolute bottom-[-60px] left-1/2 -translate-x-1/2 font-display text-sm text-foreground/35 italic whitespace-nowrap">
            everything else is just context.
          </motion.p>
        )}
      </div>
    </div>
  );
};
