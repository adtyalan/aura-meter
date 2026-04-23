"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function InputForm({ onSubmit, lang = "en" }: { onSubmit: (data: any) => void, lang?: "en" | "id" }) {
  const [heavyRotation, setHeavyRotation] = useState("");
  const [currentReality, setCurrentReality] = useState("");
  const [coreFear, setCoreFear] = useState("");

  const t = {
    en: {
      rotation: "🎧 HEAVY ROTATION",
      rotationPlaceholder: "Song/artist on repeat...",
      reality: "⚡ CURRENT REALITY",
      realityPlaceholder: "e.g. rotting in bed, avoiding emails...",
      fear: "🌑 CORE FEAR",
      fearPlaceholder: "What keeps you up at night?",
      submit: "GENERATE VIBE CHECK"
    },
    id: {
      rotation: "🎧 LAGU TERUS DIPUTER",
      rotationPlaceholder: "Lagu/artis yang lo sering dengerin...",
      reality: "⚡ REALITA SEKARANG",
      realityPlaceholder: "misal: lagi scrolling tiktok, nugas terpaksa...",
      fear: "🌑 KETAKUTAN TERBESAR",
      fearPlaceholder: "Apa yang bikin lo kepikiran tiap malem?",
      submit: "CEK KHODAM VIBE"
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heavyRotation || !currentReality || !coreFear) return;
    onSubmit({ heavyRotation, currentReality, coreFear });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold tracking-wider text-neutral-300 font-display uppercase">
          {t[lang].rotation}
        </label>
        <input
          type="text"
          placeholder={t[lang].rotationPlaceholder}
          value={heavyRotation}
          onChange={(e) => setHeavyRotation(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-retro-neon/50 transition-all font-sans"
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold tracking-wider text-neutral-300 font-display uppercase">
          {t[lang].reality}
        </label>
        <input
          type="text"
          placeholder={t[lang].realityPlaceholder}
          value={currentReality}
          onChange={(e) => setCurrentReality(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-retro-cyan/50 transition-all font-sans"
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold tracking-wider text-neutral-300 font-display uppercase">
          {t[lang].fear}
        </label>
        <input
          type="text"
          placeholder={t[lang].fearPlaceholder}
          value={coreFear}
          onChange={(e) => setCoreFear(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-retro-purple/50 transition-all font-sans"
          required
        />
      </div>

      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-4 flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-retro-neon via-retro-purple to-retro-cyan text-white font-bold tracking-wide shadow-[0_0_20px_rgba(255,42,133,0.3)] hover:shadow-[0_0_30px_rgba(255,42,133,0.5)] transition-shadow font-display"
      >
        <Sparkles className="w-5 h-5" />
        {t[lang].submit}
      </motion.button>
    </form>
  );
}
