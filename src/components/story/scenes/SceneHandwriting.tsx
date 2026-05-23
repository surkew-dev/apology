import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
 
interface Props { onComplete: () => void; }
 
const WORDS = [
  { text: "I'm", delay: 0, dur: 1200 },
  { text: "glad", delay: 1.4, dur: 1400 },
  { text: "you", delay: 3.8, dur: 1200 },
  { text: "exist.", delay: 5.6, dur: 1600 },
];
 
export const SceneHandwriting = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [wordIdx, setWordIdx] = useState(-1);
  const [inkLevel, setInkLevel] = useState([0, 0, 0, 0]);
  const [showNote, setShowNote] = useState(false);
  const rafsRef = useRef<number[]>([]);
 
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
    ];
 
    WORDS.forEach((w, i) => {
      timers.push(setTimeout(() => {
        setWordIdx(i);
        let start = 0;
        const animate = (ts: number) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / w.dur, 1);
          setInkLevel(prev => {
            const n = [...prev];
            n[i] = p;
            return n;
          });
          if (p < 1) {
            rafsRef.current[i] = requestAnimationFrame(animate);
          }
        };
        rafsRef.current[i] = requestAnimationFrame(animate);
      }, w.delay * 1000 + 800));
    });
 
    const lastWordEnd = (WORDS[WORDS.length - 1].delay + WORDS[WORDS.length - 1].dur / 1000) * 1000 + 800;
    timers.push(setTimeout(() => setShowNote(true), lastWordEnd + 400));
    timers.push(setTimeout(() => setPhase(2), lastWordEnd + 2000));
    timers.push(setTimeout(() => setPhase(3), lastWordEnd + 5500));
    timers.push(setTimeout(() => onComplete(), lastWordEnd + 10500));
 
    return () => {
      timers.forEach(clearTimeout);
      rafsRef.current.forEach(id => cancelAnimationFrame(id));
    };
  }, [onComplete]);
 
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6 overflow-hidden">
      {/* Paper */}
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: -0.5 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative w-full max-w-md"
      >
        <div
          className="relative rounded-sm overflow-hidden"
          style={{
            background: "hsla(45,25%,91%,0.97)",
            boxShadow: "0 8px 40px hsla(0,0%,0%,0.35)",
            padding: "32px 24px 40px 56px",
          }}
        >
          {/* Ruled lines */}
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="absolute left-0 right-0"
              style={{ top: `${42 + i * 32}px`, height: 1, background: "hsla(210,40%,65%,0.2)" }} />
          ))}
 
          {/* Red margin */}
          <div className="absolute top-0 bottom-0 left-10"
            style={{ width: 2, background: "hsla(0,55%,72%,0.35)" }} />
 
          {/* Spiral dots */}
          <div className="absolute top-0 bottom-0 left-0 flex flex-col justify-around items-center py-4"
            style={{ width: 22 }}>
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="w-3 h-3 rounded-full"
                style={{ background: "hsla(220,15%,50%,0.4)" }} />
            ))}
          </div>
 
          <div className="relative" style={{ minHeight: 100 }}>
            {/* Date */}
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: phase >= 1 ? 0.4 : 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              style={{ fontFamily: "'Quicksand', sans-serif", fontSize: "0.7rem", color: "hsla(220,20%,45%,0.65)", marginBottom: 16 }}>
              {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </motion.p>
 
            {/* Words written one by one */}
            <div className="flex flex-wrap gap-x-3 gap-y-2 items-baseline">
              {WORDS.map((w, i) => (
                <div key={i} className="relative overflow-hidden" style={{ display: "inline-block" }}>
                  <p
                    className="font-display italic"
                    style={{
                      fontSize: "clamp(1.6rem, 6vw, 2.4rem)",
                      color: i === 3 ? "hsla(320,45%,38%,1)" : "hsla(30,20%,20%,0.9)",
                      clipPath: `inset(0 ${(1 - inkLevel[i]) * 100}% 0 0)`,
                      filter: inkLevel[i] < 0.3 ? `blur(${(0.3 - inkLevel[i]) * 6}px)` : "none",
                    }}
                  >
                    {w.text}
                  </p>
                  {/* Pen cursor */}
                  {wordIdx === i && inkLevel[i] > 0 && inkLevel[i] < 0.97 && (
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-full pointer-events-none"
                      style={{ left: `${inkLevel[i] * 100}%`, background: "hsla(220,30%,25%,0.7)" }}
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  )}
                </div>
              ))}
            </div>
 
            {/* Postscript note */}
            <AnimatePresence>
              {showNote && (
                <motion.p
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                  className="mt-4"
                  style={{ fontFamily: "'Quicksand', sans-serif", fontSize: "0.75rem", color: "hsla(30,20%,35%,0.6)", fontStyle: "italic" }}>
                   and I mean that more than anything else on this page.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
 
      {/* Captions below paper */}
      <AnimatePresence>
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 0.7, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="mt-8 font-display text-lg md:text-2xl text-foreground/60 italic text-center px-8">
            Some things are worth writing down.
          </motion.p>
        )}
      </AnimatePresence>
 
      <AnimatePresence>
        {phase >= 3 && (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }}
            className="mt-4 font-display text-2xl md:text-4xl text-glow-pink italic text-center px-8"
            style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
            This is one of them. 🖊️
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
 