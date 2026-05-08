import React from 'react';
import { motion } from 'framer-motion';

const EXPERIENCES = [
  {
    year: "2023 - Present",
    role: "Senior Creative Developer",
    company: "Studio Ethereal",
    description: "Leading the development of award-winning WebGL experiences and interactive 3D campaigns for global brands."
  },
  {
    year: "2021 - 2023",
    role: "Creative Technologist",
    company: "Digital Nexus",
    description: "Bridged the gap between design and engineering, implementing complex UI animations and immersive 3D product configurators."
  },
  {
    year: "2019 - 2021",
    role: "Frontend Engineer",
    company: "TechFlow Agency",
    description: "Built scalable web applications with React and Next.js, focusing on performance optimization and flawless accessibility."
  }
];

const Experience = () => {
  return (
    <section className="py-32 px-6 bg-transparent relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-4 tracking-tight text-white"
          >
            CAREER <span className="text-blue-500 italic font-serif text-5xl md:text-7xl drop-shadow-md">Journey</span>
          </motion.h2>
          <div className="h-px w-24 bg-zinc-700 mx-auto" />
        </div>

        <div className="space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-4 gap-8 items-start group">
                <div className="hidden md:block col-span-1 text-right pt-1">
                  <span className="text-zinc-500 font-mono text-sm tracking-widest">{exp.year}</span>
                </div>
                
                <div className="md:col-span-3 relative border-l border-white/10 pl-8 pb-12 last:pb-0 last:border-transparent group-hover:border-blue-500/50 transition-colors duration-500">
                  {/* Timeline Dot */}
                  <div className="absolute w-3 h-3 bg-zinc-800 border-2 border-zinc-500 rounded-full -left-[6.5px] top-1.5 group-hover:border-blue-500 group-hover:bg-blue-500 transition-colors duration-500" />
                  
                  <div className="md:hidden mb-2">
                    <span className="text-blue-500 font-mono text-sm tracking-widest">{exp.year}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{exp.role}</h3>
                  <div className="text-lg text-zinc-400 mb-4 font-serif italic">{exp.company}</div>
                  <p className="text-zinc-300 leading-relaxed max-w-2xl">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
