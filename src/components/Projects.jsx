import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import gsap from 'gsap';

const projects = [
  {
    title: "Travel Planner AI",
    description: "AI-powered travel planner that helps users explore global destinations and generate travel itineraries with hotel suggestions.",
    tech: ["React", "Node.js", "MongoDB", "Express", "TailwindCSS"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/furrysachin/travel-planner",
    rating: 5
  },
  {
    title: "Eco-Stream E-Commerce",
    description: "Modern e-commerce platform with product browsing, advanced filters, and global state management using Redux.",
    tech: ["React", "Redux", "TailwindCSS", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/furrysachin/ecommerce",
    rating: 5
  },
  {
    title: "Savor Solutions",
    description: "Full-stack restaurant application with online ordering, table reservation, and a robust menu browsing system.",
    tech: ["MERN Stack", "REST APIs", "GSAP"],
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/furrysachin/restaurant",
    rating: 5
  },
  {
    title: "InstaVision AI",
    description: "Instagram-inspired platform where users upload images and receive AI-generated captions in real-time.",
    tech: ["MERN Stack", "GenAI APIs", "Redux"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
    github: "https://github.com/furrysachin/instavision",
    rating: 5
  }
];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const reflectionRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Light reflection effect
    const rotateX = (y - rect.height / 2) / 20;
    const rotateY = (rect.width / 2 - x) / 20;
    
    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.5,
      ease: 'power2.out'
    });
    
    gsap.to(reflectionRef.current, {
      x: (x / rect.width) * 100 + '%',
      y: (y / rect.height) * 100 + '%',
      opacity: 1,
      duration: 0.5
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power2.out'
    });
    gsap.to(reflectionRef.current, {
      opacity: 0,
      duration: 0.5
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="group relative glass-card rounded-[2rem] overflow-hidden border-white/5 hover:border-accent-blue/20 transition-all duration-500 shadow-2xl"
    >
      {/* Light Reflection Layer */}
      <div 
        ref={reflectionRef}
        className="absolute inset-0 pointer-events-none opacity-0 z-10"
        style={{
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
          width: '200%',
          height: '200%'
        }}
      />

      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent" />
        
        <div className="absolute top-6 left-6 flex gap-1.5 px-3 py-1.5 bg-black/20 backdrop-blur-md rounded-full">
            {[...Array(5)].map((_, i) => (
                <span key={i} className={i < project.rating ? "text-yellow-400 text-[10px]" : "text-white/20 text-[10px]"}>★</span>
            ))}
        </div>
      </div>

      <div className="p-10 relative">
        <div className="flex flex-wrap gap-3 mb-6">
          {project.tech.map((t, i) => (
            <span key={i} className="px-3 py-1 text-[9px] font-mono tracking-widest text-text-dim border border-text-main/10 rounded-full group-hover:border-accent-blue/30 group-hover:text-text-main transition-colors">
              {t}
            </span>
          ))}
        </div>

        <h3 className="text-3xl font-display font-black mb-4 group-hover:text-accent-blue transition-colors duration-500">
          {project.title}
        </h3>
        
        <p className="text-text-secondary text-sm leading-relaxed mb-8 font-light">
          {project.description}
        </p>

        <div className="flex items-center justify-between">
          <a 
            href={project.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="interactive flex items-center gap-3 text-xs font-bold tracking-widest hover:text-accent-blue transition-colors group/link"
          >
            <Github className="w-5 h-5" /> 
            <span className="relative">
                EXPLORE CODE
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-blue group-hover/link:w-full transition-all duration-300" />
            </span>
          </a>
          <div className="w-10 h-10 rounded-full border border-text-main/10 flex items-center justify-center group-hover:border-accent-blue/50 transition-all">
            <ExternalLink className="w-4 h-4 text-text-dim group-hover:text-accent-blue" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-40 relative overflow-hidden bg-secondary transition-colors duration-500">
        {/* Subtle Section Glow */}
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-accent-blue/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24 uppercase">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-12 h-px bg-accent-blue" />
            <span className="text-[10px] font-black tracking-[0.5em] text-accent-blue">Case Studies</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter"
          >
            Featured <br />
            <span className="gradient-text italic">Artifacts</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
