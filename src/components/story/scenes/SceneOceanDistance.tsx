import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

export const SceneOceanDistance = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 5000),
      setTimeout(() => setPhase(3), 9500),
      setTimeout(() => setPhase(4), 14000),
      setTimeout(() => onComplete(), 19500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const W = canvas.width, H = canvas.height;
    let t = 0;

    const stars = Array.from({ length: 70 }, () => ({
      x: Math.random() * W, y: Math.random() * H * 0.45,
      r: 0.4 + Math.random() * 1.4, tw: Math.random() * Math.PI * 2,
    }));

    // Wave layers
    const waveLayers = [
      { amp: 18, freq: 0.012, speed: 0.4, yBase: 0.62, alpha: 0.7, hue: 215 },
      { amp: 12, freq: 0.018, speed: 0.6, yBase: 0.65, alpha: 0.55, hue: 220 },
      { amp: 8, freq: 0.025, speed: 0.9, yBase: 0.67, alpha: 0.4, hue: 230 },
    ];

    // Message bottle
    let bottleX = -60;
    let bottleY = 0;

    const drawBottle = (bx: number, by: number, bobAmt: number) => {
      ctx.save();
      ctx.translate(bx, by + bobAmt);
      ctx.rotate(Math.sin(t * 0.8) * 0.18);

      // Bottle body
      ctx.beginPath();
      ctx.roundRect(-7, -18, 14, 28, 4);
      ctx.fillStyle = "rgba(120,200,180,0.75)";
      ctx.fill();
      ctx.strokeStyle = "rgba(100,180,160,0.9)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Bottle neck
      ctx.beginPath();
      ctx.roundRect(-4, -26, 8, 10, 2);
      ctx.fillStyle = "rgba(120,200,180,0.75)";
      ctx.fill();
      ctx.stroke();

      // Cork
      ctx.beginPath();
      ctx.roundRect(-3.5, -29, 7, 5, 1.5);
      ctx.fillStyle = "rgba(200,160,100,0.9)";
      ctx.fill();

      // Rolled paper inside (visible)
      ctx.beginPath();
      ctx.roundRect(-4, -14, 8, 18, 2);
      ctx.fillStyle = "rgba(255,245,220,0.6)";
      ctx.fill();

      // Faint heart on paper
      ctx.beginPath();
      const hx = 0, hy = -4, hs = 4;
      ctx.moveTo(hx, hy + hs * 0.3);
      ctx.bezierCurveTo(hx, hy, hx - hs, hy, hx - hs, hy - hs * 0.3);
      ctx.bezierCurveTo(hx - hs, hy - hs * 0.8, hx, hy - hs * 0.9, hx, hy - hs * 0.4);
      ctx.bezierCurveTo(hx, hy - hs * 0.9, hx + hs, hy - hs * 0.8, hx + hs, hy - hs * 0.3);
      ctx.bezierCurveTo(hx + hs, hy, hx, hy, hx, hy + hs * 0.3);
      ctx.fillStyle = "rgba(220,100,120,0.55)";
      ctx.fill();

      // Glow
      const glow = ctx.createRadialGradient(0, -5, 0, 0, -5, 25);
      glow.addColorStop(0, "rgba(140,220,200,0.25)");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -5, 25, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    // Shore on each side
    const drawShore = (side: "left" | "right", label: string, hue: number) => {
      const sx = side === "left" ? 0 : W * 0.75;
      const sw = W * 0.25;

      // Sand
      const sandGrad = ctx.createLinearGradient(sx, 0, sx + (side === "left" ? sw : -sw), 0);
      sandGrad.addColorStop(0, side === "left" ? `hsla(${hue},40%,22%,0.9)` : "transparent");
      sandGrad.addColorStop(1, side === "left" ? "transparent" : `hsla(${hue},40%,22%,0.9)`);
      ctx.fillStyle = sandGrad;
      ctx.fillRect(sx, H * 0.55, sw, H * 0.45);

      // Shore foam line
      for (let i = 0; i < 5; i++) {
        const fx = side === "left" ? sw - 5 + Math.sin(t * 1.2 + i) * 8 : W * 0.75 + 5 + Math.sin(t * 1.2 + i) * 8;
        const fy = H * 0.58 + i * (H * 0.07) + Math.sin(t + i * 0.8) * 5;
        ctx.beginPath();
        ctx.arc(fx, fy, 4 + Math.sin(t * 2 + i) * 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.12)";
        ctx.fill();
      }

      // Label
      ctx.save();
      ctx.font = `italic ${H * 0.032}px serif`;
      ctx.fillStyle = `hsla(${hue},50%,70%,0.45)`;
      ctx.textAlign = side === "left" ? "left" : "right";
      ctx.fillText(label, side === "left" ? 12 : W - 12, H * 0.78);
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.014;

      // Sky
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
      sky.addColorStop(0, "hsl(225,50%,5%)");
      sky.addColorStop(0.7, "hsl(215,45%,9%)");
      sky.addColorStop(1, "hsl(210,40%,14%)");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Stars
      stars.forEach(s => {
        const a = 0.25 + 0.4 * Math.sin(t * 0.9 + s.tw);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,240,${a})`;
        ctx.fill();
      });

      // Moon reflection on water
      const moonY = H * 0.12;
      ctx.beginPath();
      ctx.arc(W / 2, moonY, 16, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,245,200,0.85)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(W / 2 + 10, moonY - 4, 12, 0, Math.PI * 2);
      ctx.fillStyle = "hsl(225,50%,5%)";
      ctx.fill();

      // Moon shimmer on water
      const shimmer = ctx.createLinearGradient(W / 2 - 30, H * 0.5, W / 2 + 30, H);
      shimmer.addColorStop(0, "rgba(255,245,200,0.07)");
      shimmer.addColorStop(1, "transparent");
      ctx.fillStyle = shimmer;
      ctx.fillRect(W / 2 - 30, H * 0.5, 60, H * 0.5);

      // Ocean body
      ctx.fillStyle = "hsl(215,50%,10%)";
      ctx.fillRect(W * 0.18, H * 0.58, W * 0.64, H * 0.42);

      // Wave layers
      waveLayers.forEach(wl => {
        ctx.beginPath();
        ctx.moveTo(W * 0.18, H * wl.yBase);
        for (let x = W * 0.18; x <= W * 0.82; x += 3) {
          const y = H * wl.yBase + Math.sin(x * wl.freq + t * wl.speed) * wl.amp
                  + Math.sin(x * wl.freq * 1.7 + t * wl.speed * 1.3) * wl.amp * 0.4;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W * 0.82, H);
        ctx.lineTo(W * 0.18, H);
        ctx.closePath();
        ctx.fillStyle = `hsla(${wl.hue},55%,${12 + waveLayers.indexOf(wl) * 3}%,${wl.alpha})`;
        ctx.fill();
      });

      // Shores
      drawShore("left", "me", 280);
      drawShore("right", "Zakho ♥", 140);

      // Bottle travels across
      bottleX = W * 0.18 + ((t * 0.025) % 1) * W * 0.64;
      bottleY = H * 0.635 + Math.sin(bottleX * 0.015 + t * 0.35) * 14;
      const bobAmt = Math.sin(t * 1.8) * 5;
      drawBottle(bottleX, bottleY, bobAmt);

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="relative z-10 pointer-events-none text-center px-8 mt-48 md:mt-60">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-base md:text-xl text-foreground/45 italic">
              there's an ocean between us. literally.
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.8, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-2xl text-foreground/70 italic leading-relaxed">
              so I put everything I wanted to say<br/>
              into a bottle.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.9, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl italic"
              style={{ color: "hsla(140,65%,78%,1)", textShadow: "0 0 25px hsla(140,65%,60%,0.4)" }}>
              and trusted the current.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-xl md:text-2xl italic text-foreground/70 leading-relaxed">
              this whole website is that bottle.<br/>
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 1.5, duration: 2 }}
                className="text-base text-foreground/40">
                I hope it reaches you. 🌊
              </motion.span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
