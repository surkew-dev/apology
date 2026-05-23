import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const LINES = [
  { text: "You don't have to be okay right now.", hue: 220 },
  { text: "You don't have to have it figured out.", hue: 280 },
  { text: "You don't have to smile through it.", hue: 320 },
  { text: "You don't have to explain yourself.", hue: 350 },
  { text: "You just have to keep breathing.", hue: 160 },
];

export const SceneYouDontHaveToBeOkay = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...LINES.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 1200 + i * 2500)
      ),
      setTimeout(() => setPhase(2), 1200 + LINES.length * 2500 + 1200),
      setTimeout(() => onComplete(), 1200 + LINES.length * 2500 + 6500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <div className="space-y-4 max-w-md w-full relative z-10">
        <AnimatePresence>
          {phase >= 1 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              className="font-body text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
              permission slip for Erivan
            </motion.p>
          )}
        </AnimatePresence>

        {LINES.map((line, i) => (
          <AnimatePresence key={i}>
            {visible.includes(i) && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="flex items-start gap-3"
              >
                <motion.span
                  className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: `hsla(${line.hue}, 60%, 65%, 0.8)` }}
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                />
                <p className="font-display text-lg md:text-2xl text-foreground/85 italic leading-relaxed"
                  style={i === LINES.length - 1 ? {
                    color: `hsla(${line.hue}, 65%, 70%, 1)`,
                    textShadow: `0 0 20px hsla(${line.hue}, 65%, 65%, 0.3)`,
                  } : {}}>
                  {line.text}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="mt-10 text-center space-y-3 px-8">
            <p className="font-display text-xl md:text-3xl text-glow-pink italic"
              style={{ textShadow: "0 0 25px hsla(320,80%,75%,0.4)" }}>
              That is enough. You are enough.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.6 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-base text-foreground/50 italic">
              Even on the hardest days. 🌱
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
