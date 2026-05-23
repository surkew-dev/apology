import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef, useCallback } from "react";

interface Props { onComplete: () => void; }

const HIDDEN_MESSAGE = "You are\nloved more\nthan you know.";
const COLS = 10;
const ROWS = 6;
const TOTAL = COLS * ROWS;
const AUTO_REVEAL_THRESHOLD = 0.45; // auto-reveal rest at 45%

export const SceneScratchReveal = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [scratched, setScratched] = useState<Set<number>>(new Set());
  const [autoRevealing, setAutoRevealing] = useState(false);
  const [fullyRevealed, setFullyRevealed] = useState(false);
  const isPointerDown = useRef(false);
  const autoRevealRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setPhase(1), 600);
    return () => clearTimeout(t);
  }, []);

  const scratchCell = useCallback((index: number) => {
    setScratched(prev => {
      if (prev.has(index)) return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown.current || autoRevealing || fullyRevealed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const col = Math.floor((x / rect.width) * COLS);
    const row = Math.floor((y / rect.height) * ROWS);
    if (col >= 0 && col < COLS && row >= 0 && row < ROWS) {
      scratchCell(row * COLS + col);
    }
  }, [scratchCell, autoRevealing, fullyRevealed]);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    isPointerDown.current = true;
    handlePointerMove(e);
  }, [handlePointerMove]);

  // Trigger auto-reveal when threshold reached
  useEffect(() => {
    if (autoRevealing || fullyRevealed) return;
    const pct = scratched.size / TOTAL;
    if (pct >= AUTO_REVEAL_THRESHOLD) {
      setAutoRevealing(true);
      // Reveal remaining cells one by one quickly
      const remaining = Array.from({ length: TOTAL }, (_, i) => i).filter(i => !scratched.has(i));
      let idx = 0;
      autoRevealRef.current = setInterval(() => {
        if (idx >= remaining.length) {
          clearInterval(autoRevealRef.current!);
          setFullyRevealed(true);
          return;
        }
        const cell = remaining[idx++];
        setScratched(prev => new Set([...prev, cell]));
      }, 18);
    }
  }, [scratched, autoRevealing, fullyRevealed]);

  // After fully revealed, show message and advance
  useEffect(() => {
    if (!fullyRevealed) return;
    const t = setTimeout(() => onComplete(), 5000);
    return () => clearTimeout(t);
  }, [fullyRevealed, onComplete]);

  // Clean up interval on unmount
  useEffect(() => {
    return () => { if (autoRevealRef.current) clearInterval(autoRevealRef.current); };
  }, []);

  const revealPercent = Math.round((scratched.size / TOTAL) * 100);

  return (
    <div
      className="flex flex-col items-center justify-center h-full w-full px-8"
      onClick={e => e.stopPropagation()}
    >
      <AnimatePresence>
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center gap-6 w-full max-w-xs"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="font-display text-base md:text-xl text-foreground/50 italic text-center"
            >
              scratch to reveal what's underneath
            </motion.p>

            {/* Scratch card */}
            <div className="relative w-full rounded-2xl overflow-hidden select-none"
              style={{ aspectRatio: "5/3" }}
            >
              {/* Hidden message underneath */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, hsla(320, 40%, 18%, 1), hsla(280, 40%, 14%, 1))",
                }}
              >
                <p
                  className="font-display text-2xl md:text-3xl text-glow-pink italic text-center leading-snug px-4"
                  style={{ textShadow: "0 0 30px hsla(320, 80%, 75%, 0.5)" }}
                >
                  {HIDDEN_MESSAGE.split("\n").map((line, i) => (
                    <span key={i} className="block">{line}</span>
                  ))}
                </p>
              </div>

              {/* Scratch layer grid */}
              <div
                className="absolute inset-0 grid touch-none"
                style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={() => { isPointerDown.current = false; }}
                onPointerLeave={() => { isPointerDown.current = false; }}
              >
                {Array.from({ length: TOTAL }, (_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: scratched.has(i) ? 0 : 1 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      background: "linear-gradient(135deg, hsla(280, 25%, 28%, 1), hsla(260, 25%, 22%, 1))",
                    }}
                  />
                ))}
              </div>

              {/* "Scratch here" hint */}
              {!autoRevealing && revealPercent < 20 && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  animate={{ opacity: [0.8, 0.3, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <p className="font-body text-sm text-foreground/50 tracking-widest">
                    ✦ scratch here ✦
                  </p>
                </motion.div>
              )}
            </div>

            {/* Progress hint */}
            {!fullyRevealed && revealPercent > 5 && revealPercent < 100 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                className="font-body text-xs text-muted-foreground"
              >
                {autoRevealing ? "revealing…" : `${revealPercent}% revealed`}
              </motion.p>
            )}

            {/* Revealed message */}
            <AnimatePresence>
              {fullyRevealed && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.5 }}
                  className="font-display text-lg md:text-2xl text-glow-gold italic text-center"
                  style={{ textShadow: "0 0 20px hsla(40, 90%, 70%, 0.4)" }}
                >
                  Some things are worth uncovering. 🌟
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
