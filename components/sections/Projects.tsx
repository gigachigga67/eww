import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Trash2 } from 'lucide-react';

const projects = [
  {
    title: "The Doomscroll Infinite",
    category: "Mental Illness",
    image: "https://media1.tenor.com/m/8WbfUnK_A9sAAAAd/larry-larry-baby.gif",
    tech: ["TikTok", "Brainrot", "Insomnia"],
    desc: " i like every shi that pops up on ma feed."
  },
  {
    title: "Touching Grass",
    category: "Simulation Failed",
    image: "https://media1.tenor.com/m/eKrspPIjrzYAAAAC/kid-touch-grass.gif",
    tech: ["Outside", "Sunlight", "Allergies"],
    desc: "Attempted to interact with the real world. Graphics were good, but gameplay was boring. 0/10."
  },
  {
    title: "Speedfaceholic",
    category: "Debate Club",
    image: "https://media1.tenor.com/m/ap6LSaSeQ_kAAAAC/ishowspeed-try-not-to-laugh.gif",
    tech: ["Twitter", "Threads", "Rage Bait"],
    desc: "nothing."
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="min-h-screen py-24 px-6 relative flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        
        <div className="mb-16 text-center">
           <span className="text-red-400 tracking-[0.3em] font-bold text-sm uppercase"></span>
           <h2 className="text-4xl md:text-5xl font-black mt-2">ts ain't tuff gng</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative bg-black/50 border border-white/10 hover:border-red-500/50 overflow-hidden transition-all duration-300"
            >
              {/* Image Overlay */}
              <div className="aspect-video overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
              </div>

              <div className="p-6 relative">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-red-400 text-xs font-bold tracking-wider uppercase mb-1 block">{project.category}</span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-red-300 transition-colors">{project.title}</h3>
                  </div>
                </div>
                
                <p className="text-slate-400 text-sm mb-6 line-clamp-3">{project.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="px-2 py-1 bg-white/5 border border-white/10 text-xs text-slate-300 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                   <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-red-400 transition-colors">
                     <ExternalLink className="w-4 h-4" /> WATCH ME FAIL
                   </button>
                   <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-red-400 transition-colors">
                     <Trash2 className="w-4 h-4" /> DELETE REPO
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};