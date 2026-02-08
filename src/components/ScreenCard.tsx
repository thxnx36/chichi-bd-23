"use client";

import { motion } from "framer-motion";

const CARD_HEARTS = [
  { left: "8%", top: "12%", size: 22 }, { left: "88%", top: "15%", size: 20 },
  { left: "12%", top: "40%", size: 26 }, { left: "82%", top: "38%", size: 24 },
  { left: "5%", top: "70%", size: 20 }, { left: "90%", top: "72%", size: 22 },
  { left: "48%", top: "8%", size: 18 }, { left: "52%", top: "88%", size: 24 },
  { left: "28%", top: "28%", size: 20 }, { left: "70%", top: "58%", size: 22 },
];

const CARD_TEXT = [
  "เบบี๋ของพี่ 23 ขวบแล้วน้า",
  "วันเกิดปีนี้ขอให้บี๋มีความสุขมากๆ",
  "คิดหรือตั้งใจทำอะไรก็ขอให้สมหวัง",
  "เจอแต่คนดีๆ สังคมที่ดีๆ",
  "ไม่ว่าบี๋จะคิดหรืออยากทำอะไร",
  "เค้าจะซัพพอร์ตและอยู่ข้างๆเอง",
  "ทำในสิ่งที่อยากทำ เลือกในสิ่งที่ต้องการ",
  "ถ้าบี๋เหนื่อยแค่หันมาหาเค้านะ",
  "เค้าจะไม่หายไปไหน รักบี๋นะคับ",
];

export default function ScreenCard({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      key="card"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-cream/70 via-pink-50/70 to-sky-100/70"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden>
        {CARD_HEARTS.map((h, i) => (
          <div
            key={i}
            className="floating-heart absolute text-pink-400"
            style={{
              left: h.left,
              top: h.top,
              width: h.size,
              height: h.size,
              fontSize: h.size,
              lineHeight: 1,
              opacity: 0.32,
              animationDuration: `${5 + (i % 3)}s`,
              animationDelay: `${(i * 0.15) % 2}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>
      <motion.div
        className="relative z-10 rounded-[2.5rem] bg-white/95 shadow-2xl border-2 border-pink-200 p-8 max-w-[380px] w-full"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <div className="text-center space-y-4">
          <motion.p className="text-4xl font-display text-pink-500" style={{ fontFamily: "'Winky Rough', cursive" }}>🎂</motion.p>
          <motion.p
            className="text-2xl font-display text-pink-500"
            style={{ fontFamily: "'Winky Rough', cursive" }}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Happy Birthday my bby
          </motion.p>
          {CARD_TEXT.map((line, i) => (
            <motion.p
              key={i}
              className="text-pink-600 font-medium text-lg"
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.15 }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </motion.div>
      <motion.button
        type="button"
        onClick={onNext}
        className="relative z-10 mt-8 rounded-3xl bg-pink-400 text-white font-medium py-3 px-8 shadow-lg"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileTap={{ scale: 0.98 }}
      >
        I love you 3000
      </motion.button>
    </motion.div>
  );
}
