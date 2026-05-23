import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneInvisibleThread = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 3500),
      setTimeout(() => setPhase(3), 6500),
      setTimeout(() => setPhase(4), 9000),
      setTimeout(() => onComplete(), 12500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full overflow-hidden px-8">
      {/* Thread SVG */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {phase >= 1 && (
          <motion.path
            d="M 15 50 Q 30 20, 50 50 Q 70 80, 85 50"
            fill="none"
            stroke="hsla(320, 70%, 70%, 0.4)"
            strokeWidth="0.15"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
        )}
      </svg>

      {/* Two dots at ends */}
      {phase >= 1 && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute w-3 h-3 rounded-full bg-glow-pink"
            style={{ left: "15%", top: "50%", boxShadow: "0 0 15px hsla(320, 70%, 70%, 0.6)" }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="absolute w-3 h-3 rounded-full bg-glow-purple"
            style={{ right: "15%", top: "50%", boxShadow: "0 0 15px hsla(280, 70%, 70%, 0.6)" }}
          />
        </>
      )}

      <div className="relative z-10 text-center space-y-5">
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-lg md:text-2xl text-foreground/60 italic"
          >
            They say there's an invisible thread…
          </motion.p>
        )}

        {phase >= 3 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-xl md:text-3xl text-foreground/80 italic"
          >
            connecting people who are meant to meet.
          </motion.p>
        )}

        {phase >= 4 && (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="font-display text-2xl md:text-4xl text-glow-warm font-semibold"
            style={{ textShadow: "0 0 25px hsla(350, 60%, 72%, 0.4)" }}
          >
            Ours must be unbreakable. 🧵✨
          </motion.p>
        )}
      </div>
    </div>
  );
};
