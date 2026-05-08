import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const PROJECTS = [
  {
    title: "Celestial Engine",
    description: "A real-time cosmos simulator built with custom GLSL shaders and Three.js.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    tags: ["Three.js", "GLSL", "React"],
    link: "#",
    github: "#"
  },
  {
    title: "Neon City",
    description: "Immersive architectural visualization with dynamic lighting and reflection probes.",
    image: "https://images.unsplash.com/photo-1545156521-77bd85671d30?q=80&w=2080&auto=format&fit=crop",
    tags: ["React Three Fiber", "Blender", "Postprocessing"],
    link: "#",
    github: "#"
  },
  {
    title: "Vortex UI",
    description: "A 3D component library for modern browsers utilizing physics-based interactions.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
    tags: ["TypeScript", "Cannon.js", "Zustand"],
    link: "#",
    github: "#"
  }
];

const Projects = () => {
  return (
    <section className="py-32 px-6 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-4 tracking-tight text-white"
          >
            FEATURED <span className="text-zinc-300 italic font-serif text-5xl md:text-7xl drop-shadow-md">Projects</span>
          </motion.h2>
          <div className="h-px w-24 bg-blue-500" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-black/80 border-white/10 overflow-hidden hover:border-blue-500/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 group">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <CardHeader>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20 text-[10px] uppercase font-bold tracking-wider">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <CardTitle className="text-2xl mt-2 text-white">{project.title}</CardTitle>
                  <CardDescription className="text-zinc-300 line-clamp-2">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-between items-center border-t border-white/10 pt-5 pb-5 bg-white/[0.02]">
                  <a href={project.github} className="text-zinc-500 hover:text-white transition-colors p-2 -ml-2 rounded-full hover:bg-white/5">
                    <Github size={20} />
                  </a>
                  <a href={project.link} className="flex items-center gap-2 text-blue-400 font-bold hover:text-blue-300 transition-colors text-sm group/link">
                    View Case Study 
                    <ExternalLink size={14} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
