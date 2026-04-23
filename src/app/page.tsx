"use client";

import { useState, useRef } from "react";
import { InputForm } from "@/components/ui/InputForm";
import { AuraCard } from "@/components/AuraCard";
import { generateAuraAction } from "@/app/actions/generate-aura";
import { toPng } from "html-to-image";
import { Download, RefreshCw, Share2, MoreHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "loading" | "result">("idle");
  const [resultData, setResultData] = useState<any>(null);
  const [lang, setLang] = useState<"en" | "id">("id"); // Default to ID
  const [menuOpen, setMenuOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const t = {
    en: {
      title: "Aura Meter",
      subtitle: "Quantify your vibe. Get roasted by AI.",
      loadingTitle: "Running Quantum Vibe Check...",
      loadingSub: "Judging your music taste...",
      shareBtn: "Share Result",
      saveDevice: "Save to Device",
      tryAgain: "Try Again",
    },
    id: {
      title: "Aura Meter",
      subtitle: "Ukur aura lo. Siap-siap kena roasting AI.",
      loadingTitle: "Lagi Cek Khodam Vibe...",
      loadingSub: "Lagi nge-judge selera musik lo...",
      shareBtn: "Bagikan Hasil",
      saveDevice: "Simpan ke Perangkat",
      tryAgain: "Coba Lagi",
    }
  };

  const handleGenerate = async (data: any) => {
    setStatus("loading");
    setMenuOpen(false);
    try {
      const result = await generateAuraAction(data, lang);
      setResultData(result);
      setStatus("result");
    } catch (error) {
      console.error(error);
      setStatus("idle");
    }
  };

  const handleShareAction = async () => {
    if (cardRef.current === null) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, quality: 1, pixelRatio: 2 });
      
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], "my-aura-meter.png", { type: "image/png" });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "My Aura Meter Result",
          text: `Check out my aura archetype: ${resultData?.archetype}! quantified by aura-meter.com`,
        });
      } else {
        await handleDownload();
      }
    } catch (err) {
      console.error("Failed to share image", err);
    }
  };

  const handleDownload = async () => {
    if (cardRef.current === null) return;
    try {
      const dataUrl = await toPng(cardRef.current, { cacheBust: true, quality: 1, pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = "my-aura-card.png";
      link.href = dataUrl;
      link.click();
      setMenuOpen(false);
    } catch (err) {
      console.error("Failed to download image", err);
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4 min-h-screen relative overflow-hidden">
      
      {/* Click outside to close menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
      )}

      {/* Language Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <button 
          onClick={() => setLang(lang === "en" ? "id" : "en")}
          className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-2 rounded-full text-white hover:bg-white/20 transition-all font-sans text-sm font-bold shadow-xl"
        >
          {lang === "en" ? "🇬🇧 EN" : "🇮🇩 ID"}
        </button>
      </div>

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-retro-purple/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-retro-neon/20 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <AnimatePresence mode="wait">
        
        {/* IDLE STATE */}
        {status === "idle" && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-10">
              <h1 className="text-5xl font-display font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-retro-neon to-retro-cyan">
                {t[lang].title}
              </h1>
              <p className="text-neutral-400 font-sans">
                {t[lang].subtitle}
              </p>
            </div>
            <InputForm onSubmit={handleGenerate} lang={lang} />
          </motion.div>
        )}

        {/* LOADING STATE */}
        {status === "loading" && (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="w-16 h-16 border-4 border-retro-cyan border-t-transparent rounded-full animate-spin mb-6 shadow-[0_0_15px_rgba(0,255,255,0.5)]"></div>
            <p className="text-xl font-display font-bold text-white animate-pulse">
              {t[lang].loadingTitle}
            </p>
            <p className="text-sm text-neutral-500 font-sans mt-2">
              {t[lang].loadingSub}
            </p>
          </motion.div>
        )}

        {/* RESULT STATE */}
        {status === "result" && resultData && (
          <motion.div 
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col items-center gap-8"
          >
            <div ref={cardRef} className="p-2 -m-2">
              <AuraCard data={resultData} lang={lang} />
            </div>

            <div className="flex gap-4 items-center justify-center w-full max-w-[320px] relative">
              <button 
                onClick={handleShareAction}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-white text-black rounded-xl font-bold font-sans hover:bg-neutral-200 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                {t[lang].shareBtn}
              </button>
              
              <button 
                onClick={() => setStatus("idle")}
                className="flex items-center justify-center p-3 bg-white/10 text-white border border-white/20 rounded-xl hover:bg-white/20 transition-colors"
                aria-label={t[lang].tryAgain}
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              <div className="relative">
                <button 
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center justify-center p-3 bg-white/10 text-white border border-white/20 rounded-xl hover:bg-white/20 transition-colors"
                  aria-label="More Options"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute bottom-full right-0 mb-4 w-48 bg-neutral-900/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50"
                    >
                      <button 
                        onClick={handleDownload}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white hover:bg-white/10 transition-colors font-sans text-left"
                      >
                        <Download className="w-4 h-4" />
                        {t[lang].saveDevice}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
