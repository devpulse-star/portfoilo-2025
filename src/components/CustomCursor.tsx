import { useEffect, useState, useRef, useCallback } from "react";

interface TrailPetal {
  x: number;
  y: number;
  id: number;
  sz: number;
  vx: number;
  vy: number;
  rot: number;
}

const CustomCursor = () => {
  // ── cursor position & angle ──────────────────────────────────────────────
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [angle, setAngle] = useState(0);
  const prevPos = useRef({ x: -100, y: -100 });

  // ── trailing petals ──────────────────────────────────────────────────────
  const [trail, setTrail] = useState<TrailPetal[]>([]);
  const lastSpawn = useRef(0);
  const idRef = useRef(0);

  const onMove = useCallback((e: MouseEvent) => {
    const nx = e.clientX;
    const ny = e.clientY;

    // compute movement angle for cursor leaf orientation
    const dx = nx - prevPos.current.x;
    const dy = ny - prevPos.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 1) {
      setAngle(Math.atan2(dy, dx) * (180 / Math.PI) + 90);
    }
    prevPos.current = { x: nx, y: ny };
    setPos({ x: nx, y: ny });

    // spawn trail petals
    const now = Date.now();
    if (now - lastSpawn.current > 90) {
      lastSpawn.current = now;
      setTrail((prev) => [
        ...prev.slice(-10),
        {
          x: nx + (Math.random() - 0.5) * 14,
          y: ny,
          id: idRef.current++,
          sz: 5 + Math.random() * 5,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -0.6 - Math.random() * 0.8,
          rot: Math.random() * 360,
        },
      ]);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [onMove]);

  // animate trail petals
  useEffect(() => {
    const id = setInterval(() => {
      setTrail((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.025,
            vx: p.vx + (Math.random() - 0.5) * 0.08,
            rot: p.rot + 3,
            sz: p.sz * 0.975,
          }))
          .filter((p) => p.sz > 0.8 && p.y < window.innerHeight + 60)
      );
    }, 30);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* ── Custom leaf cursor ─────────────────────────────────────────── */}
      <div
        className="pointer-events-none fixed z-[10000]"
        style={{
          left: pos.x,
          top: pos.y,
          transform: `translate(-50%, -50%) rotate(${angle}deg)`,
          willChange: "transform",
        }}
        aria-hidden="true"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          {/* Single flower-leaf petal: a tall ellipse with a pointed tip */}
          <ellipse
            cx="14"
            cy="14"
            rx="6"
            ry="11"
            fill="hsla(345, 72%, 80%, 0.92)"
            stroke="hsl(345, 55%, 62%)"
            strokeWidth="1"
          />
          {/* Vein line down the center */}
          <line
            x1="14" y1="4"
            x2="14" y2="24"
            stroke="hsl(345, 45%, 68%)"
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          {/* Small center dot */}
          <circle cx="14" cy="14" r="1.5" fill="hsl(48, 90%, 65%)" />
        </svg>
      </div>

      {/* ── Trailing petals ────────────────────────────────────────────── */}
      <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
        {trail.map((p) => {
          const scale = p.sz / 8;
          const opacity = Math.min(0.85, p.sz / 5);
          return (
            <svg
              key={p.id}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              className="absolute"
              style={{
                left: p.x - 10,
                top: p.y - 10,
                transform: `rotate(${p.rot}deg) scale(${scale})`,
                opacity,
              }}
            >
              <g transform="translate(12 12)">
                {[0, 72, 144, 216, 288].map((a) => (
                  <ellipse
                    key={a}
                    cx="0" cy="-5.5" rx="3.2" ry="4.8"
                    transform={`rotate(${a})`}
                    fill="hsla(345, 70%, 86%, 0.85)"
                    stroke="hsla(345, 55%, 70%, 0.7)"
                    strokeWidth="0.5"
                  />
                ))}
                <circle r="1.3" fill="hsla(48, 95%, 70%, 0.9)" />
              </g>
            </svg>
          );
        })}
      </div>
    </>
  );
};

export default CustomCursor;
