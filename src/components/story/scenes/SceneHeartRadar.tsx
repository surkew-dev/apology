import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneHeartRadar = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 8000),
      setTimeout(() => onComplete(), 11500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    if (phase < 1) return;
    const interval = setInterval(() => setPulseCount(p => p + 1), 1500);
    return () => clearInterval(interval);
  }, [phase]);

  return (
    <div className="flex items-center justify-center h-full w-full overflow-hidden px-8">
      {/* Radar rings */}
      {phase >= 1 && Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={`ring-${i}-${pulseCount}`}
          initial={{ scale: 0.2, opacity: 0.6 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 3, delay: i * 0.5, ease: "easeOut" }}
          className="absolute rounded-full border border-glow-pink/30 pointer-events-none"
          style={{ width: 80, height: 80 }}
        />
      ))}

      {/* Center heart */}
      {phase >= 1 && (
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute text-4xl md:text-5xl"
        >
          ❤️
        </motion.div>
      )}

      <div className="relative z-10 text-center space-y-5 mt-32">
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.8, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-lg md:text-2xl text-foreground/70 italic"
          >
            No matter where I look…
          </motion.p>
        )}

        {phase >= 3 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="font-display text-2xl md:text-4xl text-glow-pink font-semibold"
            style={{ textShadow: "0 0 25px hsla(var(--glow-pink) / 0.5)" }}
          >
            my heart always points to you. 💗
          </motion.p>
        )}
      </div>
    </div>
  );
};
