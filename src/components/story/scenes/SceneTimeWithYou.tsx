import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const moments = [
  { label: "5 minutes", desc: "already laughing", icon: "😂" },
  { label: "1 hour", desc: "feels like 10 minutes", icon: "⏱️" },
  { label: "all day", desc: "still not enough", icon: "🌅" },
];

export const SceneTimeWithYou = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState<number[]>([]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      ...moments.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 2000 + i * 2500)
      ),
      setTimeout(() => setPhase(2), 2000 + moments.length * 2500 + 800),
      setTimeout(() => onComplete(), 2000 + moments.length * 2500 + 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.75, y: 0 }}
            transition={{ duration: 1.2 }}
            className="font-display text-xl md:text-3xl text-foreground/70 italic mb-12 text-center"
          >
            Time with you:
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center gap-6 w-full max-w-sm relative z-10">
        {moments.map((m, i) => (
          <AnimatePresence key={i}>
            {visible.includes(i) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, type: "spring", stiffness: 180 }}
                className="w-full flex items-center gap-5 px-6 py-4 rounded-2xl"
                style={{
                  background: `hsla(${[320, 40, 280][i]}, 40%, 25%, 0.2)`,
                  border: `1px solid hsla(${[320, 40, 280][i]}, 40%, 55%, 0.2)`,
                }}
              >
                <motion.span
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-3xl flex-shrink-0"
                >
                  {m.icon}
                </motion.span>
                <div>
                  <p className="font-display text-lg md:text-xl text-glow-gold font-semibold"
                    style={{ textShadow: "0 0 15px hsla(40,90%,70%,0.3)" }}>
                    {m.label}
                  </p>
                  <p className="font-display text-sm md:text-base text-foreground/65 italic">{m.desc}</p>
                </div>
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
            className="mt-12 font-display text-2xl md:text-4xl text-glow-pink italic text-center"
            style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.45)" }}
          >
            I never want to leave. 🫶
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
