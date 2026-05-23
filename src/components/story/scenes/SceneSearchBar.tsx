import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

type SearchResult = { icon: string; text: string; sub: string };

const SEARCHES: { query: string; results: SearchResult[] }[] = [
  {
    query: "why do I keep smiling for no reason",
    results: [
      { icon: "🧠", text: "Dopamine release triggered by", sub: "thinking about someone you like" },
      { icon: "💭", text: "Involuntary happiness response", sub: "when a certain person crosses your mind" },
    ],
  },
  {
    query: "why does time fly when talking to her",
    results: [
      { icon: "⏳", text: "Time perception distortion", sub: "occurs when you're fully present with someone" },
      { icon: "💫", text: "Flow state achieved", sub: "when connection feels effortless" },
    ],
  },
  {
    query: "what to do when someone means too much",
    results: [
      { icon: "💛", text: "Tell them.", sub: "Research suggests honesty strengthens bonds" },
      { icon: "✨", text: "Show up for them.", sub: "Presence is the rarest gift" },
    ],
  },
];

export const SceneSearchBar = ({ onComplete }: Props) => {
  const [searchIdx, setSearchIdx] = useState(-1);
  const [typed, setTyped] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 600;

    timers.push(setTimeout(() => setPhase(1), t));
    t += 800;

    SEARCHES.forEach((search, si) => {
      // Start typing
      timers.push(setTimeout(() => {
        setSearchIdx(si);
        setTyped("");
        setShowResults(false);
      }, t));
      t += 300;

      // Type each character
      search.query.split("").forEach((_, ci) => {
        timers.push(setTimeout(() => {
          setTyped(search.query.slice(0, ci + 1));
        }, t));
        t += 45;
      });
      t += 400;

      // Show results
      timers.push(setTimeout(() => setShowResults(true), t));
      t += 4500;

      // Clear
      timers.push(setTimeout(() => setShowResults(false), t));
      t += 300;
    });

    t += 200;
    timers.push(setTimeout(() => setPhase(2), t));
    timers.push(setTimeout(() => onComplete(), t + 7000));

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const currentSearch = searchIdx >= 0 ? SEARCHES[searchIdx] : null;

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-sm space-y-4"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="font-display text-base text-foreground/40 italic text-center mb-6"
            >
              Things I've actually googled because of you.
            </motion.p>

            {/* Search bar */}
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{
                background: "hsla(260, 25%, 14%, 0.9)",
                border: "1px solid hsla(260, 25%, 30%, 0.4)",
                boxShadow: "0 4px 30px hsla(260, 30%, 5%, 0.3)",
              }}
            >
              <span className="text-foreground/30 text-lg">🔍</span>
              <p className="font-body text-sm md:text-base text-foreground/80 flex-1 min-h-[1.4em]">
                {typed}
                {phase < 2 && <span className="inline-block w-[2px] h-[1em] bg-foreground/50 ml-[1px] animate-pulse align-middle" />}
              </p>
            </div>

            {/* Results */}
            <AnimatePresence>
              {showResults && currentSearch && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.4 }}
                  className="rounded-xl overflow-hidden divide-y"
                  style={{
                    background: "hsla(260, 25%, 11%, 0.95)",
                    border: "1px solid hsla(260, 25%, 22%, 0.5)",
                    divideColor: "hsla(260, 25%, 20%, 0.4)",
                  }}
                >
                  {currentSearch.results.map((r, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15, duration: 0.4 }}
                      className="flex items-start gap-3 px-4 py-3"
                    >
                      <span className="text-xl mt-0.5">{r.icon}</span>
                      <div>
                        <p className="font-body text-sm text-foreground/85">{r.text}</p>
                        <p className="font-body text-xs text-muted-foreground mt-0.5 italic">{r.sub}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {phase >= 2 && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2 }}
            className="text-center space-y-4 px-8"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.4)" }}
            >
              The internet doesn't have answers for you, Erivan.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-display text-lg md:text-2xl text-foreground/60 italic"
            >
              You're beyond search results. 🔍💛
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
