import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function DiscoveryHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fallback Image / Background Video Simulation */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-void/80 to-void z-10" />
        <img
          src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=2500&auto=format&fit=crop"
          alt="Artisanal cookies in a dark, moody bakery"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transform scale-105"
        />
        {/* Mysterious atmospheric glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4f46e5]/10 rounded-full blur-[100px] z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#4f46e5]/5 rounded-full blur-[120px] z-10" />
      </div>

      <div className="absolute top-1/4 left-16 text-[120px] md:text-[180px] font-black text-white/5 select-none pointer-events-none uppercase leading-none z-10 hidden lg:block">
        Alchemic
      </div>

      <div className="relative z-20 container mx-auto px-16 text-left flex flex-col justify-center h-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="max-w-xl"
        >
          <div className="mb-4">
            <span className="text-[#f2a93b] font-sans uppercase tracking-[0.4em] text-sm block">
              ESTD. MMXIV — Artisanal Brews
            </span>
          </div>

          <h1 className="text-7xl md:text-8xl leading-[0.9] font-bold mb-8">
            Freshly <br/>
            <span className="italic font-light text-slate-300">Brewed,</span> <br/>
            Freshly Baked.
          </h1>

          <p className="text-slate-400 font-sans max-w-md text-lg leading-relaxed mb-10">
            Experience the ritual of Solid Alchemical Goods and Liquid Potions. Crafted with 72% Dark Matter Cacao and mystical infusions.
          </p>

          <div className="flex flex-wrap gap-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#f2a93b] text-[#0a0a0a] px-10 py-5 font-sans font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all shadow-[0_0_20px_rgba(242,169,59,0.3)]"
            >
              Choose Your Elixir
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="border border-slate-700 text-slate-100 bg-transparent px-10 py-5 font-sans font-bold uppercase tracking-widest text-sm hover:bg-slate-800 transition-all"
            >
              Enter The Lab
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Stylized scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 opacity-50 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-slate-500 to-transparent" />
        <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-slate-500">Descend</span>
      </motion.div>
    </section>
  );
}
