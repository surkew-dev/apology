import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

export const SceneEverythingStops = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const floatingItems = useMemo(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: 5 + Math.random() * 90,
      y: 5 + Math.random() * 90,
      size: 2 + Math.random() * 4,
      hue: [220, 280, 320, 40][Math.floor(Math.random() * 4)],
      duration: 3 + Math.random() * 4,
    })), []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 2000),  // name appears, everything freezes
      setTimeout(() => setPhase(2), 5000),  // text line 1
      setTimeout(() => setPhase(3), 8500),  // text line 2
      setTimeout(() => onComplete(), 12000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full overflow-hidden">
      {/* Moving particles that FREEZE */}
      {floatingItems.map(item => (
        <div
          key={item.id}
          className="absolute rounded-full"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            width: item.size,
            height: item.size,
            background: `hsla(${item.hue}, 70%, 70%, 0.5)`,
            boxShadow: `0 0 ${item.size * 2}px hsla(${item.hue}, 70%, 70%, 0.3)`,
            animation: phase < 1 ? `float-particle ${item.duration}s ease-in-out infinite` : "none",
            transition: "all 0.8s ease-out",
          }}
        />
      ))}

      <div className="relative z-10 text-center space-y-8 px-8">
        {/* Name appears and everything stops */}
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5 }}
            className="font-display text-5xl md:text-7xl text-glow-pink font-semibold"
            style={{ textShadow: "0 0 40px hsla(var(--glow-pink) / 0.6)" }}
          >
            Erivan
          </motion.p>
        )}

        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-lg md:text-2xl text-foreground/70 italic"
          >
            It's funny… how everything pauses
          </motion.p>
        )}

        {phase >= 3 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-xl md:text-3xl text-foreground/90 italic"
          >
            when it's about you.
          </motion.p>
        )}
      </div>
    </div>
  );
};
