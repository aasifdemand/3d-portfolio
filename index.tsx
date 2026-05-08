import React from 'react';
import { createRoot } from 'react-dom/client';
import Scene from './components/3d/Scene';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import Experience from './components/sections/Experience';
import { motion, useScroll, useSpring } from 'framer-motion';
import './index.css';

const App = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative bg-black min-h-screen">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-[60]"
        style={{ scaleX }}
      />
      
      {/* Background Scene */}
      <Scene />

      {/* Content Layers */}
      <div className="relative z-20 pointer-events-none">
        <Navbar />
        
        <div className="pointer-events-auto">
          <Hero />
          
          <div id="services" className="relative z-20">
            <Services />
          </div>
          
          <div id="work" className="relative z-20">
            <Projects />
          </div>

          <div id="experience" className="relative z-20">
            <Experience />
          </div>

          <section id="contact" className="relative z-20 py-32 px-6 bg-transparent border-y border-white/10">
            <div className="max-w-4xl mx-auto text-center">
              <motion.h2 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-4xl md:text-6xl font-bold mb-8 text-white"
              >
                READY TO <span className="text-blue-500 italic">TRANSCEND?</span>
              </motion.h2>
              <p className="text-zinc-300 text-lg mb-10">
                Currently accepting freelance opportunities for 3D web development and interactive design.
              </p>
              <a 
                href="mailto:hello@example.com"
                className="inline-flex items-center justify-center px-10 py-5 bg-blue-500 text-white rounded-full font-bold text-xl hover:bg-blue-600 transition-all hover:scale-105 active:scale-95"
              >
                Start a Project
              </a>
            </div>
          </section>

          <footer className="py-20 px-6 border-t border-white/10 bg-black/40 backdrop-blur-sm relative z-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-4">
                <div className="w-5 h-5 bg-blue-500 rounded-sm rotate-45 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                <span className="font-bold tracking-widest text-white">3D PORTFOLIO <span className="text-zinc-500 font-normal">© 2024</span></span>
              </div>
              <div className="flex gap-10 text-sm text-zinc-300 uppercase tracking-widest font-medium">
                <a href="#" className="hover:text-blue-400 transition-colors">Awwwards</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Behance</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Dribbble</a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  // Fallback for initial index.html
  const rootElement = document.createElement('div');
  rootElement.id = 'root';
  document.body.appendChild(rootElement);
  const root = createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
