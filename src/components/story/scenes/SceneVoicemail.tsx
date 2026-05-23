import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

// Long-distance voicemail — the kind you record and delete 3 times before sending
const transcript = [
  "Hey.", "So.", "I", "recorded", "this",
  "three", "times.", "deleted", "it", "twice.",
  "But", "here", "I", "am.", "Again.",
  "I", "just", "wanted", "you", "to",
  "hear", "my", "voice", "say", "it:",
  "I'm", "sorry.", "For", "real.",
  "And", "I", "miss", "you.",
  "Even", "though", "we've", "never",
  "actually", "been", "in", "the",
  "same", "room.", "I", "miss", "you.",
  "Okay.", "Bye.", "🎙️",
];

export const SceneVoicemail = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const totalDuration = transcript.length * 380;

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => {
      setPhase(2);
      setPlaying(true);
      intervalRef.current = setInterval(() => {
        setWordCount(p => Math.min(p + 1, transcript.length));
      }, 380);
      const start = Date.now();
      progressRef.current = setInterval(() => {
        setPlayProgress(Math.min((Date.now() - start) / totalDuration, 1));
      }, 50);
      setTimeout(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        if (progressRef.current) clearInterval(progressRef.current);
        setPlaying(false); setPlayProgress(1);
      }, totalDuration);
    }, 3000);
    const t3 = setTimeout(() => setPhase(3), 3000 + totalDuration + 1000);
    const t4 = setTimeout(() => onComplete(), 3000 + totalDuration + 5000);
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [onComplete]);

  return (
    <div className="flex items-center justify-center h-full w-full px-4">
      <div className="w-full max-w-sm rounded-2xl overflow-hidden"
        style={{ background: "hsla(260,25%,12%,0.9)", border: "1px solid hsla(260,30%,25%,0.4)" }}>
        <div className="px-5 py-4 border-b" style={{ borderColor: "hsla(260,30%,20%,0.4)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-base"
              style={{ background: "hsla(320,40%,25%,0.6)" }}>🎙️</div>
            <div>
              <p className="font-display text-sm text-foreground/80 italic">Voice Message</p>
              <p className="font-body text-xs text-foreground/35">sent when I finally had the courage</p>
            </div>
          </div>
        </div>

        <div className="px-5 py-4 space-y-4">
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
                className="flex items-center gap-3">
                <motion.div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                  style={{ background: playing ? "hsla(320,50%,40%,0.6)" : "hsla(260,30%,25%,0.5)" }}
                  animate={{ scale: playing ? [1, 1.05, 1] : 1 }}
                  transition={{ repeat: playing ? Infinity : 0, duration: 1 }}>
                  {playing ? "▶" : "⏸"}
                </motion.div>
                <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "hsla(260,30%,20%,0.8)" }}>
                  <motion.div className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, hsla(320,60%,55%,0.8), hsla(280,55%,55%,0.6))" }}
                    animate={{ width: `${playProgress * 100}%` }}
                    transition={{ duration: 0.1 }} />
                </div>
                <span className="font-body text-xs text-foreground/35 tabular-nums">
                  {Math.floor(transcript.length * 0.38 / 60)}:{String(Math.floor(transcript.length * 0.38 % 60)).padStart(2, '0')}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {phase >= 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
              className="font-display text-sm md:text-base italic text-foreground/75 leading-relaxed min-h-[80px]">
              {transcript.slice(0, wordCount).join(" ")}
              {playing && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.7 }}>|</motion.span>}
            </motion.div>
          )}
        </div>

        {phase >= 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}
            className="px-5 pb-4">
            <p className="font-display text-base italic text-foreground/45 text-center">
              read 🩵
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
