"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import ScreenCover from "@/components/ScreenCover";
import ScreenWho from "@/components/ScreenWho";
import ScreenMessages from "@/components/ScreenMessages";
import ScreenCard from "@/components/ScreenCard";
import ScreenVideo from "@/components/ScreenVideo";

type Step = "cover" | "who" | "messages" | "card" | "video";

export default function Home() {
  const [step, setStep] = useState<Step>("cover");

  return (
    <AnimatePresence mode="wait">
      {step === "cover" && (
        <ScreenCover onTap={() => setStep("who")} />
      )}
      {step === "who" && (
        <ScreenWho onChoose={() => setStep("messages")} />
      )}
      {step === "messages" && (
        <ScreenMessages onComplete={() => setStep("card")} />
      )}
      {step === "card" && (
        <ScreenCard onNext={() => setStep("video")} />
      )}
      {step === "video" && <ScreenVideo onBack={() => setStep("cover")} />}
    </AnimatePresence>
  );
}
