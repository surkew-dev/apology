import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

// Each block timed by word count — roughly 250ms per word + 3.5s minimum reading buffer
// lockTap is set in Index so she reads every word
const BLOCKS = [
  { text: "Hey, Erivan.", ms: 4000 },
  {
    text: "I know I don't deserve to just show up like this.",
    ms: 8500,
  },
  {
    text: "But I needed you to know something I've been holding for too long.",
    ms: 9000,
  },
  {
    text: "I'm sorry.",
    ms: 5500,
  },
  {
    text: "I'm sorry for the way things ended between us.",
    ms: 8000,
  },
  {
    text: "I was wrong. And I knew it even when I was doing it.",
    ms: 8500,
  },
  {
    text: "That's the part that hurts the most , I had a chance to be better, and I wasn't.",
    ms: 10500,
  },
  {
    text: "I've been thinking about us. A lot.",
    ms: 7000,
  },
  {
    text: "About what we had. About what I threw away.",
    ms: 8000,
  },
  {
    text: "And I know sorry isn't enough. But it's where I have to start.",
    ms: 9000,
  },
  {
    text: "I don't want to pretend nothing happened. I want to fix it.",
    ms: 9000,
  },
  {
    text: "I want us back.",
    ms: 6000,
  },
  {
    text: "Not because I'm lonely. Because you are the person I want, specifically you.",
    ms: 10000,
  },
  {
    text: "So I made this. Every scene is something I wanted to say but couldn't.",
    ms: 9500,
  },
  {
    text: "Please read it all. Even if you're angry. Especially if you're angry.",
    ms: 9000,
  },
];

const FADE_OUT_MS = 600;
const GAP_MS = 500;

export const SceneOpeningLetter = ({ onComplete }: Props) => {
  const [blockIdx, setBlockIdx] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const show = (idx: number) => {
      if (cancelled) return;

      if (idx >= BLOCKS.length) {
        setVisible(false);
        timers.push(
          setTimeout(() => {
            if (!cancelled) setDone(true);
          }, FADE_OUT_MS + 400)
        );
        return;
      }

      setBlockIdx(idx);
      setVisible(true);

      timers.push(
        setTimeout(() => {
          if (cancelled) return;
          setVisible(false);

          timers.push(setTimeout(() => show(idx + 1), GAP_MS));
        }, BLOCKS[idx].ms)
      );
    };

    timers.push(setTimeout(() => show(0), 1000));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (!done) return;

    const t = setTimeout(() => onComplete(), 2000);
    return () => clearTimeout(t);
  }, [done, onComplete]);

  const progress = blockIdx < 0 ? 0 : (blockIdx + 1) / BLOCKS.length;
  const isFirst = blockIdx === 0;
  const isLast = blockIdx === BLOCKS.length - 1;

  return (
    <div className="relative flex flex-col items-center justify-center h-full w-full overflow-hidden">
      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 40%, hsla(260,40%,4%,0.55) 100%)",
        }}
      />

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-px opacity-40">
        <motion.div
          className="h-full"
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            background:
              "linear-gradient(90deg, hsla(320,60%,65%,0.6), hsla(280,55%,65%,0.4))",
          }}
        />
      </div>

      {/* Counter */}
      {blockIdx >= 0 && !done && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.18 }}
          transition={{ duration: 1 }}
          className="absolute top-6 right-6 font-body text-xs text-foreground/20 tabular-nums pointer-events-none"
        >
          {blockIdx + 1}&nbsp;/&nbsp;{BLOCKS.length}
        </motion.p>
      )}

      {/* Text */}
      <div className="relative z-10 w-full max-w-lg px-8 text-center">
        <AnimatePresence mode="wait">
          {!done && blockIdx >= 0 && (
            <motion.p
              key={blockIdx}
              initial={{ opacity: 0, y: 14, filter: "blur(5px)" }}
              animate={{
                opacity: visible ? 1 : 0,
                y: visible ? 0 : -10,
                filter: visible ? "blur(0px)" : "blur(4px)",
              }}
              transition={{
                opacity: { duration: visible ? 1.1 : 0.5 },
                y: { duration: visible ? 1.1 : 0.5, ease: "easeOut" },
                filter: { duration: visible ? 1.1 : 0.5 },
              }}
              className={`font-display italic leading-relaxed ${
                isFirst
                  ? "text-3xl md:text-5xl text-foreground/65"
                  : isLast
                  ? "text-2xl md:text-4xl text-glow-warm"
                  : "text-xl md:text-3xl text-foreground/85"
              }`}
              style={
                isLast
                  ? { textShadow: "0 0 30px hsla(350,60%,72%,0.4)" }
                  : {}
              }
            >
              {BLOCKS[blockIdx].text}
            </motion.p>
          )}

          {done && (
            <motion.p
              key="done"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ duration: 2 }}
              className="font-display text-base text-foreground/30 italic"
            >
              …
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
