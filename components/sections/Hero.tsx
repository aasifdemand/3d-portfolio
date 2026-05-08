import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl text-center z-10"
      >
        <Badge className="mb-6 bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20 py-1 px-4">
          Available for new projects
        </Badge>
        
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-tight text-white">
          EXPLORING <span className="text-blue-500">GLOBAL</span> DIMENSIONS
        </h1>
        
        <p className="text-xl md:text-2xl text-zinc-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          I build high-performance 3D web experiences that move with you. 
          Scroll down to see the globe in action and explore my work.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-full px-8 bg-white text-black hover:bg-zinc-200 h-14 text-lg">
            View My Work
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 border-white/10 hover:bg-white/10 h-14 text-lg">
            Let's Talk
          </Button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-zinc-500">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
