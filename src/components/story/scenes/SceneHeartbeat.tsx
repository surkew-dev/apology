import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneHeartbeat = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [beats, setBeats] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 9000),
      setTimeout(() => setPhase(4), 12500),
      setTimeout(() => onComplete(), 16000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  // Count heartbeats
  useEffect(() => {
    if (phase < 1) return;
    const interval = setInterval(() => {
      setBeats(b => b + 1);
    }, 1500);
    return () => clearInterval(interval);
  }, [phase]);

  // ECG path
  const ecgPath = "M0,50 L15,50 L20,50 L25,20 L30,80 L35,10 L40,90 L45,50 L55,50 L60,50 L65,35 L68,65 L71,35 L74,50 L100,50";

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 overflow-hidden">
      {/* ECG line */}
      {phase >= 1 && (
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <svg viewBox="0 0 100 100" className="w-full h-32" preserveAspectRatio="none">
            <motion.path
              d={ecgPath}
              fill="none"
              stroke="hsla(350, 70%, 65%, 1)"
              strokeWidth="0.8"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </svg>
        </div>
      )}

      {/* Pulsing heart */}
      {phase >= 1 && (
        <motion.div
          animate={{
            scale: [1, 1.15, 1, 1.15, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-6xl md:text-8xl mb-8 relative z-10"
          style={{ filter: "drop-shadow(0 0 20px hsla(350, 70%, 65%, 0.6))" }}
        >
          🫀
        </motion.div>
      )}

      <div className="relative z-10 text-center space-y-5">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p
              key="p1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-lg md:text-2xl text-foreground/60 italic"
            >
              A heart beats about 100,000 times a day.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p
              key="p2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.85, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic"
            >
              Some of those beats skip a little…
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p
              key="p3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-foreground/80 italic"
            >
              whenever you walk into a room.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p
              key="p4"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 2 }}
              className="font-display text-2xl md:text-4xl text-glow-warm italic"
              style={{ textShadow: "0 0 30px hsla(350, 60%, 72%, 0.5)" }}
            >
              That's just science, Erivan. 🫀
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
