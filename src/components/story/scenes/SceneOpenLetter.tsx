import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

// Each line types in one word at a time with a delay
const PARAGRAPHS = [
  "I don't say the important things enough.",
  "I get distracted. I assume you know. I forget that people need to hear it.",
  "So let me just say it clearly, right here, with no jokes to hide behind:",
  "You matter. Deeply. To more people than you realise , and especially to me.",
  "I am genuinely, honestly, completely grateful you exist.",
];

export const SceneOpenLetter = ({ onComplete }: Props) => {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [typedChars, setTypedChars] = useState<Record<number, number>>({});
  const [showSignature, setShowSignature] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 400),
    ];

    let offset = 1200;
    PARAGRAPHS.forEach((para, li) => {
      // Show line
      timers.push(setTimeout(() => {
        setVisibleLines(p => [...p, li]);
        // Type it
        para.split("").forEach((_, ci) => {
          timers.push(setTimeout(() => {
            setTypedChars(prev => ({ ...prev, [li]: ci + 1 }));
          }, ci * 22));
        });
      }, offset));
      offset += para.length * 22 + 900;
    });

    timers.push(setTimeout(() => setShowSignature(true), offset));
    timers.push(setTimeout(() => setPhase(2), offset + 2000));
    timers.push(setTimeout(() => onComplete(), offset + 6500));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-6 overflow-hidden">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-md space-y-4"
          >
            <p className="font-display text-base text-glow-gold italic mb-2"
              style={{ textShadow: "0 0 15px hsla(40,90%,70%,0.3)" }}>
              An open letter.
            </p>

            {PARAGRAPHS.map((para, li) => (
              <AnimatePresence key={li}>
                {visibleLines.includes(li) && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`font-display leading-relaxed ${
                      li === 0 ? "text-lg md:text-xl text-foreground/60 italic" :
                      li === PARAGRAPHS.length - 1 ? "text-lg md:text-2xl text-glow-warm italic" :
                      "text-base md:text-lg text-foreground/75 italic"
                    }`}
                    style={li === PARAGRAPHS.length - 1
                      ? { textShadow: "0 0 20px hsla(350,60%,72%,0.35)" } : {}}
                  >
                    {para.slice(0, typedChars[li] ?? 0)}
                    {(typedChars[li] ?? 0) < para.length && (
                      <span className="inline-block w-[2px] h-[1em] bg-foreground/50 ml-px animate-pulse align-middle" />
                    )}
                  </motion.p>
                )}
              </AnimatePresence>
            ))}

            <AnimatePresence>
              {showSignature && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 1 }}
                  className="text-right pt-2"
                >
                  <p className="font-display text-base text-glow-pink italic"
                    style={{ textShadow: "0 0 15px hsla(320,80%,75%,0.3)" }}>
                    — yours. 💛
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8"
          >
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
              No more hiding behind jokes.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              Just: I'm glad you're here. ✉️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
