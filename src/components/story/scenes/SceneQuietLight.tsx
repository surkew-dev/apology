import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneQuietLight = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 2500),  // light appears
      setTimeout(() => setPhase(2), 5000),  // line 1
      setTimeout(() => setPhase(3), 8000),  // line 2
      setTimeout(() => onComplete(), 12000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full bg-background">
      {/* Small glowing light */}
      {phase >= 1 && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className="w-3 h-3 rounded-full bg-glow-gold"
            style={{
              boxShadow: "0 0 20px 10px hsla(var(--glow-gold) / 0.4), 0 0 60px 30px hsla(var(--glow-gold) / 0.15)",
            }}
          />
        </motion.div>
      )}

      <div className="relative z-10 text-center space-y-4 px-8">
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 2 }}
            className="font-display text-xl md:text-3xl text-foreground/70 italic"
          >
            Even in the quiet moments…
          </motion.p>
        )}

        {phase >= 3 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="font-display text-2xl md:text-4xl text-glow-gold italic"
            style={{ textShadow: "0 0 25px hsla(var(--glow-gold) / 0.5)" }}
          >
            you make things feel brighter.
          </motion.p>
        )}
      </div>
    </div>
  );
};
