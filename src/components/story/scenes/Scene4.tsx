import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const words = ["Kind", "Funny", "Comforting", "Real"];

export const Scene4 = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visibleWords, setVisibleWords] = useState<number[]>([]);
  const [gathered, setGathered] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      ...words.map((_, i) =>
        setTimeout(() => setVisibleWords(p => [...p, i]), 2500 + i * 1000)
      ),
      setTimeout(() => setGathered(true), 7000),
      setTimeout(() => setPhase(2), 9000),
      setTimeout(() => onComplete(), 12000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const scatterPositions = [
    { x: -120, y: -80 }, { x: 130, y: -60 },
    { x: -100, y: 80 }, { x: 110, y: 70 },
  ];

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence mode="wait">
        {phase === 1 && !gathered && (
          <motion.p
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{ duration: 1.5 }}
            className="font-display text-2xl md:text-4xl text-foreground/90 italic mb-16 text-center"
          >
            Some people are just… different.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="relative flex items-center justify-center" style={{ minHeight: 200, minWidth: 300 }}>
        {words.map((word, i) => (
          visibleWords.includes(i) && (
            <motion.span
              key={word}
              initial={{ opacity: 0, scale: 0, x: scatterPositions[i].x, y: scatterPositions[i].y }}
              animate={{
                opacity: gathered ? 0 : 1,
                scale: gathered ? 0.3 : 1,
                x: gathered ? 0 : scatterPositions[i].x,
                y: gathered ? 0 : scatterPositions[i].y,
              }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute font-display text-xl md:text-3xl font-medium text-glow-pink"
              style={{ textShadow: "0 0 20px hsla(320, 80%, 75%, 0.5)" }}
            >
              {word}
            </motion.span>
          )
        ))}

        <AnimatePresence>
          {gathered && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
              className="font-display text-3xl md:text-5xl font-semibold text-glow-gold text-center"
              style={{ textShadow: "0 0 30px hsla(40, 90%, 70%, 0.5)" }}
            >
              That's you.
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
