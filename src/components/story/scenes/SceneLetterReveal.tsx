import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const LETTER_LINES = [
  "Dear Erivan,",
  "",
  "I don't say this enough…",
  "but you make everything better.",
  "",
  "Your laugh fixes bad days.",
  "Your presence feels like home.",
  "",
  "So here's to you , today and always.",
  "",
  "— Someone who's really glad you exist 💛",
];

export const SceneLetterReveal = ({ onComplete }: Props) => {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= LETTER_LINES.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 800);

    const endTimer = setTimeout(() => onComplete(), LETTER_LINES.length * 800 + 3000);
    return () => {
      clearInterval(interval);
      clearTimeout(endTimer);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex items-center justify-center h-full w-full px-6">
      <motion.div
        initial={{ opacity: 0, rotateX: 10 }}
        animate={{ opacity: 1, rotateX: 0 }}
        transition={{ duration: 1 }}
        className="max-w-md w-full rounded-lg p-8 md:p-10"
        style={{
          background: "linear-gradient(135deg, hsla(var(--card) / 0.8), hsla(var(--card) / 0.4))",
          border: "1px solid hsla(var(--glow-gold) / 0.15)",
          boxShadow: "0 0 40px hsla(var(--glow-gold) / 0.08)",
        }}
      >
        {LETTER_LINES.slice(0, visibleLines).map((line, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`font-display text-base md:text-lg leading-relaxed ${
              i === 0 ? "text-glow-gold font-semibold text-xl md:text-2xl mb-3" :
              line === "" ? "h-3" :
              i === LETTER_LINES.length - 1 ? "text-glow-pink mt-4 italic" :
              "text-foreground/80 italic"
            }`}
          >
            {line || "\u00A0"}
          </motion.p>
        ))}
      </motion.div>
    </div>
  );
};
