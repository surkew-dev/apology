import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

// Each line has a blank. The "real answer" fills it after a pause.
const lines = [
  { before: "The thing I think about most is", blank: "___________", answer: "how you're doing.", hue: 320 },
  { before: "Talking to you always makes me feel", blank: "___________", answer: "like myself.", hue: 280 },
  { before: "If I could give you anything it would be", blank: "___________", answer: "the world, honestly.", hue: 40 },
  { before: "You are, without question,", blank: "___________", answer: "one of a kind.", hue: 350 },
];

export const SceneFillTheBlank = ({ onComplete }: Props) => {
  const [stage, setStage] = useState<{ line: number; filled: boolean }>({ line: -1, filled: false });

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 800;
    lines.forEach((_, i) => {
      timers.push(setTimeout(() => setStage({ line: i, filled: false }), t));
      t += 1800;
      timers.push(setTimeout(() => setStage({ line: i, filled: true }), t));
      t += 2200;
    });
    timers.push(setTimeout(() => onComplete(), t + 1000));
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ duration: 1 }}
        className="font-display text-base md:text-xl text-foreground/40 italic mb-12 text-center"
      >
        Let me fill in the blanks.
      </motion.p>

      <div className="space-y-8 w-full max-w-lg">
        {lines.map((line, i) => {
          const isActive = stage.line === i;
          const isFilled = stage.line > i || (stage.line === i && stage.filled);
          const isVisible = stage.line >= i;

          return (
            <AnimatePresence key={i}>
              {isVisible && (
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                  className="font-display text-lg md:text-2xl text-foreground/80 italic leading-relaxed"
                >
                  {line.before}{" "}
                  <span className="relative inline-block">
                    <AnimatePresence mode="wait">
                      {!isFilled ? (
                        <motion.span
                          key="blank"
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-foreground/20"
                        >
                          {line.blank}
                        </motion.span>
                      ) : (
                        <motion.span
                          key="answer"
                          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          transition={{ duration: 0.8 }}
                          style={{
                            color: `hsla(${line.hue}, 75%, 72%, 1)`,
                            textShadow: `0 0 20px hsla(${line.hue}, 75%, 72%, 0.35)`,
                          }}
                        >
                          {line.answer}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {/* Underline */}
                    <motion.span
                      className="absolute bottom-0 left-0 h-px w-full"
                      style={{ background: `hsla(${line.hue}, 60%, 60%, 0.4)` }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isVisible ? 1 : 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    />
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          );
        })}
      </div>
    </div>
  );
};
