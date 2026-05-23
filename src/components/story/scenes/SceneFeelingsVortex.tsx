import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props {
  onComplete: () => void;
}

const feelings = [
  "your laugh", "your voice", "your smile", "the way you talk",
  "your eyes", "your energy", "your kindness", "your chaos",
  "your warmth", "your silence", "your madness", "your heart",
  "late night talks", "your sorani", "silly jokes", "small moments",
];

const emojis = ["✨", "💫", "🌙", "💖", "🦋", "🔥", "💜", "🌸"];

export const SceneFeelingsVortex = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [orbitWords, setOrbitWords] = useState<number[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; emoji: string }[]>([]);

  const wordPositions = useMemo(() =>
    feelings.map((_, i) => {
      const angle = (i / feelings.length) * Math.PI * 2;
      const radius = 28 + Math.random() * 12;
      return {
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        rotation: -20 + Math.random() * 40,
        scale: 0.8 + Math.random() * 0.4,
      };
    }), []);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Phase 1: title
    timers.push(setTimeout(() => setPhase(1), 300));

    // Phase 2: words spiral in one by one
    timers.push(setTimeout(() => setPhase(2), 2000));
    feelings.forEach((_, i) => {
      timers.push(setTimeout(() => setOrbitWords(p => [...p, i]), 2200 + i * 200));
    });

    // Sparkle particles throughout
    let sid = 0;
    const sparkleInterval = setInterval(() => {
      setSparkles(prev => [...prev.slice(-15), {
        id: sid++,
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 80,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      }]);
    }, 400);

    // Phase 3: collapse to center
    timers.push(setTimeout(() => {
      setCollapsed(true);
      setPhase(3);
    }, 6000));

    // Phase 4: final text
    timers.push(setTimeout(() => setPhase(4), 7500));

    // Done
    timers.push(setTimeout(() => {
      clearInterval(sparkleInterval);
      onComplete();
    }, 11000));

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(sparkleInterval);
    };
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Ambient sparkles */}
      {sparkles.map(s => (
        <motion.span
          key={s.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.8, 0], scale: [0, 1.2, 0] }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute text-lg pointer-events-none"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
        >
          {s.emoji}
        </motion.span>
      ))}

      {/* Pulsing center glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 200,
          height: 200,
          background: "radial-gradient(circle, hsla(var(--glow-pink), 0.15) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Phase 1: Opening text */}
      <AnimatePresence mode="wait">
        {phase === 1 && (
          <motion.p
            key="opening"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1 }}
            className="font-display text-2xl md:text-4xl text-foreground/90 text-center z-10"
          >
            Everything I feel about you… ✨
          </motion.p>
        )}
      </AnimatePresence>

      {/* Phase 2-3: Orbiting/collapsing words */}
      {phase >= 2 && (
        <div className="absolute inset-0">
          {feelings.map((word, i) => {
            if (!orbitWords.includes(i)) return null;
            const pos = wordPositions[i];
            return (
              <motion.div
                key={`word-${i}`}
                initial={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  opacity: 0,
                  scale: 0,
                  rotate: pos.rotation,
                }}
                animate={collapsed ? {
                  left: "50%",
                  top: "50%",
                  opacity: 0,
                  scale: 0,
                  rotate: 0,
                } : {
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  opacity: 1,
                  scale: pos.scale,
                  rotate: [pos.rotation, pos.rotation + 5, pos.rotation - 5, pos.rotation],
                }}
                transition={collapsed ? {
                  duration: 1,
                  delay: i * 0.05,
                  ease: "easeIn",
                } : {
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 },
                  rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 font-body text-sm md:text-base px-3 py-1.5 rounded-full whitespace-nowrap"
                style={{
                  background: `hsla(${[320, 280, 220, 40, 350, 260, 300, 200][i % 8]}, 50%, 50%, 0.15)`,
                  border: `1px solid hsla(${[320, 280, 220, 40, 350, 260, 300, 200][i % 8]}, 50%, 60%, 0.3)`,
                  color: `hsla(${[320, 280, 220, 40, 350, 260, 300, 200][i % 8]}, 60%, 75%, 1)`,
                }}
              >
                {word}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Phase 3: Collapse burst */}
      {phase === 3 && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 2, 1.5], opacity: [0, 1, 0.6] }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute rounded-full"
          style={{
            width: 120,
            height: 120,
            background: "radial-gradient(circle, hsla(var(--glow-pink), 0.4) 0%, hsla(var(--glow-purple), 0.2) 50%, transparent 70%)",
          }}
        />
      )}

      {/* Phase 4: Final reveal */}
      {phase >= 4 && (
        <div className="relative z-10 text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.3, 1] }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl"
          >
            💗
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-display text-xl md:text-3xl text-foreground/90"
          >
            …all come down to one thing.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="font-display text-2xl md:text-4xl text-glow-pink font-semibold"
          >
            You, Erivan. 💫
          </motion.p>
        </div>
      )}
    </div>
  );
};
