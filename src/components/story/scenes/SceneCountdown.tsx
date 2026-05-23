import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

export const SceneCountdown = ({ onComplete }: Props) => {
  const [display, setDisplay] = useState<string | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const steps = [
      { time: 600, value: "3" },
      { time: 2000, value: "2" },
      { time: 3400, value: "1" },
      { time: 4800, value: "✨" },
    ];

    const timers = steps.map(({ time, value }) =>
      setTimeout(() => setDisplay(value), time)
    );

    const endTimer = setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 5800);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(endTimer);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex items-center justify-center h-full w-full">
      <AnimatePresence mode="wait">
        {display && (
          <motion.span
            key={display}
            initial={{ opacity: 0, scale: 3, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.3, filter: "blur(6px)" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`font-display font-bold ${display === "✨" ? "text-5xl" : "text-7xl md:text-9xl text-glow-gold"}`}
            style={display !== "✨" ? { textShadow: "0 0 50px hsla(var(--glow-gold) / 0.5)" } : {}}
          >
            {display}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
};
