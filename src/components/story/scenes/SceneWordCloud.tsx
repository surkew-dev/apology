import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

const WORDS = [
  { text: "warm", size: 2.2, hue: 350 },
  { text: "real", size: 2.8, hue: 320 },
  { text: "funny", size: 1.8, hue: 40 },
  { text: "rare", size: 3.2, hue: 280 },
  { text: "kind", size: 2.4, hue: 220 },
  { text: "bright", size: 2.0, hue: 40 },
  { text: "genuine", size: 1.9, hue: 350 },
  { text: "magnetic", size: 2.6, hue: 320 },
  { text: "surprising", size: 1.7, hue: 280 },
  { text: "safe", size: 2.2, hue: 220 },
  { text: "you", size: 5.0, hue: 320 },
  { text: "irreplaceable", size: 2.1, hue: 40 },
  { text: "effortless", size: 1.8, hue: 350 },
  { text: "golden", size: 2.3, hue: 40 },
  { text: "unforgettable", size: 2.0, hue: 280 },
];

// Simple non-overlapping placement using a grid approach
function placeWords(words: typeof WORDS) {
  const placed: { x: number; y: number; w: number }[] = [];
  return words.map((word) => {
    const remSize = word.size;
    // approx char width in rem is ~0.65 of font size
    const approxWidthRem = word.text.length * remSize * 0.62;
    const heightRem = remSize * 1.3;
    let attempts = 0;
    let x = 50, y = 50;
    while (attempts < 80) {
      const cx = 8 + Math.random() * 84;
      const cy = 8 + Math.random() * 84;
      const overlap = placed.some(p => {
        const dx = Math.abs(cx - p.x);
        const dy = Math.abs(cy - p.y);
        return dx < (approxWidthRem * 0.6 + p.w * 0.6) && dy < heightRem * 0.9;
      });
      if (!overlap) { x = cx; y = cy; break; }
      attempts++;
    }
    placed.push({ x, y, w: approxWidthRem });
    return { ...word, x, y };
  });
}

export const SceneWordCloud = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState<number[]>([]);

  const placedWords = useMemo(() => placeWords(WORDS), []);

  useEffect(() => {
    const baseDelay = 400;
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 300),
      ...WORDS.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), baseDelay + i * 300)
      ),
      setTimeout(() => setPhase(2), baseDelay + WORDS.length * 300 + 800),
      setTimeout(() => onComplete(), baseDelay + WORDS.length * 300 + 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      {/* Word cloud */}
      {placedWords.map((w, i) => (
        <AnimatePresence key={i}>
          {visible.includes(i) && (
            <motion.span
              initial={{ opacity: 0, scale: 0, filter: "blur(8px)" }}
              animate={{
                opacity: phase >= 2 && w.text !== "you" ? 0.15 : w.text === "you" ? 1 : 0.75,
                scale: phase >= 2 && w.text !== "you" ? 0.85 : 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: phase >= 2 ? 1.5 : 0.6,
                ease: "easeOut",
                delay: phase >= 2 ? 0 : 0,
              }}
              className="absolute font-display italic select-none pointer-events-none"
              style={{
                left: `${w.x}%`,
                top: `${w.y}%`,
                transform: "translate(-50%, -50%)",
                fontSize: `${w.size}rem`,
                color: `hsla(${w.hue}, 70%, 72%, 1)`,
                textShadow: w.text === "you"
                  ? `0 0 40px hsla(${w.hue}, 80%, 75%, 0.8), 0 0 80px hsla(${w.hue}, 80%, 75%, 0.4)`
                  : `0 0 12px hsla(${w.hue}, 70%, 70%, 0.3)`,
              }}
            >
              {w.text}
            </motion.span>
          )}
        </AnimatePresence>
      ))}

      {/* Final message overlay */}
      <AnimatePresence>
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="relative z-10 font-display text-2xl md:text-4xl text-foreground/90 italic text-center px-8"
            style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.4)" }}
          >
            If I had one word for you…<br />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="text-glow-pink text-3xl md:text-5xl font-semibold"
              style={{ textShadow: "0 0 50px hsla(320, 80%, 75%, 0.7)" }}
            >
              you.
            </motion.span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
