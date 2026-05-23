import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface HiddenItem {
  emoji: string;
  message: string;
  x: string;
  y: string;
  delay: number;
}

const items: HiddenItem[] = [
  { emoji: "✨", message: "You're rare.", x: "15%", y: "30%", delay: 3 },
  { emoji: "💖", message: "Don't ever change.", x: "50%", y: "85%", delay: 5 },
  { emoji: "🌟", message: "I'm really glad I met you.", x: "80%", y: "40%", delay: 4 },
];

export const HiddenSurprises = () => {
  const [revealed, setRevealed] = useState<number | null>(null);

  return (
    <div className="absolute inset-0 pointer-events-none z-30">
      {items.map((item, i) => (
        <motion.button
          key={i}
          initial={{ opacity: 0 }}
          animate={{
            opacity: revealed === i ? 0 : 0.7,
            y: [0, -6, 0],
          }}
          transition={{
            opacity: { delay: item.delay, duration: 1 },
            y: { repeat: Infinity, duration: 2.5 + i * 0.5, ease: "easeInOut" },
          }}
          onClick={(e) => { e.stopPropagation(); setRevealed(i); }}
          className="pointer-events-auto absolute cursor-pointer text-2xl"
          style={{
            left: item.x,
            top: item.y,
            filter: `drop-shadow(0 0 10px hsla(${[40, 350, 45][i]}, 70%, 60%, 0.6))`,
          }}
          whileHover={{ scale: 1.4 }}
          whileTap={{ scale: 0.9 }}
        >
          {item.emoji}
        </motion.button>
      ))}

      {/* Revealed message overlay */}
      <AnimatePresence>
        {revealed !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-auto absolute inset-0 flex items-center justify-center bg-background/85 backdrop-blur-md"
            onClick={(e) => { e.stopPropagation(); setRevealed(null); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-center px-8"
            >
              <span className="text-5xl block mb-6">{items[revealed].emoji}</span>
              <p
                className="font-display text-2xl md:text-4xl italic text-glow-warm"
                style={{ textShadow: "0 0 25px hsla(350, 60%, 72%, 0.4)" }}
              >
                {items[revealed].message}
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.5 }}
                className="mt-6 text-sm font-body text-muted-foreground"
              >
                tap to close
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
