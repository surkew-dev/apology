import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const objects = [
  { emoji: "🌍", label: "Big", orbit: 55, duration: 7, delay: 0 },
  { emoji: "☀️", label: "Bigger", orbit: 95, duration: 9, delay: 2 },
  { emoji: "🌌", label: "Even bigger", orbit: 135, duration: 11, delay: 4 },
  { emoji: "🌠", label: "Endless", orbit: 175, duration: 13, delay: 6 },
];

export const SceneSolarSystem = ({ onComplete }: Props) => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const [phase, setPhase] = useState(0); // 0=orbits, 1=fade orbits, 2=heart orbits outside

  useEffect(() => {
    const timers = [
      ...objects.map((_, i) =>
        setTimeout(() => setVisibleItems(p => [...p, i]), 1000 + i * 2000)
      ),
      setTimeout(() => setPhase(1), 10000),
      setTimeout(() => setPhase(2), 11500),
      setTimeout(() => onComplete(), 18000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="relative" style={{ width: 420, height: 420 }}>
        {/* Center dot */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-foreground/20" />

        {/* Orbiting objects */}
        <AnimatePresence>
          {phase < 1 && objects.map((obj, i) => (
            visibleItems.includes(i) && (
              <motion.div
                key={obj.emoji}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.3 }}
                transition={{ duration: 1 }}
                className="absolute left-1/2 top-1/2"
                style={{
                  width: obj.orbit * 2,
                  height: obj.orbit * 2,
                  marginLeft: -obj.orbit,
                  marginTop: -obj.orbit,
                  animation: `spin-orbit ${obj.duration}s linear infinite`,
                }}
              >
                <div className="absolute inset-0 rounded-full border border-foreground/10" />
                <div className="absolute left-1/2 -translate-x-1/2 -top-4 flex flex-col items-center gap-1">
                  <span className="text-2xl md:text-3xl">{obj.emoji}</span>
                  <span className="font-body text-xs md:text-sm text-foreground/60 whitespace-nowrap">
                    {obj.label}
                  </span>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Phase 2: Heart in center with orbit rings around it */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              {/* Heart at center */}
              <motion.span
                className="text-5xl md:text-7xl z-10 relative"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                ❤️
              </motion.span>

              {/* Orbit rings circling the heart */}
              {[60, 100, 140, 180].map((r, i) => (
                <div
                  key={r}
                  className="absolute left-1/2 top-1/2 rounded-full border border-foreground/10"
                  style={{
                    width: r * 2,
                    height: r * 2,
                    marginLeft: -r,
                    marginTop: -r,
                    animation: `spin-orbit ${8 + i * 3}s linear infinite`,
                    animationDirection: i % 2 === 0 ? "normal" : "reverse",
                  }}
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.3, duration: 0.8 }}
                    className="absolute left-1/2 -translate-x-1/2 -top-3 text-lg md:text-xl"
                  >
                    {objects[i].emoji}
                  </motion.span>
                </div>
              ))}

              {/* Text below */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1.5 }}
                className="absolute bottom-4 md:bottom-8 text-center space-y-3"
              >
                <p className="font-display text-lg md:text-2xl text-foreground/80 italic">
                  And still…
                </p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3.5, duration: 1.5 }}
                  className="font-display text-xl md:text-3xl text-glow-pink italic"
                  style={{ textShadow: "0 0 30px hsla(var(--glow-pink) / 0.5)" }}
                >
                  My love for you is bigger.
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
