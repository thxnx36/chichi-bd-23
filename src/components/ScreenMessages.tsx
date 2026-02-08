"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const MESSAGES: string[] = [
  "Today is a special day babe 💕",
  "9th of February 2026",
  "You've grown so much since 2025",
  "I'm so proud of you",git branch -M main
  "I love you so much",
  "Happy Birthday babe💕",
];

const DURATION_SHOW = 2800;
const DURATION_FADE = 800;

export default function ScreenMessages({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"in" | "hold" | "out">("in");

  useEffect(() => {
    if (phase === "in") {
      const t = setTimeout(() => setPhase("hold"), DURATION_FADE);
      return () => clearTimeout(t);
    }
    if (phase === "hold") {
      const t = setTimeout(() => setPhase("out"), DURATION_SHOW - DURATION_FADE);
      return () => clearTimeout(t);
    }
    if (phase === "out") {
      const t = setTimeout(() => {
        if (index >= MESSAGES.length - 1) {
          onComplete();
          return;
        }
        setIndex((i) => i + 1);
        setPhase("in");
      }, DURATION_FADE);
      return () => clearTimeout(t);
    }
  }, [index, phase, onComplete]);

  return (
    <motion.div
      key="messages"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-cream/85 via-pink-50/85 to-sky-100/85"
    >
      <div className="min-h-[120px] flex items-center justify-center">
        <motion.p
          key={index}
          className="text-center text-xl md:text-2xl text-pink-600 font-medium max-w-[320px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: phase === "in" || phase === "hold" ? 1 : 0,
            y: phase === "in" || phase === "hold" ? 0 : -16,
          }}
          transition={{
            duration: DURATION_FADE / 1000,
            ease: "easeInOut",
          }}
        >
          {MESSAGES[index]}
        </motion.p>
      </div>
    </motion.div>
  );
}
