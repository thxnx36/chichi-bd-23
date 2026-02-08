"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ScreenVideo({ onBack }: { onBack: () => void }) {
  const [hasError, setHasError] = useState(false);

  return (
    <motion.div
      key="video"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 flex flex-col items-center justify-center p-4 pb-24"
    >
      <motion.div
        className="rounded-3xl overflow-hidden max-w-[280px] w-full shadow-2xl"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        {!hasError ? (
          <video
            src="/chi-bd.mp4"
            className="w-full aspect-[9/15.3] object-contain"
            controls
            autoPlay
            playsInline
            loop
            muted={false}
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="w-full aspect-[9/15.3] flex flex-col items-center justify-center bg-pink-900/30 text-white p-6 rounded-3xl">
          </div>
        )}
      </motion.div>
      <p className="mt-4 text-pink-500 text-sm font-medium font-display" style={{ fontFamily: "'Winky Rough', cursive" }}>
        I always love you 💕
      </p>
      <button
        type="button"
        onClick={onBack}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-3xl bg-white/95 text-pink-600 font-medium py-3 px-6 shadow-lg border-2 border-pink-200 hover:border-pink-400 hover:bg-pink-50 transition-colors"
        style={{ fontFamily: "var(--font-mali), sans-serif" }}
      >
        Back to home
      </button>
    </motion.div>
  );
}
