import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const SceneGlitchEmotion = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1000);
    const t2 = setTimeout(() => setPhase(2), 4500);   // "I don't say this enough…"
    const t3 = setTimeout(() => setPhase(3), 9000);   // "But you matter..."
    const t4 = setTimeout(() => setPhase(4), 14000);  // glitch starts
    const t5 = setTimeout(() => setGlitching(true), 14000);
    const t6 = setTimeout(() => setGlitching(false), 15200);
    const t7 = setTimeout(() => setPhase(5), 15200);  // reveal
    const t8 = setTimeout(() => onComplete(), 21000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); clearTimeout(t6); clearTimeout(t7); clearTimeout(t8); };
  }, [onComplete]);

  return (
    <div
      className="flex flex-col items-center justify-center h-full w-full px-8"
      style={{ animation: phase >= 1 ? "heartbeat 1.5s ease-in-out infinite" : undefined }}
    >
      {/* Subtle heartbeat overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, hsla(350, 60%, 40%, 0.08), transparent 70%)",
          animation: "heartbeat 1.5s ease-in-out infinite",
        }}
      />

      <div className="relative z-10 text-center space-y-8 max-w-xl">
        <AnimatePresence>
          {phase >= 1 && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2.5 }}
              className="font-display text-xl md:text-3xl text-foreground/85 italic"
            >
              I don't say this enough…
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase >= 2 && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2.5 }}
              className="font-display text-xl md:text-3xl text-foreground/85 italic"
            >
              But you matter to me more than you think.
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase >= 3 && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2.5 }}
              className="font-display text-xl md:text-3xl text-foreground/85 italic"
            >
              You're not just my friend…
            </motion.p>
          )}
        </AnimatePresence>

        {/* Glitch line */}
        <AnimatePresence mode="wait">
          {phase >= 4 && phase < 5 && glitching && (
            <motion.div
              key="glitch"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative"
            >
              <p
                className="font-display text-2xl md:text-4xl text-foreground/60 italic"
                style={{
                  animation: "shake 0.15s linear infinite",
                  textShadow: "2px 0 hsla(0, 80%, 60%, 0.6), -2px 0 hsla(200, 80%, 60%, 0.6)",
                }}
              >
                You're just my fri—
              </p>
              {/* Glitch artifacts */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "repeating-linear-gradient(0deg, transparent, transparent 2px, hsla(320, 80%, 75%, 0.03) 2px, hsla(320, 80%, 75%, 0.03) 4px)",
                  animation: "shake 0.1s linear infinite",
                }}
              />
            </motion.div>
          )}

          {phase >= 5 && (
            <motion.p
              key="reveal"
              initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="font-display text-3xl md:text-5xl font-semibold text-glow-pink italic"
              style={{ textShadow: "0 0 40px hsla(320, 80%, 75%, 0.5)" }}
            >
              You're my favorite part of this story.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
