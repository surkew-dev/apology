import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

// Long-distance version: things typed in chat drafts but never sent
const MOMENTS = [
  { trying: "hey, I think about you sometimes", real: "I think about you literally every day and I hate that I let things go wrong." },
  { trying: "I'm sorry things got weird", real: "I'm sorry I hurt you. I knew I was doing it and I didn't stop." },
  { trying: "I miss talking to you", real: "You were the best part of my day. I want that back so badly it hurts." },
];

export const SceneIfICouldSay = ({ onComplete }: Props) => {
  const [idx, setIdx] = useState(0);
  const [typedTrying, setTypedTrying] = useState(0);
  const [showReal, setShowReal] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 600),
    ];
    let t = 1800;
    MOMENTS.forEach((m, i) => {
      timers.push(setTimeout(() => { setIdx(i); setTypedTrying(0); setShowReal(false); }, t));
      t += 200;
      m.trying.split("").forEach((_, ci) => {
        timers.push(setTimeout(() => setTypedTrying(ci + 1), t + ci * 42));
      });
      t += m.trying.length * 42 + 800;
      timers.push(setTimeout(() => setShowReal(true), t));
      t += 3500;
    });
    timers.push(setTimeout(() => setPhase(2), t + 500));
    timers.push(setTimeout(() => onComplete(), t + 5000));
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-8 gap-6">
      <AnimatePresence>
        {phase >= 1 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="font-display text-sm text-foreground/35 italic text-center">
            what I typed vs. what I actually meant:
          </motion.p>
        )}
      </AnimatePresence>

      <div className="w-full max-w-md space-y-5">
        {/* Draft message — what I typed */}
        <div className="rounded-xl px-4 py-3"
          style={{ background: "hsla(260,25%,12%,0.7)", border: "1px solid hsla(260,30%,22%,0.3)" }}>
          <p className="font-body text-xs text-foreground/30 mb-1 italic">typed in the chat box:</p>
          <p className="font-display text-base md:text-xl italic text-foreground/65 min-h-[1.8em]">
            {MOMENTS[idx].trying.slice(0, typedTrying)}
            {typedTrying < MOMENTS[idx].trying.length && (
              <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.6 }}
                className="inline-block w-0.5 h-5 bg-foreground/50 ml-0.5 align-middle" />
            )}
          </p>
        </div>

        {/* What I actually meant */}
        <AnimatePresence>
          {showReal && (
            <motion.div initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }} transition={{ duration: 1 }}
              className="rounded-xl px-4 py-3"
              style={{ background: "linear-gradient(135deg, hsla(320,30%,18%,0.6), hsla(280,30%,18%,0.6))",
                border: "1px solid hsla(320,40%,35%,0.3)" }}>
              <p className="font-body text-xs text-foreground/30 mb-1 italic">what I actually meant:</p>
              <p className="font-display text-base md:text-xl italic text-foreground/88 leading-relaxed"
                style={{ textShadow: "0 0 15px hsla(320,50%,60%,0.2)" }}>
                {MOMENTS[idx].real}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ duration: 2 }}
            className="font-display text-base italic text-foreground/40 text-center">
            distance makes words harder. but not less true. 💌
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};
