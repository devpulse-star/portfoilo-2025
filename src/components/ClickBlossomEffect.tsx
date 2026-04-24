import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Petal = {
  id: number;
  x: number;
  y: number;
  angle: number;   // radians
  dist: number;    // travel distance px
  rotate: number;  // spin degrees
  scale: number;
  color: string;
};

const COLORS = [
  "hsl(210, 90%, 72%)",
  "hsl(220, 85%, 78%)",
  "hsl(200, 88%, 68%)",
  "hsl(230, 80%, 80%)",
  "hsl(195, 85%, 74%)",
];

let uid = 0;

const PetalSvg = ({ color }: { color: string }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <g transform="translate(12 12)">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-5.5"
          rx="3.2"
          ry="4.8"
          transform={`rotate(${a})`}
          fill={color}
          stroke="hsl(215, 60%, 55%)"
          strokeWidth="0.5"
        />
      ))}
      <circle r="1.3" fill="hsl(48, 95%, 70%)" />
    </g>
  </svg>
);

export const ClickBlossomEffect = () => {
  const [petals, setPetals] = useState<Petal[]>([]);
  const counterRef = useRef(0);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const count = 7;
      const newPetals: Petal[] = Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        return {
          id: ++counterRef.current,
          x: e.clientX,
          y: e.clientY,
          angle,
          dist: 48 + Math.random() * 52,
          rotate: (Math.random() - 0.5) * 540,
          scale: 0.7 + Math.random() * 0.7,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        };
      });
      setPetals((prev) => [...prev, ...newPetals]);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  const remove = (id: number) =>
    setPetals((prev) => prev.filter((p) => p.id !== id));

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {petals.map((p) => {
          const tx = Math.cos(p.angle) * p.dist;
          const ty = Math.sin(p.angle) * p.dist - 20; // slight upward bias
          return (
            <motion.div
              key={p.id}
              initial={{ x: p.x - 7, y: p.y - 7, scale: 0, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x - 7 + tx,
                y: p.y - 7 + ty,
                scale: p.scale,
                opacity: 0,
                rotate: p.rotate,
              }}
              exit={{}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() => remove(p.id)}
              style={{ position: "fixed", top: 0, left: 0 }}
            >
              <PetalSvg color={p.color} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
