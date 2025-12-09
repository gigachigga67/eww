import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Ban, Skull, Frown } from 'lucide-react';

const redFlags = [
  { icon: Flame, title: 'Gaslighter', desc: 'It’s not a bug, it’s a feature. You just don\'t get it.' },
  { icon: Skull, title: 'Narcissist', desc: 'I am the main character. You are just an NPC in my repo.' },
  { icon: Ban, title: 'Gatekeeper', desc: 'Name 3 tech stacks. Oh you can\'t? Blocked.' },
  { icon: Frown, title: 'Professional Hater', desc: 'If it exists, I probably have a problem with it.' },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20 px-6 relative">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-12 bg-red-500"></span>
              <span className="text-red-400 tracking-widest font-bold">WARNINGS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              A Walking <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-500">HR Violation</span>
            </h2>
            <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              I am Salman, and I am arguably the worst thing to happen to your team culture. 
              I specialize in creating problems where there were none and pushing to production on Fridays at 5 PM.
            </p>
            <p className="text-slate-400 mb-8">
              My core values include xenophobia towards Java developers, sexism against non-mechanical keyboard users, 
              and general disdain for authority. (Legal note: This is a joke, pls don't ban me).
            </p>

            <div className="flex gap-4">
              <div className="p-4 border border-red-500/20 bg-red-900/10 backdrop-blur-md rounded-lg">
                <h3 className="text-3xl font-bold text-red-400">0</h3>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Years Exp.</p>
              </div>
              <div className="p-4 border border-red-500/20 bg-red-900/10 backdrop-blur-md rounded-lg">
                <h3 className="text-3xl font-bold text-orange-400">∞</h3>
                <p className="text-sm text-slate-400 uppercase tracking-wider">Brainrot</p>
              </div>
            </div>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {redFlags.map((Skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:bg-red-900/20 hover:border-red-500/50 transition-all group"
              >
                <Skill.icon className="w-10 h-10 text-red-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2 text-white">{Skill.title}</h3>
                <p className="text-sm text-slate-400">{Skill.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};