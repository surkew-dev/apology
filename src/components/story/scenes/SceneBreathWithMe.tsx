import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

type BreathPhase = "inhale" | "hold" | "exhale" | "rest";

const BREATH_CYCLES = 3;

export const SceneBreathWithMe = ({ onComplete }: Props) => {
  const [intro, setIntro] = useState(true);
  const [breathPhase, setBreathPhase] = useState<BreathPhase>("rest");
  const [cycle, setCycle] = useState(0);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 3000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (intro) return;

    let cancelled = false;
    const step = async (delay: number) => {
      return new Promise<void>(res => {
        const t = setTimeout(() => { if (!cancelled) res(); }, delay);
        return () => clearTimeout(t);
      });
    };

    const runBreath = async () => {
      for (let c = 0; c < BREATH_CYCLES; c++) {
        if (cancelled) return;
        setBreathPhase("inhale");
        setMessage("breathe in…");
        await step(4000);
        if (cancelled) return;
        setBreathPhase("hold");
        setMessage("hold…");
        await step(2000);
        if (cancelled) return;
        setBreathPhase("exhale");
        setMessage("breathe out…");
        await step(4000);
        if (cancelled) return;
        setBreathPhase("rest");
        setMessage("");
        setCycle(c + 1);
        await step(1200);
      }
      if (!cancelled) {
        setDone(true);
        setMessage("");
      }
    };

    runBreath();
    return () => { cancelled = true; };
  }, [intro]);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => onComplete(), 6000);
    return () => clearTimeout(t);
  }, [done, onComplete]);

  const circleScale =
    breathPhase === "inhale" ? 1.8 :
    breathPhase === "hold" ? 1.8 :
    breathPhase === "exhale" ? 0.7 : 1;

  const ringOpacity =
    breathPhase === "inhale" || breathPhase === "hold" ? 0.6 : 0.2;

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 overflow-hidden">
      <AnimatePresence mode="wait">
        {intro ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="text-center space-y-4"
          >
            <p className="font-display text-2xl md:text-4xl text-foreground/80 italic">
              Before we go further…
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="font-display text-lg md:text-2xl text-foreground/50 italic"
            >
              just breathe with me for a moment. 🌬️
            </motion.p>
          </motion.div>
        ) : !done ? (
          <motion.div
            key="breath"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="flex flex-col items-center gap-12"
          >
            {/* Breathing circle */}
            <div className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
              {/* Outer pulse rings */}
              {[1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border"
                  style={{
                    width: 80 + i * 30,
                    height: 80 + i * 30,
                    borderColor: `hsla(320, 70%, 70%, ${ringOpacity / i})`,
                  }}
                  animate={{ scale: circleScale, opacity: ringOpacity / i }}
                  transition={{
                    duration: breathPhase === "inhale" ? 4 : breathPhase === "hold" ? 0.3 : 4,
                    ease: breathPhase === "inhale" ? "easeIn" : breathPhase === "exhale" ? "easeOut" : "linear",
                  }}
                />
              ))}

              {/* Core circle */}
              <motion.div
                className="rounded-full"
                style={{
                  width: 80,
                  height: 80,
                  background: "radial-gradient(circle, hsla(320, 70%, 70%, 0.4), hsla(280, 60%, 60%, 0.2))",
                  boxShadow: "0 0 30px hsla(320, 70%, 70%, 0.3)",
                }}
                animate={{ scale: circleScale }}
                transition={{
                  duration: breathPhase === "inhale" ? 4 : breathPhase === "hold" ? 0.3 : 4,
                  ease: breathPhase === "inhale" ? "easeIn" : breathPhase === "exhale" ? "easeOut" : "linear",
                }}
              />
            </div>

            {/* Instruction */}
            <AnimatePresence mode="wait">
              {message && (
                <motion.p
                  key={message}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 0.8, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.6 }}
                  className="font-display text-xl md:text-3xl text-foreground/70 italic"
                >
                  {message}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Cycle dots */}
            <div className="flex gap-3">
              {Array.from({ length: BREATH_CYCLES }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  animate={{ background: i < cycle ? "hsla(320, 70%, 70%, 0.9)" : "hsla(320, 70%, 70%, 0.2)" }}
                  transition={{ duration: 0.5 }}
                />
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="text-center space-y-5"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-warm italic"
              style={{ textShadow: "0 0 30px hsla(350, 60%, 72%, 0.4)" }}
            >
              That's it. Just like that.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-glow-pink italic"
              style={{ textShadow: "0 0 25px hsla(320, 80%, 75%, 0.4)" }}
            >
              You deserve moments of peace, Erivan. 🌿
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
