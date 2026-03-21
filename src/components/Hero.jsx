import React from 'react';
import { motion } from 'framer-motion';
import { Send, Download, ArrowRight } from 'lucide-react';
import HeroScene from '../three/HeroScene';

const Typewriter = ({ sequences }) => {
  const [displayText, setDisplayText] = React.useState('');
  const [seqIndex, setSeqIndex] = React.useState(0);
  const [charIndex, setCharIndex] = React.useState(0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const currentFullText = sequences[seqIndex];
    const speed = isDeleting ? 30 : 60;
    const pause = !isDeleting && charIndex === currentFullText.length ? 2000 : 0;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentFullText.length) {
        setDisplayText(currentFullText.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        setDisplayText(currentFullText.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else if (!isDeleting && charIndex === currentFullText.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setSeqIndex(prev => (prev + 1) % sequences.length);
      }
    }, speed + pause);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, seqIndex, sequences]);

  return <span>{displayText}</span>;
};

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[110vh] flex items-center bg-primary transition-colors duration-500 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <HeroScene />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-12"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-px bg-accent-blue" />
              <span className="text-[10px] font-black tracking-[0.5em] text-accent-blue uppercase">Full Stack Developer</span>
            </div>

            <h1 className="text-5xl sm:text-7xl md:text-[9rem] font-display font-black leading-[0.85] tracking-tighter mb-12 text-text-main">
              SACHIN <br />
              <span className="gradient-text italic">KUMAR</span>
            </h1>

            <div className="h-10 text-lg md:text-2xl text-text-dim font-light tracking-wide max-w-2xl">
              <Typewriter sequences={[
                "Building modern web applications.",
                "MERN Stack Specialist.",
                "Crafting interactive user experiences.",
                "Solving complex problems with clean code."
              ]} />
            </div>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 mt-16">
            <motion.a
                href="#projects"
                className="interactive w-full md:w-auto text-center px-8 md:px-12 py-5 bg-text-main text-primary rounded-full font-black text-[10px] tracking-[0.2em] md:tracking-[0.5em] hover:scale-105 transition-all duration-500 shadow-2xl"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
            >
                VIEW PROJECTS
            </motion.a>
            <motion.a
                href="#contact"
                className="interactive w-full md:w-auto text-center px-8 md:px-12 py-5 border border-text-main/10 text-text-main rounded-full font-black text-[10px] tracking-[0.2em] md:tracking-[0.5em] hover:border-accent-blue transition-all duration-500"
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
            >
                LET'S TALK
            </motion.a>
          </div>
        </div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-text-main/20 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
