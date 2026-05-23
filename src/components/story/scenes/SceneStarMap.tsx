import { motion } from "framer-motion";
import { useEffect, useState, useMemo, useRef } from "react";

interface Props { onComplete: () => void; }

// Hand-crafted star positions that form a loose heart shape when connected
const HEART_STARS = [
  { x: 50, y: 22 },  // top center
  { x: 65, y: 18 },  // top right curve
  { x: 76, y: 25 },  // right upper
  { x: 80, y: 38 },  // right side
  { x: 74, y: 52 },  // right lower
  { x: 62, y: 64 },  // lower right
  { x: 50, y: 75 },  // bottom tip
  { x: 38, y: 64 },  // lower left
  { x: 26, y: 52 },  // left lower
  { x: 20, y: 38 },  // left side
  { x: 24, y: 25 },  // left upper
  { x: 35, y: 18 },  // top left curve
];

// Background field stars
const BG_STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 0.5 + Math.random() * 1.5,
  delay: Math.random() * 3,
}));

export const SceneStarMap = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visibleStars, setVisibleStars] = useState<number[]>([]);
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [labelVisible, setLabelVisible] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Use a stable seeded-like value so BG_STARS doesn't re-randomize
  const bgStars = useMemo(() => BG_STARS, []);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      // Phase 1: bg field appears
      setTimeout(() => setPhase(1), 600),
      // Stars appear one by one around the heart
      ...HEART_STARS.map((_, i) =>
        setTimeout(() => setVisibleStars(p => [...p, i]), 1800 + i * 250)
      ),
      // Lines connect them
      ...HEART_STARS.map((_, i) =>
        setTimeout(() => setVisibleLines(p => [...p, i]), 1800 + HEART_STARS.length * 250 + i * 200)
      ),
      // Label appears
      setTimeout(() => setLabelVisible(true), 1800 + HEART_STARS.length * 450 + 800),
      // Phase 2: message
      setTimeout(() => setPhase(2), 1800 + HEART_STARS.length * 450 + 2500),
      setTimeout(() => onComplete(), 1800 + HEART_STARS.length * 450 + 7500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Deep space background */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 40% 40%, hsla(240, 40%, 10%, 1), hsla(260, 50%, 5%, 1) 70%)",
        }}
      />

      {/* Background star field */}
      {phase >= 1 && bgStars.map(s => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white pointer-events-none"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4 + Math.random() * 0.4, 0.2 + Math.random() * 0.3] }}
          transition={{ duration: 2, delay: s.delay, repeat: Infinity, repeatType: "reverse" }}
        />
      ))}

      {/* SVG layer for constellation lines */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
      >
        {HEART_STARS.map((star, i) => {
          const next = HEART_STARS[(i + 1) % HEART_STARS.length];
          return (
            visibleLines.includes(i) && (
              <motion.line
                key={`line-${i}`}
                x1={star.x}
                y1={star.y}
                x2={next.x}
                y2={next.y}
                stroke="hsla(320, 70%, 70%, 0.35)"
                strokeWidth="0.4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            )
          );
        })}
      </svg>

      {/* Heart constellation stars */}
      {HEART_STARS.map((star, i) => (
        visibleStars.includes(i) && (
          <motion.div
            key={`star-${i}`}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              transform: "translate(-50%, -50%)",
              width: 8,
              height: 8,
              background: "hsla(320, 80%, 80%, 1)",
              boxShadow: "0 0 10px 4px hsla(320, 80%, 75%, 0.6), 0 0 20px 8px hsla(320, 80%, 75%, 0.2)",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
          />
        )
      ))}

      {/* Constellation label */}
      {labelVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute pointer-events-none"
          style={{ left: "50%", top: "12%", transform: "translateX(-50%)" }}
        >
          <p
            className="font-body text-xs tracking-[0.25em] uppercase"
            style={{ color: "hsla(320, 70%, 70%, 0.6)" }}
          >
            ✦ Erivan Constellation ✦
          </p>
        </motion.div>
      )}

      {/* Message */}
      {phase >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
          className="absolute bottom-[10%] left-0 right-0 text-center px-8 z-10"
        >
          <p
            className="font-display text-xl md:text-3xl text-glow-pink italic"
            style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.5)" }}
          >
            I mapped the stars for you.
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 1.5, duration: 1.5 }}
            className="font-display text-base md:text-xl text-foreground/55 italic mt-2"
          >
            Turns out, they spell your name. ✨
          </motion.p>
        </motion.div>
      )}
    </div>
  );
};
