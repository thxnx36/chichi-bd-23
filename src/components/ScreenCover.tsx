"use client";

import { motion } from "framer-motion";

export default function ScreenCover({ onTap }: { onTap: () => void }) {
  return (
    <motion.div
      key="cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 flex flex-col items-center justify-center p-6 bg-transparent"
      onClick={onTap}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onTap()}
      aria-label="Tap to open the gift"
    >
      <div className="rounded-[2rem] overflow-hidden max-w-[340px] w-full aspect-square relative bg-white/80">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/nock.gif"
          alt="Gift box"
          className="w-full h-full object-contain"
        />
      </div>
    </motion.div>
  );
}
