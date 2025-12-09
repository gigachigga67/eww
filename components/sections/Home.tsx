import React from 'react';
import { ArrowRight, Instagram, Siren } from 'lucide-react';
import { motion } from 'framer-motion';
import { HomeProps } from '../../types';

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <section id="home" className="min-h-[90vh] flex flex-col justify-center items-center relative px-6 pt-20">

      <div className="max-w-4xl w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 mb-6 border border-red-500/30 rounded-full bg-red-900/20 backdrop-blur-sm animate-pulse">
            <Siren className="w-4 h-4 text-red-500" />
            <span className="text-red-400 text-sm tracking-[0.2em] font-bold">UNEMPLOYABLE SINCE BIRTH</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-red-200 to-slate-400 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">
            UNEMPLOYMENT<br />FINAL BOSS
          </h1>

          <h2 className="text-xl md:text-3xl text-red-400/80 font-light mb-8 tracking-widest uppercase">
            PhD in <span className="font-bold text-red-300 line-through decoration-red-500">Computer Science</span> <span className="font-bold text-red-300">RAGE BAITING</span>
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed font-mono">
            > Success rate: 0%<br />
            > Sleep schedule: F***ed<br />
            I don't debug code, I gaslight it until it works. Building a legacy of "It works on my machine."
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
            <a href="https://www.instagram.com/beingsamn/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-8 py-4 border border-pink-500/50 bg-pink-500/10 rounded-full hover:bg-pink-500/20 text-pink-400 transition-all group hover:scale-105">
              <Instagram className="w-6 h-6" />
              <span className="font-bold">Instagram</span>
            </a>

            <button
              onClick={() => onNavigate('redflags')}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-red-600 font-black rounded-full hover:bg-slate-200 transition-all group hover:scale-105"
            >
              SEE THE RED FLAGS <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 border-t-2 border-l-2 border-red-500/20 opacity-50 rounded-tl-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-32 h-32 border-b-2 border-r-2 border-orange-500/20 opacity-50 rounded-br-3xl pointer-events-none" />

      {/* Glitch Overlay Text */}
      <div className="absolute top-1/3 right-[10%] opacity-10 pointer-events-none select-none overflow-hidden">
        <h3 className="text-9xl font-black text-white transform rotate-90">ERROR</h3>
      </div>
    </section>
  );
};