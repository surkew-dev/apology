import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

export const Scene2 = ({ onComplete }: Props) => {
  const [progress, setProgress] = useState(0);
  const [textPhase, setTextPhase] = useState(0);

  useEffect(() => {
    const dur = 8000;
    const start = Date.now();
    const anim = () => {
      const p = Math.min((Date.now() - start) / dur, 1);
      setProgress(p);
      if (p < 1) requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
    const t1 = setTimeout(() => setTextPhase(1), 1500);
    const t2 = setTimeout(() => setTextPhase(2), 4000);
    const t3 = setTimeout(() => onComplete(), 9500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 gap-12">
      {/* Timeline line */}
      <div className="relative w-full max-w-xl h-[2px] bg-muted rounded-full overflow-visible">
        <motion.div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-glow-purple to-glow-pink rounded-full"
          style={{ width: `${progress * 100}%` }}
        />
        {/* Traveling light */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-glow-gold"
          style={{
            left: `${progress * 100}%`,
            transform: "translate(-50%, -50%)",
            boxShadow: "0 0 20px 8px hsla(40, 90%, 70%, 0.6)",
          }}
        />
        {/* Markers */}
        {[0, 0.33, 0.66, 1].map((pos, i) => (
          <div
            key={i}
            className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all duration-500"
            style={{
              left: `${pos * 100}%`,
              transform: "translate(-50%, -50%)",
              background: progress >= pos ? "hsl(var(--glow-pink))" : "hsl(var(--muted))",
              boxShadow: progress >= pos ? "0 0 10px hsla(320, 80%, 75%, 0.5)" : "none",
            }}
          />
        ))}
      </div>

      {/* Text reveals */}
      <div className="text-center space-y-4">
        {textPhase >= 1 && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-display text-2xl md:text-4xl text-foreground/90 italic"
          >
            This is where it started…
          </motion.p>
        )}
        {textPhase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="font-body text-lg md:text-xl text-muted-foreground"
          >
            A random moment that changed everything.
          </motion.p>
        )}
      </div>
    </div>
  );
};
