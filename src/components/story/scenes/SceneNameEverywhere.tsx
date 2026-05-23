import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneNameEverywhere = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  const nameInstances = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: 5 + Math.random() * 90,
    y: 5 + Math.random() * 90,
    size: 16 + Math.random() * 34,
    opacity: 0.4 + Math.random() * 0.5,
    delay: i * 0.15,
    duration: 0.6,
  }));

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 5000);
    const t3 = setTimeout(() => onComplete(), 9000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Scattered names */}
      {phase >= 1 && nameInstances.map(n => (
        <motion.span
          key={n.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 2 ? 0 : n.opacity }}
          transition={{ duration: n.duration, delay: n.delay }}
          className="absolute font-display text-glow-pink select-none pointer-events-none"
          style={{
            left: `${n.x}%`,
            top: `${n.y}%`,
            fontSize: n.size,
            textShadow: `0 0 ${n.size / 2}px hsla(320, 80%, 75%, 0.3)`,
          }}
        >
          Erivan
        </motion.span>
      ))}

      {/* Center merge text */}
      <AnimatePresence>
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="relative z-10 font-display text-3xl md:text-5xl text-foreground/90 italic text-center px-8"
            style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.3)" }}
          >
            There's just something about you.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
