import { motion, AnimatePresence } from "framer-motion";

import { useEffect, useState } from "react";

interface Props { onComplete: () => void; }

const STATIONS = [
  { freq: "88.3", name: "static", content: "kssshhh..." , isStatic: true },
  { freq: "91.7", name: "static", content: "ksshh—" , isStatic: true },
  { freq: "96.1", name: "YOU FM", content: "this one's for someone special tonight", isStatic: false, hue: 320 },
  { freq: "96.1", name: "YOU FM", content: "someone who doesn't realise how rare they are", isStatic: false, hue: 280 },
  { freq: "96.1", name: "YOU FM", content: "someone called Erivan.", isStatic: false, hue: 40 },
  { freq: "96.1", name: "YOU FM", content: "if you're listening, this is for you. 💛", isStatic: false, hue: 350 },
];

export const SceneRadioStation = ({ onComplete }: Props) => {
  const [stationIdx, setStationIdx] = useState(0);
  const [phase, setPhase] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [freqVal, setFreqVal] = useState(88.3);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => { setScanning(true); }, 1500),
      setTimeout(() => { setStationIdx(1); setFreqVal(91.7); }, 2800),
      setTimeout(() => { setStationIdx(2); setFreqVal(96.1); setScanning(false); }, 4200),
      setTimeout(() => setStationIdx(3), 7000),
      setTimeout(() => setStationIdx(4), 10000),
      setTimeout(() => setStationIdx(5), 13000),
      setTimeout(() => setPhase(2), 16500),
      setTimeout(() => onComplete(), 21000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const station = STATIONS[Math.min(stationIdx, STATIONS.length - 1)];
  const isLocked = !station.isStatic;

  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-6">
      <AnimatePresence>
        {phase >= 1 && phase < 2 && (
          <motion.div
            key="radio"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="w-full max-w-xs space-y-4"
          >
            {/* Radio body */}
            <div
              className="rounded-2xl p-5 space-y-4"
              style={{
                background: "linear-gradient(145deg, hsla(260,25%,14%,1), hsla(260,25%,10%,1))",
                border: "1px solid hsla(260,25%,25%,0.5)",
                boxShadow: "0 15px 40px hsla(0,0%,0%,0.4), inset 0 1px 0 hsla(260,25%,30%,0.3)",
              }}
            >
              {/* Display */}
              <div
                className="rounded-lg px-4 py-3 space-y-1"
                style={{
                  background: "hsla(160,40%,8%,1)",
                  border: "1px solid hsla(160,30%,20%,0.4)",
                  boxShadow: "inset 0 2px 8px hsla(0,0%,0%,0.4)",
                }}
              >
                {/* Frequency */}
                <div className="flex items-baseline justify-between">
                  <motion.span
                    className="font-body text-2xl font-bold"
                    style={{ color: "hsla(160,70%,55%,0.9)", fontVariantNumeric: "tabular-nums" }}
                    animate={{ opacity: scanning ? [1, 0.3, 1, 0.5, 1] : 1 }}
                    transition={{ duration: 0.5, repeat: scanning ? Infinity : 0 }}
                  >
                    {freqVal.toFixed(1)}
                  </motion.span>
                  <span className="font-body text-xs text-foreground/30 uppercase tracking-widest">FM</span>
                </div>
                {/* Station name */}
                <motion.p
                  key={stationIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="font-body text-xs uppercase tracking-[0.2em]"
                  style={{ color: isLocked ? `hsla(${station.hue}, 70%, 65%, 0.8)` : "hsla(160,30%,40%,0.6)" }}
                >
                  {station.name}
                </motion.p>
              </div>

              {/* Tuning bar */}
              <div className="relative h-1 rounded-full overflow-hidden"
                style={{ background: "hsla(260,20%,20%,1)" }}>
                <motion.div
                  className="absolute top-0 left-0 h-full rounded-full"
                  animate={{ width: `${((freqVal - 88) / 12) * 100}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{ background: isLocked ? `hsla(${station.hue ?? 160},70%,60%,0.8)` : "hsla(160,40%,40%,0.6)" }}
                />
              </div>

              {/* Waveform bars */}
              <div className="flex items-center justify-center gap-[3px] h-8">
                {Array.from({ length: 20 }, (_, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 rounded-full"
                    animate={isLocked ? {
                      height: [
                        8 + Math.abs(Math.sin(i * 0.8)) * 18,
                        4 + Math.abs(Math.sin(i * 0.8 + 1)) * 22,
                        8 + Math.abs(Math.sin(i * 0.8)) * 18,
                      ],
                    } : {
                      height: [4, 4 + Math.random() * 6, 4],
                    }}
                    transition={{ duration: 0.4 + i * 0.03, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      background: isLocked
                        ? `hsla(${station.hue}, 65%, 65%, 0.8)`
                        : "hsla(160,20%,35%,0.4)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Broadcast message */}
            <AnimatePresence mode="wait">
              {isLocked && (
                <motion.div
                  key={stationIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.8 }}
                  className="text-center px-2"
                >
                  <p className="font-display text-lg md:text-2xl text-foreground/85 italic">
                    {station.content}
                  </p>
                </motion.div>
              )}
              {station.isStatic && (
                <motion.p
                  key={`static-${stationIdx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  className="text-center font-body text-sm text-muted-foreground"
                >
                  {station.content}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase >= 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2 }} className="text-center space-y-4 px-8">
            <p className="font-display text-2xl md:text-4xl text-glow-pink italic"
              style={{ textShadow: "0 0 30px hsla(320,80%,75%,0.4)" }}>
              You're always the station I tune into.
            </p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.65 }}
              transition={{ delay: 1.2, duration: 1.5 }} className="font-display text-lg text-foreground/55 italic">
              No signal lost. Ever. 📻
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
