import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-40 relative bg-primary transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2"
          >
            <div className="max-w-xl">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 mb-8"
                >
                    <div className="w-12 h-px bg-accent-blue" />
                    <span className="text-[10px] font-black tracking-[0.5em] text-accent-blue uppercase">The Professional Bio</span>
                </motion.div>

                <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-black mb-10 tracking-tighter leading-tight">
                    Scalable <br />
                    <span className="gradient-text italic">Architecture</span>
                </h2>
                <div className="space-y-8">
                    <p className="text-lg md:text-xl text-text-dim leading-relaxed font-light">
                        Sachin Kumar is a passionate Full Stack Developer specializing in the MERN stack. He focuses on building scalable backend systems and responsive frontend interfaces with smooth animations and modern UI.
                    </p>
                    <p className="text-lg md:text-xl text-text-dim leading-relaxed font-light">
                        He enjoys solving complex problems and building high-quality web applications with clean architecture and optimized performance.
                    </p>
                </div>
                
                <div className="mt-12 md:mt-20 pt-10 md:pt-16 border-t border-text-main/5">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-[10px] font-black tracking-[0.5em] text-accent-blue uppercase mb-6 block">Education</span>
                        <h3 className="text-2xl md:text-3xl font-display font-black text-text-main mb-2">Truba Institute of Science and Technology</h3>
                        <p className="text-text-dim text-base md:text-lg font-light mb-1">B.Tech in Computer Science | 2021 – 2025</p>
                        <p className="text-accent-blue font-mono text-sm tracking-widest">CGPA: 7.82</p>
                    </motion.div>
                </div>
            </div>
          </motion.div>

          <div className="lg:w-1/2 w-full grid gap-8">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] glass-card border-white/5 bg-secondary/30 relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/5 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent-blue/10 transition-colors" />
                <h3 className="text-xl md:text-2xl font-display font-black text-text-main mb-6">Technical Strategy</h3>
                <p className="text-text-secondary leading-relaxed font-light text-sm md:text-base">
                    My development approach centers on modularity and efficiency. I leverage the MERN stack to deliver high-performance applications that handle complex data streams while maintaining a fluid user experience.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] glass-card border-white/5 bg-secondary/30 relative overflow-hidden group"
            >
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent-purple/5 blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:bg-accent-purple/10 transition-colors" />
                <h3 className="text-xl md:text-2xl font-display font-black text-text-main mb-6">Visual Engineering</h3>
                <p className="text-text-secondary leading-relaxed font-light text-sm md:text-base">
                    I believe that performance and aesthetics are not mutually exclusive. Using GSAP, Three.js, and Framer Motion, I build interfaces that are as fast as they are beautiful.
                </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Background Lighting */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-accent-blue/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-accent-purple/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};

export default About;
