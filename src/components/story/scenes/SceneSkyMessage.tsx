import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Props { onComplete: () => void; }

// Skywriting — each word written by a plane trail
const WORDS = ["you", "are", "loved"];

export const SceneSkyMessage = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [wordIdx, setWordIdx] = useState(-1);
  const [showFinal, setShowFinal] = useState(false);

  const clouds = useMemo(() => Array.from({ length: 7 }, (_, i) => ({
    id: i,
    x: Math.random() * 90,
    y: 15 + Math.random() * 50,
    scale: 0.6 + Math.random() * 0.8,
    duration: 30 + Math.random() * 20,
    opacity: 0.06 + Math.random() * 0.1,
  })), []);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 400),
      ...WORDS.map((_, i) =>
        setTimeout(() => setWordIdx(i), 1500 + i * 4000)
      ),
      setTimeout(() => setShowFinal(true), 1500 + WORDS.length * 4000 + 1000),
      setTimeout(() => setPhase(2), 1500 + WORDS.length * 4000 + 4000),
      setTimeout(() => onComplete(), 1500 + WORDS.length * 4000 + 8500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden">
      {/* Sky gradient */}
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, hsla(210,60%,18%,1) 0%, hsla(220,50%,25%,1) 60%, hsla(230,40%,30%,1) 100%)" }}
      />

      {/* Stars */}
      {Array.from({ length: 20 }, (_, i) => (
        <motion.div key={`star-${i}`}
          className="absolute rounded-full bg-white"
          style={{
            width: 1 + Math.random() * 2, height: 1 + Math.random() * 2,
            left: `${Math.random() * 100}%`, top: `${Math.random() * 40}%`,
          }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 2 + Math.random() * 3, delay: Math.random() * 3, repeat: Infinity }}
        />
      ))}

      {/* Clouds */}
      {clouds.map(c => (
        <motion.div key={c.id}
          className="absolute rounded-full"
          style={{
            left: `${c.x}%`, top: `${c.y}%`,
            width: 80 + c.scale * 60, height: 30 + c.scale * 20,
            background: "hsla(220,40%,80%,1)",
            filter: "blur(12px)",
            opacity: c.opacity,
          }}
          animate={{ x: ["0%", "8%", "0%"] }}
          transition={{ duration: c.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Plane + skywriting */}
      <div className="relative z-10 flex flex-col items-center gap-2 w-full px-8">
        <AnimatePresence>
          {phase >= 1 && !showFinal && (
            <motion.div
              key="sky"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full space-y-4"
            >
              {/* Plane */}
              {wordIdx >= 0 && wordIdx < WORDS.length && (
                <motion.div
                  key={`plane-${wordIdx}`}
                  className="flex items-center gap-2"
                  initial={{ x: "-10vw" }}
                  animate={{ x: "110vw" }}
                  transition={{ duration: 3.5, ease: "linear" }}
                >
                  <span className="text-2xl">✈️</span>
                  <motion.div
                    className="h-[3px] rounded-full"
                    style={{ background: "linear-gradient(90deg, transparent, hsla(0,0%,90%,0.6), transparent)", width: 60 }}
                  />
                </motion.div>
              )}

              {/* Written words */}
              <div className="flex gap-6 justify-center flex-wrap min-h-[60px] items-center">
                {WORDS.slice(0, wordIdx + 1).map((word, i) => (
                  <motion.div key={i} className="relative">
                    <motion.p
                      initial={{ opacity: 0, filter: "blur(4px)" }}
                      animate={{ opacity: [0, 0.9, 0.8], filter: "blur(0px)" }}
                      transition={{ duration: 1 }}
                      className="font-display italic"
                      style={{
                        fontSize: "clamp(2.5rem, 8vw, 4rem)",
                        color: "hsla(0,0%,95%,0.9)",
                        textShadow: "0 0 20px hsla(0,0%,100%,0.3)",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {word}
                    </motion.p>
                    {/* Dissipating trail effect */}
                    <motion.div
                      className="absolute inset-0"
                      animate={{ opacity: [0, 0.15, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      style={{ background: "hsla(0,0%,100%,0.05)", filter: "blur(6px)" }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showFinal && phase < 2 && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.65, y: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-sm md:text-base text-foreground/55 italic text-center"
            >
              written in the sky, just so you can't miss it. ✈️
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8 absolute z-20">
            <p className="font-display text-2xl md:text-4xl text-foreground/90 italic"
              style={{ textShadow: "0 0 20px hsla(0,0%,100%,0.2)" }}>
              No clouds could cover that truth.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }} className="font-display text-lg text-foreground/55 italic">
              You are loved, Erivan. Always. 🌤️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
