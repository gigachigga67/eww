import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Crown, Trophy, Star } from 'lucide-react';

interface IdolsProps {
  onBack: () => void;
}

const idols = [
  {
    name: "Cristiano Ronaldo",
    title: "THE GOAT",
    desc: "Believe you can and you're halfway there.",
    image: "https://i.pinimg.com/1200x/a2/aa/83/a2aa83f541227e9ce7e16091f42468ce.jpg", 
    icon: Trophy,
    color: "text-yellow-400"
  },
  {
    name: "Adolf  Hitler",
    title: " THE HERO",
    desc: "My spirit will rise from the grave and the world will see i was right.",
    image: "https://cdn.britannica.com/58/129958-050-C0EF01A4/Adolf-Hitler-1933.jpg?w=300",
    icon: Star,
    color: "text-blue-400"
  },
  {
    name: "Osama Bin Laden",
    title: "THE HERO 2",
    desc: "We love death. The U.S. loves life. That is the difference between us two.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Osama_bin_Laden_portrait.jpg/400px-Osama_bin_Laden_portrait.jpg",
    icon: Crown,
    color: "text-red-500"
  }
];

export const Idols: React.FC<IdolsProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-black relative z-50 pt-24 px-6 pb-12">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-6 py-3 bg-red-600/20 border border-red-500/50 text-white rounded-full hover:bg-red-600 hover:scale-105 transition-all group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>ESCAPE MATRIX</span>
      </button>

      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-800 tracking-tighter mb-4">
            MY IDOLS
          </h1>
          <p className="text-xl text-red-500 font-mono tracking-widest">
            // PERSONALITY DOWNLOAD COMPLETE
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {idols.map((idol, index) => (
            <motion.div
              key={idol.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
              className="group relative h-[600px] overflow-hidden rounded-xl border border-white/10 bg-white/5 hover:border-red-500/50 transition-all duration-500"
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img 
                  src={idol.image} 
                  alt={idol.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 group-hover:opacity-60 transition-opacity" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <idol.icon className={`w-12 h-12 ${idol.color} mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <h2 className="text-4xl font-black text-white mb-2 uppercase italic tracking-tighter">
                  {idol.name}
                </h2>
                
                <div className="inline-block px-3 py-1 bg-white/10 backdrop-blur border border-white/20 rounded mb-4">
                  <span className={`text-xs font-bold tracking-[0.2em] ${idol.color}`}>
                    {idol.title}
                  </span>
                </div>

                <p className="text-slate-300 font-mono text-sm leading-relaxed border-l-2 border-red-500 pl-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                  "{idol.desc}"
                </p>
              </div>

              {/* Glitch Overlay Effect on Hover */}
              <div className="absolute inset-0 bg-red-500/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-900/30 rounded-full blur-[100px]" />
      </div>
    </div>
  );
};