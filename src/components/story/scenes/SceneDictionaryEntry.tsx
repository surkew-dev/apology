import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
 
interface Props { onComplete: () => void; }
 
const ENTRIES = [
  {
    word: "Erivan",
    pronunciation: "/ʃiːlə/",
    partOfSpeech: "proper noun",
    definitions: [
      "the kind of person who makes every room feel warmer just by being in it",
      "a laugh that becomes the soundtrack to good memories",
      "rare; found once; irreplaceable",
    ],
    example: "\"Everything felt better once Erivan was there.\"",
    synonyms: ["sunshine", "home", "favourite person"],
  },
];
 
export const SceneDictionaryEntry = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [visibleDefs, setVisibleDefs] = useState<number[]>([]);
  const [showSynonyms, setShowSynonyms] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [showFinal, setShowFinal] = useState(false);
 
  const entry = ENTRIES[0];
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...entry.definitions.map((_, i) =>
        setTimeout(() => setVisibleDefs(p => [...p, i]), 1800 + i * 3000)
      ),
      setTimeout(() => setShowExample(true), 1800 + entry.definitions.length * 3000 + 800),
      setTimeout(() => setShowSynonyms(true), 1800 + entry.definitions.length * 3000 + 2200),
      setTimeout(() => setShowFinal(true),    1800 + entry.definitions.length * 3000 + 5000),
      setTimeout(() => onComplete(),          1800 + entry.definitions.length * 3000 + 11000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);
 
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 overflow-hidden relative">
      <AnimatePresence>
        {phase >= 1 && !showFinal && (
          <motion.div
            key="entry"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-md space-y-4"
          >
            {/* Word */}
            <div className="border-b border-foreground/10 pb-4">
              <div className="flex items-baseline gap-3 flex-wrap">
                <motion.h1
                  className="font-display text-4xl md:text-5xl text-foreground/95"
                  style={{ fontStyle: "normal", fontWeight: 600 }}
                >
                  {entry.word}
                </motion.h1>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="font-body text-sm text-muted-foreground"
                >
                  {entry.pronunciation}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 0.8, duration: 1 }}
                  className="font-body text-xs italic text-muted-foreground px-2 py-0.5 rounded border border-foreground/10"
                >
                  {entry.partOfSpeech}
                </motion.span>
              </div>
            </div>
 
            {/* Definitions */}
            <div className="space-y-3">
              {entry.definitions.map((def, i) => (
                <AnimatePresence key={i}>
                  {visibleDefs.includes(i) && (
                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8 }}
                      className="flex gap-3"
                    >
                      <span
                        className="font-body text-sm font-bold flex-shrink-0 mt-0.5"
                        style={{ color: "hsla(320, 70%, 70%, 0.8)" }}
                      >
                        {i + 1}.
                      </span>
                      <p className="font-display text-base md:text-lg text-foreground/85 italic leading-relaxed">
                        {def}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>
 
            {/* Example */}
            <AnimatePresence>
              {showExample && (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 0.6, y: 0 }}
                  transition={{ duration: 1 }}
                  className="font-body text-sm text-muted-foreground italic pl-4 border-l border-foreground/15"
                >
                  {entry.example}
                </motion.p>
              )}
            </AnimatePresence>
 
            {/* Synonyms */}
            <AnimatePresence>
              {showSynonyms && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                  className="flex items-center gap-2 flex-wrap"
                >
                  <span className="font-body text-xs text-muted-foreground uppercase tracking-widest">also:</span>
                  {entry.synonyms.map((syn, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.2, duration: 0.5 }}
                      className="font-display text-sm italic px-3 py-1 rounded-full"
                      style={{
                        color: "hsla(40, 80%, 70%, 0.9)",
                        background: "hsla(40, 50%, 25%, 0.15)",
                        border: "1px solid hsla(40, 50%, 50%, 0.2)",
                      }}
                    >
                      {syn}
                    </motion.span>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
 
      <AnimatePresence>
        {showFinal && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute text-center space-y-4 px-8"
          >
            <p
              className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}
            >
              No dictionary could ever do you justice.
            </p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ delay: 1.5, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic"
            >
              You'd need a whole new language. 📖
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};