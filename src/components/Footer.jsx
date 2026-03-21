import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-display font-black tracking-tighter text-white mb-2 uppercase">
              Sachin<span className="text-accent-blue">.</span>
            </h2>
            <p className="text-text-dim text-xs uppercase tracking-widest">
              Full Stack Developer based in Vaishali, Bihar
            </p>
          </div>

          <div className="flex gap-8 text-sm font-medium text-text-dim uppercase tracking-widest">
            <a href="#about" className="interactive hover:text-white transition-colors">About</a>
            <a href="#projects" className="interactive hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="interactive hover:text-white transition-colors">Skills</a>
            <a href="#contact" className="interactive hover:text-white transition-colors">Contact</a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-text-dim uppercase tracking-widest font-mono">
          <p>© 2026 Sachin Kumar. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Designed for the Future</span>
            <span className="text-accent-blue">•</span>
            <span>Built with React & Three.js</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
