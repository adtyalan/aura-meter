"use client";

import { motion } from "framer-motion";

interface AuraData {
  archetype: string;
  roast: string;
  stats: {
    aura: number;
    delusion: number;
    mainCharacterEnergy: number;
  };
  colors: string[];
}

export function AuraCard({ data, lang = "en" }: { data: AuraData, lang?: "en" | "id" }) {
  const color1 = data.colors[0] || '#ff2a85';
  const color2 = data.colors[1] || '#8a2be2';
  const color3 = '#00ffff';

  const t = {
    en: {
      tagline: "Quantified Vibe",
      statAura: "Aura Score",
      statDelusion: "Delusion Lvl",
      statMC: "MC Energy"
    },
    id: {
      tagline: "Vibe Terukur",
      statAura: "Skor Aura",
      statDelusion: "Level Halu",
      statMC: "Energi MC"
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        y: 0,
      }}
      transition={{ 
        opacity: { duration: 0.5 },
        scale: { type: "spring", damping: 20, stiffness: 100 },
        y: { type: "spring", damping: 20, stiffness: 100 },
      }}
      className="relative w-full max-w-[320px] aspect-[9/16] mx-auto rounded-3xl overflow-hidden shadow-2xl p-1 group"
    >
      {/* Animated Aura Background Layers */}
      <motion.div 
        className="absolute inset-0 z-0"
        animate={{ 
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{ 
          duration: 20, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        style={{
          background: `radial-gradient(circle at 20% 30%, ${color1} 0%, transparent 70%),
                       radial-gradient(circle at 80% 70%, ${color2} 0%, transparent 70%),
                       radial-gradient(circle at 50% 50%, ${color3} 0%, #000 100%)`,
          backgroundSize: '200% 200%'
        }}
      />
      
      {/* Grain overlay */}
      <div className="absolute inset-0 z-1 opacity-20 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      
      {/* Glassmorphism Inner Container */}
      <div className="relative z-10 h-full w-full bg-black/40 backdrop-blur-xl rounded-[20px] border border-white/10 p-5 flex flex-col justify-between overflow-hidden">
        
        {/* Header */}
        <div className="text-center mt-2">
          <p className="text-xs font-sans tracking-[0.2em] text-white/70 uppercase">
            {t[lang].tagline}
          </p>
          <h2 className="text-xl font-display font-bold text-white mt-2 leading-tight">
            {data.archetype}
          </h2>
        </div>

        {/* The Roast */}
        <div className="my-auto py-2">
          <p className="text-[13px] font-sans italic text-white/90 text-center leading-tight">
            "{data.roast}"
          </p>
        </div>

        {/* Stats */}
        <div className="flex flex-col gap-3 mb-6">
          <StatBar label={t[lang].statAura} value={data.stats.aura} color="bg-retro-neon" />
          <StatBar label={t[lang].statDelusion} value={data.stats.delusion} color="bg-retro-purple" />
          <StatBar label={t[lang].statMC} value={data.stats.mainCharacterEnergy} color="bg-retro-cyan" />
        </div>

        {/* Footer / Watermark */}
        <div className="text-center pb-2">
          <p className="text-[10px] tracking-widest text-white/40 font-mono">
            aura-meter.com
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function StatBar({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1 font-sans text-white/80">
        <span>{label}</span>
        <span className="font-bold">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className={`h-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
