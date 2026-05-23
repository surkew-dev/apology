import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneFakeChoice = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1000);
    return () => { clearTimeout(t1); };
  }, []);

  const handleClick = () => {
    if (phase === 1) setPhase(2);
  };

  useEffect(() => {
    if (phase === 2) {
      const t1 = setTimeout(() => onComplete(), 4000);
      return () => { clearTimeout(t1); };
    }
  }, [phase, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8" onClick={(e) => e.stopPropagation()}>
      <AnimatePresence mode="wait">
        {phase === 1 && (
          <motion.div
            key="choice"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="text-center space-y-8"
          >
            <p className="font-display text-2xl md:text-3xl text-foreground/80 italic">
              So… do you want to keep going?
            </p>
            <div className="flex gap-6 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleClick}
                className="px-8 py-3 rounded-full font-body text-base border border-muted-foreground/30 text-muted-foreground hover:text-foreground transition-colors backdrop-blur-md"
                style={{ background: "hsla(260, 25%, 20%, 0.5)" }}
              >
                Skip →
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleClick}
                className="px-8 py-3 rounded-full font-body text-base text-foreground backdrop-blur-md"
                style={{
                  background: "linear-gradient(135deg, hsla(320, 60%, 50%, 0.4), hsla(280, 50%, 45%, 0.4))",
                  border: "1px solid hsla(320, 60%, 60%, 0.4)",
                }}
              >
                Continue ❤️
              </motion.button>
            </div>
          </motion.div>
        )}

        {phase === 2 && (
          <motion.div
            key="response"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="text-center space-y-4"
          >
            <p className="font-display text-2xl md:text-4xl text-glow-gold italic">
              Yeah… you're not skipping this story 😄
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="font-body text-lg text-muted-foreground"
            >
              Nice try though ✨
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
