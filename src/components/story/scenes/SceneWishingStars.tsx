import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const wishes = [
  { text: "May your year be full of adventures 🌍", hue: 280 },
  { text: "More laughter than you can handle 😂", hue: 40 },
  { text: "People who truly see you 💜", hue: 320 },
  { text: "Unexpected beautiful moments ✨", hue: 220 },
  { text: "And someone always reminding you how special you are 💖", hue: 350 },
];

export const SceneWishingStars = ({ onComplete }: Props) => {
  const [visibleWishes, setVisibleWishes] = useState<number[]>([]);
  const [showTitle, setShowTitle] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setShowTitle(true), 500),
      ...wishes.map((_, i) =>
        setTimeout(() => setVisibleWishes(p => [...p, i]), 2000 + i * 2000)
      ),
      setTimeout(() => onComplete(), 2000 + wishes.length * 2000 + 3000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full px-8 overflow-hidden">
      {/* Shooting stars bg */}
      {Array.from({ length: 6 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute h-px rounded-full"
          style={{
            width: 60 + Math.random() * 80,
            background: `linear-gradient(90deg, transparent, hsla(40, 90%, 80%, 0.6), transparent)`,
            top: `${10 + Math.random() * 60}%`,
            left: "-100px",
          }}
          animate={{ x: ["0vw", "120vw"], opacity: [0, 1, 0] }}
          transition={{
            duration: 1.5 + Math.random(),
            delay: i * 1.8 + Math.random() * 2,
            repeat: Infinity,
            repeatDelay: 5 + Math.random() * 8,
            ease: "easeIn",
          }}
        />
      ))}

      <AnimatePresence>
        {showTitle && (
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-2xl md:text-4xl text-glow-gold italic mb-12 text-center"
            style={{ textShadow: "0 0 25px hsla(40, 90%, 70%, 0.4)" }}
          >
            My wishes for you…
          </motion.h2>
        )}
      </AnimatePresence>

      <div className="space-y-5 relative z-10 max-w-lg">
        {wishes.map((wish, i) => (
          <AnimatePresence key={i}>
            {visibleWishes.includes(i) && (
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="flex items-center gap-3"
              >
                <motion.span
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                  className="text-lg"
                  style={{ filter: `drop-shadow(0 0 6px hsla(${wish.hue}, 70%, 65%, 0.6))` }}
                >
                  ⭐
                </motion.span>
                <p
                  className="font-display text-lg md:text-xl text-foreground/85 italic"
                  style={{ textShadow: `0 0 15px hsla(${wish.hue}, 60%, 60%, 0.2)` }}
                >
                  {wish.text}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
    </div>
  );
};
