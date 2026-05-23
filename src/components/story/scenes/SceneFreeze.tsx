import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneFreeze = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1000);
    const t2 = setTimeout(() => setPhase(2), 3500); // freeze
    const t3 = setTimeout(() => setPhase(3), 6500); // text
    const t4 = setTimeout(() => onComplete(), 10000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full px-8">
      {/* Particles that freeze */}
      {Array.from({ length: 15 }, (_, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-glow-purple/50"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            boxShadow: "0 0 8px hsla(280, 70%, 70%, 0.4)",
            animation: phase < 2
              ? `float-gentle ${3 + i * 0.3}s ease-in-out infinite`
              : "none",
            transition: "all 1s ease-out",
          }}
        />
      ))}

      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-2xl md:text-3xl text-foreground/80 italic text-center"
          >
            But behind all the laughter…
          </motion.p>
        )}
      </AnimatePresence>

      {/* Freeze effect */}
      {phase >= 2 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, hsla(220, 60%, 50%, 0.05), transparent 70%)",
          }}
        />
      )}

      <AnimatePresence>
        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4"
          >
            <p className="font-display text-xl md:text-3xl text-muted-foreground italic">
              Yeah… this moment matters.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="font-display text-2xl md:text-4xl text-glow-warm italic"
              style={{ textShadow: "0 0 25px hsla(350, 60%, 72%, 0.4)" }}
            >
              You became someone really important to me.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
