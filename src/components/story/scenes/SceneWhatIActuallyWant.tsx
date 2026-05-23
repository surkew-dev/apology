import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const WANTS = [
  { want: "to fix what I broke.", simple: true },
  { want: "to hear your voice again.", simple: true },
  { want: "a chance to show you I changed.", simple: true },
  { want: "us, the way we were, better.", simple: false },
  { want: "you back in my life.", simple: false },
];

export const SceneWhatIActuallyWant = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 600),
      ...WANTS.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 1500 + i * 2200)
      ),
      setTimeout(() => setPhase(2), 1500 + WANTS.length * 2200 + 1000),
      setTimeout(() => onComplete(), 1500 + WANTS.length * 2200 + 6000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ duration: 1 }}
            className="font-display text-base md:text-xl text-foreground/45 italic mb-8 text-center">
            What I actually want:
          </motion.p>
        )}
      </AnimatePresence>

      <div className="space-y-4 w-full max-w-md">
        {WANTS.map((w, i) => (
          <AnimatePresence key={i}>
            {visible.includes(i) && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-start gap-4"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                  className="text-xl flex-shrink-0 mt-0.5"
                >
                  {i < 3 ? "🙏" : i === 3 ? "💚" : "🤍"}
                </motion.span>
                <p className={`font-display italic leading-relaxed ${
                  w.simple
                    ? "text-lg md:text-2xl text-foreground/75"
                    : "text-xl md:text-3xl text-foreground/90"
                }`}
                  style={!w.simple ? {
                    color: i === 4 ? "hsla(40,80%,72%,1)" : undefined,
                    textShadow: i === 4 ? "0 0 20px hsla(40,80%,70%,0.3)" : "0 0 15px hsla(320,70%,70%,0.2)",
                  } : {}}>
                  {w.want}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="mt-10 text-center space-y-3 px-8">
            <p className="font-display text-xl md:text-3xl text-glow-warm italic"
              style={{ textShadow: "0 0 25px hsla(350,60%,72%,0.4)" }}>
              I'm not asking you to pretend it was easy.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
              transition={{ delay: 1, duration: 1.5 }}
              className="font-display text-base text-foreground/50 italic">
              Just that you know it's real. 🤍
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
