import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
 
interface Props { onComplete: () => void; }
 
const CREDITS = [
  { role: "the one I hurt and still love", name: "Erivan" },
  { role: "the reason I want to be better", name: "Erivan" },
  { role: "favourite sound in any room", name: "her laugh" },
  { role: "the thought that never leaves", name: "also Erivan" },
  { role: "the person I owe an apology to", name: "Erivan" },
  { role: "proof I'm not done trying", name: "Erivan" },
  { role: "best thing I almost lost", name: "her" },
  { role: "the one I'm asking to come back", name: "Erivan" },
  { role: "still home", name: "Erivan" },
  { role: "every reason I'm sorry", name: "Erivan ♡" },
];
 
// Total scroll content height in px (rough)
const ROW_HEIGHT = 80;
const TOTAL_PX = CREDITS.length * ROW_HEIGHT + 500;
// How long the scroll takes
const SCROLL_DURATION = 28000; // ms
// Scene total
const SCENE_DURATION = SCROLL_DURATION + 4000;
 
export const SceneCinematicFinale = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const [fadeOut, setFadeOut] = useState(false);
 
  useEffect(() => {
    startRef.current = 0; // reset on mount
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1800),
      setTimeout(() => setFadeOut(true), SCENE_DURATION - 2500),
      setTimeout(() => onComplete(), SCENE_DURATION),
    ];
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(rafRef.current);
    };
  }, [onComplete]);
 
  useEffect(() => {
    if (phase < 2) return;
    startRef.current = 0; // reset when scroll begins
 
    const animate = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const p = Math.min(elapsed / SCROLL_DURATION, 1);
      // Ease in and out gently
      const eased = p < 0.05 ? p / 0.05 * p * 0.05 : p;
      setScrollY(eased * (TOTAL_PX + window.innerHeight));
      if (p < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase]);
 
  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden bg-background">
      {/* Letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-10 z-20 bg-black" />
      <div className="absolute bottom-0 left-0 right-0 h-10 z-20 bg-black" />
 
      {/* Background */}
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 50%, hsla(280,35%,9%,1), hsla(260,45%,5%,1))" }} />
 
      {/* Nebula shimmer */}
      <motion.div className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background: "radial-gradient(ellipse at 30% 40%, hsla(320,35%,18%,0.12), transparent 50%), radial-gradient(ellipse at 70% 60%, hsla(220,35%,18%,0.08), transparent 50%)"
        }} />
 
      {/* Title card */}
      <AnimatePresence>
        {phase === 1 && (
          <motion.div key="title"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="text-center space-y-3 z-10 absolute"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 0.4, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="font-body text-xs uppercase tracking-[0.4em] text-foreground/35">
              a story about
            </motion.p>
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 1.5 }}
              className="font-display text-5xl md:text-7xl font-semibold"
              style={{
                background: "linear-gradient(135deg, hsla(40,90%,75%,1), hsla(320,70%,72%,1), hsla(280,65%,70%,1))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 0 30px hsla(320,80%,70%,0.4))",
              }}>
              Erivan
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 0.35 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="font-body text-xs uppercase tracking-[0.4em] text-foreground/30">
              written with everything I have
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
 
      {/* Rolling credits */}
      {phase >= 2 && (
        <div className="absolute inset-x-0 top-10 bottom-10 overflow-hidden z-10">
          <div
            className="w-full"
            style={{ transform: `translateY(calc(100vh - ${scrollY}px))` }}
          >
            {/* Starring */}
            <div className="text-center py-16">
              <p className="font-body text-xs uppercase tracking-[0.4em] text-foreground/25 mb-3">starring</p>
              <p className="font-display text-3xl md:text-4xl text-glow-pink italic"
                style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
                Erivan
              </p>
            </div>
 
            {CREDITS.map((credit, i) => (
              <div key={i} className="text-center py-5">
                <p className="font-body text-xs uppercase tracking-[0.2em] text-foreground/30 mb-1.5">
                  {credit.role}
                </p>
                <p className={`font-display text-xl md:text-2xl italic ${credit.name.includes("♡") ? "text-glow-pink" : "text-foreground/80"}`}
                  style={credit.name.includes("♡") ? { textShadow: "0 0 20px hsla(320,80%,75%,0.5)" } : {}}>
                  {credit.name}
                </p>
              </div>
            ))}
 
            {/* End card */}
            <div className="text-center py-20 space-y-6">
              <div className="w-24 h-px mx-auto"
                style={{ background: "linear-gradient(90deg, transparent, hsla(320,70%,70%,0.4), transparent)" }} />
              <p className="font-display text-2xl md:text-4xl text-glow-gold italic"
                style={{ textShadow: "0 0 30px hsla(40,90%,70%,0.4)" }}>
                No story ends.<br />Ours is just beginning.
              </p>
              <p className="font-body text-xs text-foreground/20 uppercase tracking-[0.3em]">
                written entirely for her
              </p>
            </div>
          </div>
        </div>
      )}
 
      {/* Smooth fade out overlay */}
      <AnimatePresence>
        {fadeOut && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2.5, ease: "easeIn" }}
            className="absolute inset-0 bg-background z-30"
          />
        )}
      </AnimatePresence>
    </div>
  );
};
 