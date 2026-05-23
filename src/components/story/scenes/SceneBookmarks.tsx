import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const PAGES = [
  { page: "pg. 1", quote: "She walked in and the whole chapter changed.", tag: "the beginning" },
  { page: "pg. 47", quote: "This is where I started paying attention.", tag: "realisation" },
  { page: "pg. 103", quote: "I dog-eared this one. Read it three times.", tag: "favourite" },
  { page: "pg. 212", quote: "Still here. Still reading. Still us.", tag: "now" },
  { page: "pg. ???", quote: "To be continued , and I can't wait.", tag: "what's next" },
];

export const SceneBookmarks = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 400),
      ...PAGES.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 1000 + i * 2000)
      ),
      setTimeout(() => setPhase(2), 1000 + PAGES.length * 2000 + 1000),
      setTimeout(() => onComplete(), 1000 + PAGES.length * 2000 + 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const hues = [320, 40, 280, 350, 220];

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-sm space-y-3"
          >
            <p className="font-display text-lg text-foreground/50 italic text-center mb-4">
              The story of us , bookmarked.
            </p>

            {PAGES.map((p, i) => (
              <AnimatePresence key={i}>
                {visible.includes(i) && (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="flex items-stretch gap-0 rounded-lg overflow-hidden"
                    style={{
                      boxShadow: `0 4px 15px hsla(${hues[i]},50%,20%,0.2)`,
                    }}
                  >
                    {/* Bookmark ribbon */}
                    <div className="w-8 flex-shrink-0 flex items-center justify-center"
                      style={{ background: `hsla(${hues[i]},60%,35%,0.7)` }}>
                      <p className="font-body text-[9px] uppercase tracking-wider text-white/60 rotate-[-90deg] whitespace-nowrap">
                        {p.tag}
                      </p>
                    </div>
                    {/* Page content */}
                    <div className="flex-1 px-4 py-3"
                      style={{ background: "hsla(260,25%,13%,0.8)", borderRight: `2px solid hsla(${hues[i]},60%,45%,0.2)` }}>
                      <p className="font-body text-[10px] text-muted-foreground mb-1">{p.page}</p>
                      <p className="font-display text-sm md:text-base italic text-foreground/85">
                        {p.quote}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8">
            <p className="font-display text-2xl md:text-4xl text-glow-gold italic"
              style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.4)" }}>
              My favourite book is still being written.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }} className="font-display text-lg text-foreground/55 italic">
              And you're on every page. 📚
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
