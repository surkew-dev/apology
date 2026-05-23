import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef, useCallback, useMemo } from "react";

interface Props { onComplete: () => void; }

interface Ripple {
  id: number;
  x: number;
  y: number;
  createdAt: number;
}

const MESSAGES = [
  { delay: 1000, text: "Every person you meet…" },
  { delay: 5500, text: "is changed, just a little, by knowing you." },
  { delay: 10500, text: "You don't even realize the ripples you leave." },
];

export const SceneRipple = ({ onComplete }: Props) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [phase, setPhase] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);
  const [finalPhase, setFinalPhase] = useState(false);
  const counterRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-generate ripples at random positions
  useEffect(() => {
    const interval = setInterval(() => {
      const x = 15 + Math.random() * 70;
      const y = 15 + Math.random() * 70;
      const id = counterRef.current++;
      setRipples(prev => [...prev.slice(-12), { id, x, y, createdAt: Date.now() }]);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  // Tap to create ripple
  const handleTap = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0]?.clientX ?? 0 : e.clientX;
    const clientY = "touches" in e ? e.touches[0]?.clientY ?? 0 : e.clientY;
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    const id = counterRef.current++;
    setRipples(prev => [...prev.slice(-12), { id, x, y, createdAt: Date.now() }]);
  }, []);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      ...MESSAGES.map((m, i) =>
        setTimeout(() => setVisibleMessages(p => [...p, i]), m.delay)
      ),
      setTimeout(() => setFinalPhase(true), 16000),
      setTimeout(() => onComplete(), 22000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center h-full w-full overflow-hidden"
      onClick={handleTap}
      style={{ cursor: "crosshair" }}
    >
      {/* Water-like background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, hsla(220, 50%, 12%, 1), hsla(240, 60%, 6%, 1))",
        }}
      />

      {/* Ripples */}
      <AnimatePresence>
        {ripples.map(r => (
          <motion.div
            key={r.id}
            className="absolute rounded-full pointer-events-none border"
            style={{
              left: `${r.x}%`,
              top: `${r.y}%`,
              transform: "translate(-50%, -50%)",
              borderColor: "hsla(220, 70%, 70%, 0.5)",
              width: 10,
              height: 10,
            }}
            initial={{ scale: 0.1, opacity: 0.8 }}
            animate={{ scale: 8, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>

      {/* Second ring per ripple */}
      <AnimatePresence>
        {ripples.map(r => (
          <motion.div
            key={`r2-${r.id}`}
            className="absolute rounded-full pointer-events-none border"
            style={{
              left: `${r.x}%`,
              top: `${r.y}%`,
              transform: "translate(-50%, -50%)",
              borderColor: "hsla(280, 60%, 70%, 0.3)",
              width: 10,
              height: 10,
            }}
            initial={{ scale: 0.1, opacity: 0.5 }}
            animate={{ scale: 12, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3.5, ease: "easeOut", delay: 0.3 }}
          />
        ))}
      </AnimatePresence>

      {/* Messages */}
      <div className="relative z-10 text-center space-y-5 px-8 pointer-events-none">
        {MESSAGES.map((m, i) => (
          <AnimatePresence key={i}>
            {visibleMessages.includes(i) && !finalPhase && (
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: i === 2 ? 1 : 0.75, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
                className={`font-display italic ${
                  i === 2
                    ? "text-2xl md:text-4xl text-glow-warm"
                    : "text-lg md:text-2xl text-foreground/70"
                }`}
                style={i === 2 ? { textShadow: "0 0 25px hsla(350, 60%, 72%, 0.4)" } : {}}
              >
                {m.text}
              </motion.p>
            )}
          </AnimatePresence>
        ))}

        <AnimatePresence>
          {finalPhase && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 2.2 }}
              className="space-y-4"
            >
              <p
                className="font-display text-2xl md:text-4xl text-glow-pink italic"
                style={{ textShadow: "0 0 35px hsla(320, 80%, 75%, 0.6)" }}
              >
                You've rippled through my life, Erivan.
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.75 }}
                transition={{ delay: 1.5, duration: 1.5 }}
                className="font-display text-lg md:text-2xl text-foreground/65 italic"
              >
                In the best possible way. 🌊
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tap hint */}
      {phase >= 1 && !finalPhase && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ delay: 2, duration: 2 }}
          className="absolute bottom-6 font-body text-xs tracking-widest text-muted-foreground pointer-events-none"
        >
          tap anywhere to make ripples
        </motion.p>
      )}
    </div>
  );
};
