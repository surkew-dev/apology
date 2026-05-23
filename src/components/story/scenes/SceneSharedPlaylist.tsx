import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const TRACKS = [
  { title: "3 AM thoughts", artist: "featuring: you, obviously", duration: "∞", hue: 320 },
  { title: "The Way You Said That Thing", artist: "on repeat since forever", duration: "4:17", hue: 280 },
  { title: "Comfortable Silence", artist: "our collab", duration: "2:03", hue: 220 },
  { title: "That One Conversation", artist: "still think about it", duration: "1:47:22", hue: 40 },
  { title: "Missing You (Again)", artist: "B-side", duration: "every night", hue: 350 },
];

export const SceneSharedPlaylist = ({ onComplete }: Props) => {
  const [visible, setVisible] = useState<number[]>([]);
  const [playing, setPlaying] = useState<number | null>(null);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 400),
      ...TRACKS.map((_, i) =>
        setTimeout(() => setVisible(p => [...p, i]), 1000 + i * 1400)
      ),
      setTimeout(() => setPlaying(3), 1000 + TRACKS.length * 1400 + 400),
      setTimeout(() => setPhase(2), 1000 + TRACKS.length * 1400 + 5000),
      setTimeout(() => onComplete(), 1000 + TRACKS.length * 1400 + 10000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    if (playing === null) return;
    let p = 0;
    const interval = setInterval(() => {
      p += 1.8;
      setProgress(Math.min(p, 100));
      if (p >= 100) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, [playing]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }} transition={{ duration: 1 }}
            className="w-full max-w-sm space-y-3"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-1 mb-4">
              <div>
                <p className="font-body text-xs text-muted-foreground uppercase tracking-[0.25em]">playlist</p>
                <p className="font-display text-xl text-foreground/85 italic">Songs That Remind Me of You</p>
              </div>
              <span className="text-2xl">🎧</span>
            </div>

            {/* Tracks */}
            <div className="space-y-1">
              {TRACKS.map((track, i) => (
                <AnimatePresence key={i}>
                  {visible.includes(i) && (
                    <motion.div
                      initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                      style={{
                        background: playing === i
                          ? `hsla(${track.hue}, 40%, 20%, 0.4)`
                          : "hsla(260,20%,14%,0.5)",
                        border: playing === i
                          ? `1px solid hsla(${track.hue}, 50%, 45%, 0.35)`
                          : "1px solid transparent",
                      }}
                    >
                      {/* Track number / playing indicator */}
                      <div className="w-5 text-center flex-shrink-0">
                        {playing === i ? (
                          <motion.div className="flex gap-0.5 items-end h-4 justify-center">
                            {[0, 1, 2].map(b => (
                              <motion.div key={b} className="w-1 rounded-sm"
                                style={{ background: `hsla(${track.hue}, 65%, 65%, 0.9)` }}
                                animate={{ height: [4, 12, 6, 14, 4] }}
                                transition={{ duration: 0.8, delay: b * 0.15, repeat: Infinity }} />
                            ))}
                          </motion.div>
                        ) : (
                          <span className="font-body text-xs text-muted-foreground">{i + 1}</span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className={`font-display text-sm truncate ${playing === i ? "italic" : "italic"}`}
                          style={{ color: playing === i ? `hsla(${track.hue}, 70%, 72%, 1)` : "hsla(0,0%,80%,0.75)" }}>
                          {track.title}
                        </p>
                        <p className="font-body text-xs text-muted-foreground/60 truncate">{track.artist}</p>
                        {playing === i && (
                          <motion.div className="mt-1 h-0.5 rounded-full overflow-hidden"
                            style={{ background: "hsla(260,20%,30%,0.5)" }}>
                            <div className="h-full rounded-full transition-all duration-100"
                              style={{
                                width: `${progress}%`,
                                background: `hsla(${track.hue}, 65%, 65%, 0.8)`,
                              }} />
                          </motion.div>
                        )}
                      </div>
                      <span className="font-body text-xs text-muted-foreground/40 flex-shrink-0">{track.duration}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8">
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
              Every song sends me back to you.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="font-display text-lg text-foreground/55 italic">
              The playlist never ends. 🎵
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
