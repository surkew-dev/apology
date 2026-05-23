import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const STARS = [
  { x: 20, y: 30 }, { x: 35, y: 15 }, { x: 50, y: 25 },
  { x: 65, y: 12 }, { x: 75, y: 35 }, { x: 60, y: 50 },
  { x: 40, y: 55 }, { x: 25, y: 48 },
];

const LINES = STARS.map((s, i) => ({
  from: s,
  to: STARS[(i + 1) % STARS.length],
}));

export const SceneConstellationDraw = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 4000);
    const t3 = setTimeout(() => setPhase(3), 7000);
    const t4 = setTimeout(() => onComplete(), 10000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Stars appearing */}
      {phase >= 1 && STARS.map((star, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.3, duration: 0.5, type: "spring" }}
          className="absolute w-2 h-2 rounded-full bg-glow-gold"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            boxShadow: "0 0 12px 4px hsla(var(--glow-gold) / 0.6)",
          }}
        />
      ))}

      {/* Lines connecting stars */}
      {phase >= 1 && (
        <svg className="absolute inset-0 w-full h-full" style={{ overflow: "visible" }}>
          {LINES.map((line, i) => (
            <motion.line
              key={i}
              x1={`${line.from.x}%`}
              y1={`${line.from.y}%`}
              x2={`${line.to.x}%`}
              y2={`${line.to.y}%`}
              stroke="hsla(40, 90%, 70%, 0.3)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 2.5 + i * 0.15, duration: 0.8 }}
            />
          ))}
        </svg>
      )}

      {/* Text */}
      {phase >= 2 && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="relative z-10 font-display text-2xl md:text-4xl text-foreground/90 italic text-center px-8"
          style={{ textShadow: "0 0 20px hsla(var(--glow-gold) / 0.3)" }}
        >
          If you were a constellation…
        </motion.p>
      )}

      {phase >= 3 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute bottom-[30%] z-10 font-display text-xl md:text-3xl text-glow-pink italic text-center px-8"
          style={{ textShadow: "0 0 20px hsla(var(--glow-pink) / 0.4)" }}
        >
          You'd be the one I'd never stop looking for.
        </motion.p>
      )}
    </div>
  );
};
