import { useEffect, useRef } from "react";

export const CursorGlow = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent | TouchEvent) => {
      if (!ref.current) return;
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      const y = "touches" in e ? e.touches[0].clientY : e.clientY;
      ref.current.style.left = `${x}px`;
      ref.current.style.top = `${y}px`;
    };
    window.addEventListener("mousemove", handler);
    window.addEventListener("touchmove", handler);
    return () => {
      window.removeEventListener("mousemove", handler);
      window.removeEventListener("touchmove", handler);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" />;
};
