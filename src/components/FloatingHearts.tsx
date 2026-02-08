"use client";

import { useMemo } from "react";

const HEART = "❤️";
const COUNT = 18;

const positions = [
  { left: "5%", top: "10%", size: 24, delay: 0 },
  { left: "15%", top: "25%", size: 20, delay: 0.5 },
  { left: "8%", top: "45%", size: 28, delay: 1 },
  { left: "22%", top: "15%", size: 18, delay: 1.5 },
  { left: "25%", top: "60%", size: 22, delay: 0.2 },
  { left: "75%", top: "12%", size: 26, delay: 0.8 },
  { left: "85%", top: "30%", size: 20, delay: 1.2 },
  { left: "78%", top: "55%", size: 24, delay: 0.4 },
  { left: "92%", top: "70%", size: 18, delay: 1.8 },
  { left: "50%", top: "8%", size: 20, delay: 0.3 },
  { left: "55%", top: "85%", size: 22, delay: 1.1 },
  { left: "35%", top: "35%", size: 16, delay: 0.6 },
  { left: "65%", top: "42%", size: 20, delay: 1.4 },
  { left: "40%", top: "75%", size: 24, delay: 0.9 },
  { left: "60%", top: "22%", size: 18, delay: 1.6 },
  { left: "12%", top: "78%", size: 22, delay: 0.7 },
  { left: "88%", top: "48%", size: 20, delay: 1.3 },
  { left: "45%", top: "52%", size: 16, delay: 0.5 },
];

export default function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        ...positions[i % positions.length],
        id: i,
        duration: 5 + (i % 3),
        delay: (i * 0.2) % 2,
      })),
    []
  );

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden
    >
      {hearts.map(({ id, left, top, size, duration, delay }) => (
        <div
          key={id}
          className="floating-heart absolute text-pink-400"
          style={{
            left,
            top,
            width: size,
            height: size,
            fontSize: size,
            lineHeight: 1,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        >
          {HEART}
        </div>
      ))}
    </div>
  );
}
