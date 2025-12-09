import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface RedFlagsPageProps {
  onBack: () => void;
}

export const RedFlagsPage: React.FC<RedFlagsPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-black relative z-50 flex flex-col items-center justify-center p-6 text-center">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white rounded-full hover:bg-white/20 hover:scale-105 transition-all group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>GO BACK</span>
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl w-full"
      >
        <div className="mb-12">
            <h1 className="text-5xl md:text-8xl font-black text-white leading-tight uppercase tracking-tighter">
                HE AIN'T GOT NO<br/>
                <span className="text-red-500">RED FLAGS</span>
            </h1>
            <h2 className="text-4xl md:text-7xl font-black mt-4 uppercase tracking-tighter">
                MY <span className="text-black drop-shadow-[0_0_25px_rgba(255,255,255,0.8)] selection:bg-white selection:text-black">NIGGA</span>
            </h2>
        </div>
      </motion.div>
    </div>
  );
};