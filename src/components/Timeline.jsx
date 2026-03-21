import React from 'react';
import { motion } from 'framer-motion';

const timelineData = [
  {
    year: "Feb 2026 - Jul 2026",
    title: "Back-End Web Development",
    company: "Sheryians Coding School",
    desc: "Intensive training in advanced backend architectures, performance optimization, and industrial-grade MERN applications."
  },
  {
    year: "Aug 2025 - Jan 2026",
    title: "NodeJS Mastery",
    company: "Udemy Certified",
    desc: "Specialized in scalable backend systems, server-side logic, and database management with MongoDB."
  },
  {
    year: "2024",
    title: "Best Project Award",
    company: "7th Sem Showcase",
    desc: "Recognized for InstaVision AI - an Instagram-inspired platform with integrated Generative AI for captioning."
  },
  {
    year: "2024",
    title: "Hackathon Finalist",
    company: "Inter-College MERN Hack",
    desc: "Finalist representing college team with a real-time collaborative MERN stack project."
  },
  {
    year: "2023",
    title: "JavaScript Specialist",
    company: "Scaler Topics",
    desc: "Mastered core JavaScript concepts, asynchronous programming, and DOM manipulation."
  }
];

const Timeline = () => {
  return (
    <section id="journey" className="py-40 relative bg-primary transition-colors duration-500">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-purple/5 blur-[120px] rounded-full pointer-events-none" />
        
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-24 uppercase">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-6"
            >
                <div className="w-12 h-px bg-accent-cyan" />
                <span className="text-[10px] font-black tracking-[0.5em] text-accent-cyan">Experience</span>
            </motion.div>
            
            <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter"
            >
                Professional <br />
                <span className="gradient-text italic">Recognition</span>
            </motion.h2>
        </div>

        <div className="relative max-w-5xl mx-auto pl-8 md:pl-0">
          {/* Central Path */}
          <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 h-full w-[1px] bg-gradient-to-b from-text-main/10 via-text-main/20 to-transparent opacity-50" />

          <div className="space-y-40">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`relative flex flex-col md:flex-row items-center gap-12 ${index % 2 === 0 ? 'md:flex-row-reverse text-left md:text-right' : 'md:flex-row text-left'}`}
              >
                {/* Minimal Node */}
                <div className="absolute left-[-32px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full border border-text-main/10 bg-primary z-10 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-accent-blue rounded-full" />
                </div>

                <div className="md:w-1/2 w-full">
                    <div className="flex flex-col gap-2">
                        <span className="text-accent-blue font-black text-[10px] tracking-[0.3em] uppercase">{item.year}</span>
                        <h3 className="text-4xl font-display font-black text-text-main leading-tight">{item.title}</h3>
                        <h4 className="text-text-secondary font-medium text-sm tracking-widest uppercase">{item.company}</h4>
                    </div>
                </div>

                <div className="md:w-1/2 w-full">
                  <div className="glass-card p-10 rounded-[2rem] border border-text-main/5 hover:border-accent-blue/20 transition-all duration-500 bg-secondary/20">
                    <p className="text-text-secondary text-base leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
