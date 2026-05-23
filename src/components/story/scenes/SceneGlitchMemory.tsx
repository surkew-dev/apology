import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

const fragments = [
  "the first time", "I couldn't stop", "thinking about",
  "your smile", "late at night", "I realized", "something changed",
  "in me", "because of you", "and I", "couldn't explain it",
  "but it felt", "like home", "like everything", "made sense",
];

export const SceneGlitchMemory = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [glitchFragments, setGlitchFragments] = useState<number[]>([]);
  const [stable, setStable] = useState(false);

  const positions = useMemo(() =>
    fragments.map(() => ({
      x: 5 + Math.random() * 90,
      y: 5 + Math.random() * 90,
      rotation: -30 + Math.random() * 60,
      size: 0.7 + Math.random() * 0.6,
    })), []);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase(1), 300));

    // Rapid glitch fragments
    let idx = 0;
    const glitchInterval = setInterval(() => {
      if (idx < fragments.length) {
        setGlitchFragments(p => [...p, idx]);
        idx++;
      }
    }, 180);
    timers.push(setTimeout(() => clearInterval(glitchInterval), 180 * fragments.length + 500));

    // Screen "stabilizes"
    timers.push(setTimeout(() => {
      setStable(true);
      setPhase(2);
    }, 180 * fragments.length + 1500));

    // Final message
    timers.push(setTimeout(() => setPhase(3), 180 * fragments.length + 3000));
    timers.push(setTimeout(() => onComplete(), 180 * fragments.length + 6500));

    return () => { timers.forEach(clearTimeout); clearInterval(glitchInterval); };
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Glitch scan line */}
      {phase === 1 && !stable && (
        <motion.div
          className="absolute left-0 right-0 h-[2px] z-20"
          style={{ background: "hsla(var(--glow-pink), 0.4)" }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Scattered fragments */}
      {phase >= 1 && fragments.map((text, i) => {
        if (!glitchFragments.includes(i)) return null;
        const pos = positions[i];
        return (
          <motion.span
            key={i}
            className="absolute font-body text-sm md:text-base pointer-events-none whitespace-nowrap"
            style={{ color: `hsla(${[320, 280, 220, 40][i % 4]}, 50%, 70%, 0.8)` }}
            initial={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              opacity: 0,
              rotate: pos.rotation,
              scale: pos.size,
            }}
            animate={stable ? {
              left: "50%",
              top: "50%",
              opacity: 0,
              rotate: 0,
              scale: 0,
            } : {
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              opacity: [0, 1, 0.7, 1],
              rotate: pos.rotation,
              scale: pos.size,
            }}
            transition={stable ? {
              duration: 0.8,
              delay: i * 0.03,
            } : {
              opacity: { duration: 0.3 },
            }}
          >
            {text}
          </motion.span>
        );
      })}

      {/* Stabilized reveal */}
      {phase >= 2 && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="text-center space-y-4 z-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-display text-xl md:text-3xl text-foreground/80"
            >
              My mind is a mess sometimes…
            </motion.p>

            {phase >= 3 && (
              <>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 1 }}
                  className="font-display text-2xl md:text-4xl text-glow-pink font-semibold"
                >
                  But one thought is always clear.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 1 }}
                  className="font-display text-3xl md:text-5xl text-glow-gold"
                >
                  Erivan 💫
                </motion.p>
              </>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};
