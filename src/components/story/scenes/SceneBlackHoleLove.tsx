import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

const RING_COUNT = 6;
const PARTICLES_PER_RING = 12;

export const SceneBlackHoleLove = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [absorbed, setAbsorbed] = useState(false);

  const rings = useMemo(() =>
    Array.from({ length: RING_COUNT }, (_, r) => ({
      radius: 60 + r * 45,
      speed: 8 + r * 3,
      particles: Array.from({ length: PARTICLES_PER_RING }, (_, p) => ({
        angle: (p / PARTICLES_PER_RING) * 360,
        size: 2 + Math.random() * 3,
        hue: [320, 280, 220, 40, 350, 260][r],
        opacity: 0.3 + Math.random() * 0.5,
      })),
    })), []);

  const floatingWords = useMemo(() => {
    const words = ["time", "distance", "doubt", "fear", "logic", "reason", "silence", "chaos"];
    return words.map((w, i) => ({
      word: w,
      angle: (i / words.length) * 360,
      radius: 180 + Math.random() * 60,
      speed: 12 + Math.random() * 6,
      hue: [320, 280, 220, 40, 350, 260, 300, 200][i],
    }));
  }, []);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => setPhase(1), 500));   // Show rings
    timers.push(setTimeout(() => setPhase(2), 3000));  // Show words
    timers.push(setTimeout(() => {                      // Absorb everything
      setAbsorbed(true);
      setPhase(3);
    }, 6500));
    timers.push(setTimeout(() => setPhase(4), 8500));  // Explosion + text
    timers.push(setTimeout(() => setPhase(5), 10500)); // Final
    timers.push(setTimeout(() => onComplete(), 13500));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Core singularity */}
      <motion.div
        className="absolute rounded-full z-10"
        animate={phase >= 4 ? {
          width: [20, 600],
          height: [20, 600],
          opacity: [1, 0],
        } : {
          width: [16, 22, 16],
          height: [16, 22, 16],
        }}
        transition={phase >= 4 ? { duration: 1.5, ease: "easeOut" } : {
          duration: 1.5, repeat: Infinity, ease: "easeInOut",
        }}
        style={{
          background: "radial-gradient(circle, hsla(var(--glow-pink), 0.9) 0%, hsla(var(--glow-purple), 0.5) 50%, transparent 70%)",
          boxShadow: "0 0 60px hsla(var(--glow-pink), 0.5), 0 0 120px hsla(var(--glow-purple), 0.3)",
        }}
      />

      {/* Accretion disk glow */}
      {phase >= 1 && phase < 4 && (
        <motion.div
          className="absolute rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3, rotate: 360 }}
          transition={{ opacity: { duration: 1 }, rotate: { duration: 20, repeat: Infinity, ease: "linear" } }}
          style={{
            width: 300, height: 300,
            background: "conic-gradient(from 0deg, hsla(var(--glow-pink), 0.15), hsla(var(--glow-purple), 0.1), hsla(var(--glow-blue), 0.1), hsla(var(--glow-gold), 0.05), hsla(var(--glow-pink), 0.15))",
            filter: "blur(20px)",
          }}
        />
      )}

      {/* Orbiting particle rings */}
      {phase >= 1 && rings.map((ring, r) => (
        <motion.div
          key={r}
          className="absolute"
          style={{ width: ring.radius * 2, height: ring.radius * 2 }}
          animate={absorbed ? { scale: 0, opacity: 0 } : { rotate: 360 }}
          transition={absorbed ? {
            duration: 1, delay: r * 0.1, ease: "easeIn",
          } : {
            rotate: { duration: ring.speed, repeat: Infinity, ease: "linear" },
          }}
        >
          {ring.particles.map((p, pi) => {
            const rad = (p.angle * Math.PI) / 180;
            const x = Math.cos(rad) * ring.radius + ring.radius;
            const y = Math.sin(rad) * ring.radius + ring.radius;
            return (
              <motion.div
                key={pi}
                className="absolute rounded-full"
                style={{
                  left: x, top: y,
                  width: p.size, height: p.size,
                  background: `hsla(${p.hue}, 60%, 70%, ${p.opacity})`,
                  boxShadow: `0 0 ${p.size * 2}px hsla(${p.hue}, 60%, 70%, 0.4)`,
                }}
                animate={{ opacity: [p.opacity, p.opacity * 0.3, p.opacity] }}
                transition={{ duration: 1 + Math.random() * 2, repeat: Infinity }}
              />
            );
          })}
        </motion.div>
      ))}

      {/* Words being pulled in */}
      {phase >= 2 && floatingWords.map((fw, i) => {
        const rad = (fw.angle * Math.PI) / 180;
        return (
          <motion.span
            key={`fw-${i}`}
            className="absolute font-body text-xs md:text-sm pointer-events-none z-10"
            style={{ color: `hsla(${fw.hue}, 40%, 60%, 0.7)` }}
            initial={{
              x: Math.cos(rad) * fw.radius,
              y: Math.sin(rad) * fw.radius,
              opacity: 0,
            }}
            animate={absorbed ? {
              x: 0, y: 0, opacity: 0, scale: 0,
            } : {
              x: Math.cos(rad) * fw.radius,
              y: Math.sin(rad) * fw.radius,
              opacity: [0, 0.8],
            }}
            transition={absorbed ? {
              duration: 0.8, delay: i * 0.06, ease: "easeIn",
            } : {
              opacity: { duration: 0.5 },
            }}
          >
            {fw.word}
          </motion.span>
        );
      })}

      {/* Post-explosion: text reveal */}
      {phase >= 4 && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <div className="text-center space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="font-display text-xl md:text-3xl text-foreground/80"
            >
              Nothing can escape how I feel…
            </motion.p>

            {phase >= 5 && (
              <>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.4, 1] }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-5xl md:text-7xl"
                >
                  🕳️💗
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="font-display text-2xl md:text-4xl text-glow-pink font-semibold"
                >
                  Not even gravity. ✨
                </motion.p>
              </>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};
