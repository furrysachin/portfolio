import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Globe, Cpu, Layout, Layers, ShieldCheck } from 'lucide-react';

const skills = [
  {
    category: "Frontend",
    icon: <Layout className="w-5 h-5 text-accent-blue" />,
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "SCSS", "TailwindCSS", "GSAP Animations"]
  },
  {
    category: "Backend",
    icon: <Server className="w-5 h-5 text-accent-purple" />,
    items: ["Node.js", "Express.js", "REST API Development", "JWT Authentication"]
  },
  {
    category: "Database",
    icon: <Database className="w-5 h-5 text-accent-cyan" />,
    items: ["MongoDB", "Mongoose"]
  },
  {
    category: "Tools",
    icon: <Cpu className="w-5 h-5 text-white/50" />,
    items: ["Git", "GitHub", "Cloudinary", "Postman", "VS Code"]
  }
];

const SkillCard = ({ category, icon, items, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative h-full"
    >
      <div className="absolute inset-0 bg-accent-glow blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="relative h-full glass-card p-10 rounded-[2.5rem] border-white/5 hover:border-accent-blue/20 transition-all duration-500 overflow-hidden">
        <div className="flex items-center gap-6 mb-10">
          <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-secondary border border-text-main/5 group-hover:bg-accent-blue/10 group-hover:border-accent-blue/30 transition-all duration-500">
            {React.cloneElement(icon, { className: "w-8 h-8 text-accent-blue group-hover:scale-110 transition-transform" })}
          </div>
          <h3 className="text-3xl font-display font-black text-text-main tracking-tight">{category}</h3>
        </div>

        <div className="flex flex-wrap gap-4">
          {items.map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-5 py-2.5 bg-secondary/50 border border-text-main/5 rounded-2xl text-sm font-light text-text-dim hover:text-text-main hover:border-accent-blue/30 transition-all cursor-none"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-40 relative bg-primary transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24 uppercase">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-12 h-px bg-accent-purple" />
            <span className="text-[10px] font-black tracking-[0.5em] text-accent-purple">Expertise</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter"
          >
            Tactical <br />
            <span className="gradient-text italic">Toolkit</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {skills.map((skill, index) => (
            <SkillCard key={index} {...skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
