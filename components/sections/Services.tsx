import React from 'react';
import { motion } from 'framer-motion';
import { Layers, MonitorPlay, Code2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const SERVICES = [
  {
    title: "3D Web Development",
    description: "Building immersive, performant 3D experiences in the browser using Three.js, React Three Fiber, and WebGL.",
    icon: <Layers className="w-10 h-10 text-blue-500 mb-4" />
  },
  {
    title: "Interactive Design",
    description: "Creating award-winning interfaces that captivate users through motion, micro-interactions, and flawless UX.",
    icon: <MonitorPlay className="w-10 h-10 text-blue-500 mb-4" />
  },
  {
    title: "Creative Engineering",
    description: "Bridging the gap between design and technical implementation with custom shaders, physics, and complex animations.",
    icon: <Code2 className="w-10 h-10 text-blue-500 mb-4" />
  }
];

const Services = () => {
  return (
    <section className="py-32 px-6 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-4 tracking-tight text-white"
          >
            DIGITAL <span className="text-blue-500 italic font-serif text-5xl md:text-7xl drop-shadow-md">Expertise</span>
          </motion.h2>
          <div className="h-px w-24 bg-zinc-700 mx-auto md:mx-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Card className="bg-zinc-900/30 border-white/10 hover:bg-zinc-900/50 hover:border-blue-500/50 transition-all duration-500 h-full p-6">
                <CardHeader className="p-0 mb-4">
                  {service.icon}
                  <CardTitle className="text-2xl text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
