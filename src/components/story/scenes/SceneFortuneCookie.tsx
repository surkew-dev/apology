import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const FORTUNES = [
  "A great relationship begins with a single laugh.",
  "The one who makes you smile most, keep them close.",
  "You are someone's reason for a better day.",
  "Your future holds exactly what you deserve: everything.",
];

export const SceneFortuneCookie = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [cracked, setCracked] = useState(false);
  const [fortuneIdx, setFortuneIdx] = useState(0);
  const [showSlip, setShowSlip] = useState(false);
  const [showExtra, setShowExtra] = useState(false);

  // ⏱️ TIMING CONTROL
  const INTRO_TIME = 3000;
  const CRACK_TIME = 1200;
  const FORTUNE_INTERVAL = 3200;

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // 🍪 Intro
    timers.push(setTimeout(() => setPhase(1), 400));

    // 🔓 Crack cookie
    timers.push(setTimeout(() => setCracked(true), INTRO_TIME));

    // 📜 Show slip
    timers.push(setTimeout(() => setShowSlip(true), INTRO_TIME + 600));

    // 👀 Extra hint
    timers.push(setTimeout(() => setShowExtra(true), INTRO_TIME + 2500));

    // 🔁 Cycle fortunes
    FORTUNES.forEach((_, i) => {
      if (i === 0) return;
      timers.push(
        setTimeout(() => setFortuneIdx(i),
          INTRO_TIME + CRACK_TIME + i * FORTUNE_INTERVAL
        )
      );
    });

    const END_TIME =
      INTRO_TIME + CRACK_TIME + FORTUNES.length * FORTUNE_INTERVAL;

    // 🎬 Final
    timers.push(setTimeout(() => setPhase(2), END_TIME + 1000));
    timers.push(setTimeout(() => onComplete(), END_TIME + 6000));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 overflow-hidden">

      {/* 🍪 INTRO */}
      <AnimatePresence>
        {phase >= 1 && !cracked && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="flex flex-col items-center gap-5"
          >
            <p className="font-display text-xl md:text-3xl text-foreground/70 italic">
              There's a fortune cookie here for you.
            </p>

            <motion.div
              animate={{ rotate: [0, -3, 3, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-7xl md:text-8xl"
            >
              🥠
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 💥 CRACK */}
      <AnimatePresence>
        {cracked && phase < 2 && (
          <motion.div
            key="cracked"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-6 w-full max-w-sm"
          >
            <div className="relative flex justify-center items-center h-20">
              <motion.span
                className="text-5xl absolute"
                initial={{ x: 0 }}
                animate={{ x: -45, rotate: -25, opacity: 0.7 }}
                transition={{ duration: 0.6 }}
              >
                🥠
              </motion.span>

              <motion.span
                className="text-5xl absolute"
                initial={{ x: 0 }}
                animate={{ x: 45, rotate: 25, opacity: 0.7 }}
                transition={{ duration: 0.6 }}
              >
                🥠
              </motion.span>
            </div>

            {/* 📜 SLIP */}
            <AnimatePresence>
              {showSlip && (
                <motion.div
                  initial={{ opacity: 0, scaleY: 0.3 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ duration: 1 }}
                  className="w-full"
                  style={{ transformOrigin: "top" }}
                >
                  <div
                    className="rounded-lg px-6 py-5 text-center space-y-4"
                    style={{
                      background: "hsla(45, 60%, 96%, 1)", // brighter
                      border: "1px solid hsla(40, 50%, 60%, 0.5)",
                      boxShadow: "0 10px 30px hsla(0,0%,0%,0.25)",
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={fortuneIdx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.9 }}
                        className="font-display text-lg md:text-xl italic"
                        style={{
                          color: "hsla(25, 35%, 15%, 1)", // 🔥 HIGH contrast
                          lineHeight: "1.5",
                        }}
                      >
                        {FORTUNES[fortuneIdx]}
                      </motion.p>
                    </AnimatePresence>

                    {/* Lucky numbers */}
                    <p
                      className="font-body text-xs"
                      style={{
                        color: "hsla(25, 25%, 35%, 0.8)",
                      }}
                    >
                      lucky numbers: you, always you, forever you
                    </p>
                  </div>

                  {/* Extra hint */}
                  <AnimatePresence>
                    {showExtra && fortuneIdx < FORTUNES.length - 1 && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        className="text-center mt-3 text-xs italic text-muted-foreground"
                      >
                        wait… there's more slips inside 👀
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 💛 FINAL */}
      <AnimatePresence>
        {phase >= 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.5)" }}
            >
              No fortune cookie needed to know
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-display text-xl md:text-3xl text-glow-pink italic"
              style={{ textShadow: "0 0 25px hsla(320,80%,75%,0.4)" }}
            >
              your future is bright, Erivan. 🥠✨
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};