import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface Props { onComplete: () => void; }

export const SceneGreenEyes = ({ onComplete }: Props) => {
  const [phase, setPhase] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 4000),
      setTimeout(() => setPhase(3), 8000),
      setTimeout(() => setPhase(4), 12500),
      setTimeout(() => onComplete(), 18000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  useEffect(() => {
    const move = (e: MouseEvent | TouchEvent) => {
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      const y = "touches" in e ? e.touches[0].clientY : e.clientY;
      mouseRef.current = { x: x / window.innerWidth, y: y / window.innerHeight };
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("touchmove", move);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("touchmove", move); };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2;
    let t = 0;

    // Iris detail particles
    const irisParticles = Array.from({ length: 120 }, (_, i) => {
      const angle = (i / 120) * Math.PI * 2;
      const radius = 40 + Math.random() * 55;
      return {
        angle, radius,
        speed: (Math.random() - 0.5) * 0.002,
        brightness: 0.3 + Math.random() * 0.7,
        size: Math.random() * 2.5 + 0.5,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.012;

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Background — deep dark
      ctx.fillStyle = "#08030f";
      ctx.fillRect(0, 0, W, H);

      // Soft ambient glow behind eye
      const bgGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 220);
      bgGlow.addColorStop(0, "rgba(0,120,60,0.08)");
      bgGlow.addColorStop(0.5, "rgba(0,80,40,0.04)");
      bgGlow.addColorStop(1, "transparent");
      ctx.fillStyle = bgGlow;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 220, 160, 0, 0, Math.PI * 2);
      ctx.fill();

      // === EYE SHAPE ===
      const eyeW = 130, eyeH = 68;
      ctx.save();
      ctx.beginPath();
      // Eye outline — almond shape
      ctx.moveTo(cx - eyeW, cy);
      ctx.bezierCurveTo(cx - eyeW * 0.5, cy - eyeH * 1.4, cx + eyeW * 0.5, cy - eyeH * 1.4, cx + eyeW, cy);
      ctx.bezierCurveTo(cx + eyeW * 0.5, cy + eyeH * 1.3, cx - eyeW * 0.5, cy + eyeH * 1.3, cx - eyeW, cy);
      ctx.closePath();
      ctx.clip();

      // Sclera (white)
      const scleraGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, eyeW);
      scleraGrad.addColorStop(0, "#e8f0ea");
      scleraGrad.addColorStop(0.7, "#d0ddd2");
      scleraGrad.addColorStop(1, "#b8c8ba");
      ctx.fillStyle = scleraGrad;
      ctx.fill();

      // IRIS — layered green
      const irisR = 58;
      const pupilShiftX = (mx - 0.5) * 12;
      const pupilShiftY = (my - 0.5) * 8;
      const irisCx = cx + pupilShiftX;
      const irisCy = cy + pupilShiftY;

      const irisGrad = ctx.createRadialGradient(irisCx, irisCy, 0, irisCx, irisCy, irisR);
      irisGrad.addColorStop(0, "#1a4a1f");
      irisGrad.addColorStop(0.25, "#2d7a35");
      irisGrad.addColorStop(0.5, "#3daa45");
      irisGrad.addColorStop(0.7, "#4aba52");
      irisGrad.addColorStop(0.85, "#2d7030");
      irisGrad.addColorStop(1, "#1a3d1e");
      ctx.beginPath();
      ctx.arc(irisCx, irisCy, irisR, 0, Math.PI * 2);
      ctx.fillStyle = irisGrad;
      ctx.fill();

      // Iris fiber texture
      irisParticles.forEach(p => {
        p.angle += p.speed;
        const px = irisCx + Math.cos(p.angle) * p.radius * 0.9;
        const py = irisCy + Math.sin(p.angle) * p.radius * 0.9;
        const dist = Math.sqrt((px - irisCx) ** 2 + (py - irisCy) ** 2);
        if (dist > irisR * 0.95) return;
        ctx.beginPath();
        ctx.moveTo(irisCx + Math.cos(p.angle) * 8, irisCy + Math.sin(p.angle) * 8);
        ctx.lineTo(px, py);
        ctx.strokeStyle = `rgba(${80 + p.brightness * 80}, ${180 + p.brightness * 60}, ${80 + p.brightness * 40}, ${p.brightness * 0.35})`;
        ctx.lineWidth = p.size * 0.4;
        ctx.stroke();
      });

      // Limbal ring
      ctx.beginPath();
      ctx.arc(irisCx, irisCy, irisR, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(10,30,12,0.8)";
      ctx.lineWidth = 4;
      ctx.stroke();

      // PUPIL — dilates slightly
      const pupilR = 20 + Math.sin(t * 0.5) * 2;
      const pupilGrad = ctx.createRadialGradient(irisCx - 3, irisCy - 3, 0, irisCx, irisCy, pupilR);
      pupilGrad.addColorStop(0, "#1a0a00");
      pupilGrad.addColorStop(1, "#000000");
      ctx.beginPath();
      ctx.arc(irisCx, irisCy, pupilR, 0, Math.PI * 2);
      ctx.fillStyle = pupilGrad;
      ctx.fill();

      // Catchlight (light reflection)
      ctx.beginPath();
      ctx.ellipse(irisCx - 10, irisCy - 14, 7, 10, -0.4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(irisCx + 12, irisCy - 8, 3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.fill();

      ctx.restore();

      // Eyelid shadow top
      const topLid = ctx.createLinearGradient(0, cy - eyeH * 1.4, 0, cy - eyeH * 0.5);
      topLid.addColorStop(0, "rgba(8,3,15,0.9)");
      topLid.addColorStop(1, "transparent");
      ctx.fillStyle = topLid;
      ctx.fillRect(cx - eyeW, cy - eyeH * 1.5, eyeW * 2, eyeH);

      // Eyelid shadow bottom
      const botLid = ctx.createLinearGradient(0, cy + eyeH * 0.5, 0, cy + eyeH * 1.4);
      botLid.addColorStop(0, "transparent");
      botLid.addColorStop(1, "rgba(8,3,15,0.9)");
      ctx.fillStyle = botLid;
      ctx.fillRect(cx - eyeW, cy + eyeH * 0.4, eyeW * 2, eyeH);

      // Eyelashes top — simple strokes
      for (let i = -5; i <= 5; i++) {
        const lx = cx + i * 22;
        const angle = -Math.PI / 2 + i * 0.08;
        ctx.beginPath();
        ctx.moveTo(lx, cy - eyeH * 0.85);
        ctx.lineTo(lx + Math.cos(angle) * 18, cy - eyeH * 0.85 + Math.sin(angle) * -22);
        ctx.strokeStyle = "rgba(20,10,30,0.9)";
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Animated green sparkle dots around iris
      for (let i = 0; i < 6; i++) {
        const sa = t * 0.4 + (i / 6) * Math.PI * 2;
        const sr = irisR + 8 + Math.sin(t * 1.5 + i) * 4;
        const sx = irisCx + Math.cos(sa) * sr;
        const sy = irisCy + Math.sin(sa) * sr;
        const alpha = 0.3 + 0.4 * Math.sin(t * 2 + i * 1.3);
        ctx.beginPath();
        ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(100,230,120,${alpha})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className="relative flex items-center justify-center h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 text-center px-8 pointer-events-none mt-64 md:mt-72">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p key="p1"
              initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-lg md:text-2xl text-foreground/50 italic">
              move your cursor… the eye follows you
            </motion.p>
          )}
          {phase === 2 && (
            <motion.p key="p2"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-3xl italic"
              style={{ color: "hsla(140,60%,78%,1)", textShadow: "0 0 30px hsla(140,70%,55%,0.5)" }}>
              green.
            </motion.p>
          )}
          {phase === 3 && (
            <motion.p key="p3"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="font-display text-xl md:text-2xl text-foreground/80 italic leading-relaxed">
              not the kind you describe with a single word <br/>
              the kind that has its own weather inside it.
            </motion.p>
          )}
          {phase >= 4 && (
            <motion.p key="p4"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2 }}
              className="font-display text-2xl md:text-3xl italic"
              style={{ color: "hsla(140,65%,72%,1)", textShadow: "0 0 25px hsla(140,70%,55%,0.4)" }}>
              I got lost in them once. I want to again. 💚
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
