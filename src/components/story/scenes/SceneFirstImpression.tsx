import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

// Before and after — what he thought vs what he knows now
const IMPRESSIONS = [
  {
    first: "first thought: she seems interesting",
    now: "now: she's the most interesting person I know",
  },
  {
    first: "first thought: she has a good laugh",
    now: "now: her laugh is my favourite sound",
  },
  {
    first: "first thought: she's hard to talk to",
    now: "now: talking to her feels like coming home",
  },
];

export const SceneFirstImpression = ({ onComplete }: Props) => {
  const [idx, setIdx] = useState(0);
  const [showNow, setShowNow] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
    ];

    let t = 1500;
    IMPRESSIONS.forEach((_, i) => {
      timers.push(setTimeout(() => { setIdx(i); setShowNow(false); }, t));
      t += 2500;
      timers.push(setTimeout(() => setShowNow(true), t));
      t += 3000;
    });

    timers.push(setTimeout(() => setPhase(2), t + 600));
    timers.push(setTimeout(() => onComplete(), t + 6000));
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ duration: 1 }}
            className="font-display text-sm md:text-base text-foreground/40 italic mb-10 text-center">
            How things change when you actually know someone.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="w-full max-w-md space-y-4">
        <AnimatePresence mode="wait">
          {phase >= 1 && phase < 2 && (
            <motion.div key={idx}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* First impression */}
              <motion.div
                className="px-5 py-4 rounded-xl"
                animate={{ opacity: showNow ? 0.35 : 0.85 }}
                transition={{ duration: 1 }}
                style={{
                  background: "hsla(260,25%,14%,0.7)",
                  border: "1px solid hsla(260,25%,25%,0.3)",
                }}
              >
                <p className="font-body text-xs uppercase tracking-widest text-muted-foreground mb-2">before</p>
                <p className="font-display text-base md:text-lg text-foreground/70 italic">
                  {IMPRESSIONS[idx].first}
                </p>
              </motion.div>

              {/* Now */}
              <AnimatePresence>
                {showNow && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="px-5 py-4 rounded-xl"
                    style={{
                      background: "hsla(320,40%,18%,0.5)",
                      border: "1px solid hsla(320,50%,42%,0.3)",
                      boxShadow: "0 0 20px hsla(320,50%,40%,0.1)",
                    }}
                  >
                    <p className="font-body text-xs uppercase tracking-widest mb-2"
                      style={{ color: "hsla(320,65%,65%,0.7)" }}>now</p>
                    <p className="font-display text-lg md:text-2xl italic"
                      style={{
                        color: "hsla(320,70%,75%,1)",
                        textShadow: "0 0 20px hsla(320,70%,70%,0.3)",
                      }}>
                      {IMPRESSIONS[idx].now}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Progress dots */}
              <div className="flex justify-center gap-2 pt-2">
                {IMPRESSIONS.map((_, i) => (
                  <motion.div key={i} className="w-1.5 h-1.5 rounded-full"
                    animate={{ background: i <= idx ? "hsla(320,70%,70%,0.8)" : "hsla(320,70%,70%,0.15)" }}
                    transition={{ duration: 0.4 }} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8">
            <p className="font-display text-2xl md:text-4xl text-glow-warm italic"
              style={{ textShadow: "0 0 30px hsla(350,60%,72%,0.4)" }}>
              The more I know you,
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1.5 }}
              className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 25px hsla(320,80%,75%,0.5)" }}>
              the more I want to. 💛
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
