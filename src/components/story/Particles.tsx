import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  hue: number;
}

export const Particles = ({ count = 30, intensity = 1 }: { count?: number; intensity?: number }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 10,
        hue: [320, 280, 220, 40][Math.floor(Math.random() * 4)],
      }))
    );
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: "-10px",
            width: p.size * intensity,
            height: p.size * intensity,
            background: `hsla(${p.hue}, 80%, 75%, ${0.4 * intensity})`,
            boxShadow: `0 0 ${p.size * 3}px hsla(${p.hue}, 80%, 75%, ${0.3 * intensity})`,
            animation: `float-particle ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};
