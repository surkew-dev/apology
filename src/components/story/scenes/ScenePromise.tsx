import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const promises = [
  { text: "To listen before I speak", emoji: "👂" },
  { text: "To choose you over my ego", emoji: "🫀" },
  { text: "To be the person you deserve", emoji: "🌱" },
  { text: "To never let us get here again", emoji: "🤝" },
];

export const ScenePromise = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visiblePromises, setVisiblePromises] = useState<number[]>([]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      ...promises.map((_, i) =>
        setTimeout(() => setVisiblePromises(p => [...p, i]), 3000 + i * 2000)
      ),
      setTimeout(() => setPhase(2), 3000 + promises.length * 2000 + 1500),
      setTimeout(() => onComplete(), 3000 + promises.length * 2000 + 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-2xl md:text-4xl text-foreground/90 italic mb-14 text-center"
          >
            If you give me another chance…
          </motion.h2>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-6 max-w-lg relative z-10">
        {promises.map((p, i) => (
          <AnimatePresence key={i}>
            {visiblePromises.includes(i) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: -5 + Math.random() * 10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
                className="flex flex-col items-center text-center p-5 rounded-2xl backdrop-blur-sm"
                style={{
                  background: `hsla(${[280, 40, 320, 220][i]}, 40%, 30%, 0.2)`,
                  border: `1px solid hsla(${[280, 40, 320, 220][i]}, 40%, 50%, 0.25)`,
                }}
              >
                <motion.span
                  className="text-3xl mb-3"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                >
                  {p.emoji}
                </motion.span>
                <p className="font-display text-sm md:text-base text-foreground/85 italic leading-relaxed">
                  {p.text}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="mt-10 font-display text-xl md:text-3xl text-glow-warm italic text-center"
            style={{ textShadow: "0 0 25px hsla(350, 60%, 72%, 0.4)" }}
          >
            That's a real promise. 🤍
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
