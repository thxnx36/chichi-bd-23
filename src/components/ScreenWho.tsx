"use client";

import { motion } from "framer-motion";

const choices = [
  { id: "gf", label: "Phoy's girlfriend" },
  { id: "lover", label: "Phoy's lover" },
] as const;

export default function ScreenWho({ onChoose }: { onChoose: () => void }) {
  return (
    <motion.div
      key="who"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 flex flex-col items-center justify-center p-6 bg-transparent"
    >
      <motion.h2
        className="text-2xl font-display text-pink-500 mb-4"
        style={{ fontFamily: "'Winky Rough', cursive" }}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Who here is 23 years old today?
      </motion.h2>
      <div className="rounded-[2rem] overflow-hidden max-w-[300px] w-full aspect-square relative bg-white/80 mb-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/who-there.gif"
          alt="Who's there?"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-row gap-3 w-full max-w-[320px] justify-center flex-wrap">
        {choices.map((c, i) => (
          <motion.button
            key={c.id}
            type="button"
            onClick={onChoose}
            className="rounded-3xl bg-white/90 text-pink-600 font-medium py-3 px-4 shadow-lg border-2 border-pink-200 hover:border-pink-400 hover:bg-pink-50 transition-colors text-sm flex-1 min-w-[120px]"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            whileTap={{ scale: 0.98 }}
            style={{ fontFamily: "'Winky Rough', cursive" }}
          >
            {c.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
