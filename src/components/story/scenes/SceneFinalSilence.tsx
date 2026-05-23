import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneFinalSilence = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 2000);
    const t2 = setTimeout(() => setPhase(2), 7000);
    const t3 = setTimeout(() => onComplete(), 13000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full bg-background px-8">
      <div className="text-center space-y-6 max-w-lg">
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 3 }}
            className="font-display text-2xl md:text-4xl text-foreground/55 italic"
          >
            Whatever you decide 
          </motion.p>
        )}
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 3 }}
            className="font-display text-xl md:text-3xl text-foreground/80 italic"
          >
            I hope you choose yourself first. 🌿
          </motion.p>
        )}
      </div>
    </div>
  );
};
