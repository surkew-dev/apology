import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const traits = [
  { text: "the version of you that laughs too loud", keep: false },
  { text: "the version of you that overthinks at 2am", keep: true },
  { text: "the version of you that pretends to be fine", keep: false },
  { text: "the version of you that cries at movies", keep: true },
  { text: "the version of you that's scared sometimes", keep: true },
  { text: "every version of you", keep: true },
];

export const SceneTheRealYou = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visibleTraits, setVisibleTraits] = useState<number[]>([]);
  const [crossedOut, setCrossedOut] = useState<number[]>([]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      ...traits.map((_, i) =>
        setTimeout(() => setVisibleTraits(p => [...p, i]), 2000 + i * 1400)
      ),
      ...traits.map((t, i) =>
        !t.keep ? setTimeout(() => setCrossedOut(p => [...p, i]), 2000 + i * 1400 + 800) : null
      ).filter(Boolean) as ReturnType<typeof setTimeout>[],
      setTimeout(() => setPhase(2), 2000 + traits.length * 1400 + 1200),
      setTimeout(() => onComplete(), 2000 + traits.length * 1400 + 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="font-display text-xl md:text-3xl text-foreground/70 italic mb-10 text-center"
          >
            People only love the "presentable" you.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="space-y-3 max-w-md w-full relative z-10">
        {traits.map((trait, i) => (
          <AnimatePresence key={i}>
            {visibleTraits.includes(i) && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="flex items-center gap-3 px-4 py-2"
              >
                <motion.span
                  animate={trait.keep && !crossedOut.includes(i)
                    ? { scale: [1, 1.4, 1], color: ["hsla(320,70%,70%,1)", "hsla(40,90%,70%,1)", "hsla(320,70%,70%,1)"] }
                    : {}}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-lg"
                >
                  {crossedOut.includes(i) ? "✗" : "✓"}
                </motion.span>
                <motion.p
                  animate={crossedOut.includes(i)
                    ? { opacity: 0.3, textDecoration: "line-through" }
                    : { opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="font-display text-base md:text-lg text-foreground/85 italic"
                >
                  {trait.text}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="mt-10 font-display text-2xl md:text-4xl text-glow-pink italic text-center"
            style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.4)" }}
          >
            I love all of them. 💗
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
