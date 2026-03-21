import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Github, Linkedin, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-40 relative bg-primary transition-colors duration-500">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-24 uppercase">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-6"
            >
                <div className="w-12 h-px bg-accent-blue" />
                <span className="text-[10px] font-black tracking-[0.5em] text-accent-blue">Contact</span>
            </motion.div>
            
            <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter"
            >
                Initiate <br />
                <span className="gradient-text italic">Protocol</span>
            </motion.h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-24 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2"
          >
            <h3 className="text-4xl font-display font-black mb-8 text-text-main">Global Signal</h3>
            <p className="text-text-secondary text-xl mb-16 leading-relaxed font-light max-w-md">
              Available for strategic collaborations and high-impact digital engineering. Send your signal across the network.
            </p>
            
            <div className="space-y-12">
              <a href="mailto:sachinkumark674@gmail.com" className="interactive flex items-center gap-10 group">
                <div className="w-20 h-20 flex items-center justify-center rounded-[2.5rem] bg-secondary border border-text-main/5 group-hover:border-accent-blue/30 group-hover:bg-accent-blue/5 transition-all duration-500 shadow-xl">
                  <Mail className="w-7 h-7 text-accent-blue group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <p className="text-[10px] text-text-secondary uppercase tracking-[0.3em] font-bold mb-2">Primary Frequency</p>
                  <p className="text-2xl font-display font-black text-text-main group-hover:text-accent-blue transition-colors">sachinkumark674@gmail.com</p>
                </div>
              </a>

              <div className="flex flex-col gap-10">
                <div className="flex items-center gap-10">
                    <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-secondary border border-text-main/5">
                        <MessageSquare className="w-5 h-5 text-accent-purple" />
                    </div>
                    <div>
                        <p className="text-[9px] text-text-secondary uppercase tracking-[0.3em] font-bold">Voice Line</p>
                        <p className="text-xl font-display font-black text-text-main">+91-9122216683</p>
                    </div>
                </div>
                <div className="flex items-center gap-10">
                    <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-secondary border border-text-main/5">
                        <Mail className="w-5 h-5 text-accent-cyan" />
                    </div>
                    <div>
                        <p className="text-[9px] text-text-secondary uppercase tracking-[0.3em] font-bold">Physical Presence</p>
                        <p className="text-xl font-display font-black text-text-main">Vaishali, Bihar, India</p>
                    </div>
                </div>
              </div>
              
              <div className="flex items-center gap-8 pl-4">
                <a href="https://github.com/furrysachin" target="_blank" rel="noopener noreferrer" className="interactive group flex flex-col items-center gap-3">
                    <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-secondary border border-text-main/5 group-hover:border-accent-blue/50 transition-all">
                        <Github className="w-6 h-6 text-text-secondary group-hover:text-text-main" />
                    </div>
                </a>
                <a href="https://www.linkedin.com/in/sachin-kumar-3476aa24a/" target="_blank" rel="noopener noreferrer" className="interactive group flex flex-col items-center gap-3">
                    <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-secondary border border-text-main/5 group-hover:border-accent-purple/50 transition-all">
                        <Linkedin className="w-6 h-6 text-text-secondary group-hover:text-text-main" />
                    </div>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2"
          >
            <form className="space-y-8 md:space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <div className="relative group">
                  <input type="text" className="w-full bg-transparent border-b border-text-main/10 py-4 focus:border-accent-blue focus:outline-none transition-all text-text-main placeholder:text-text-secondary/30 font-light text-base md:text-lg" placeholder="IDENTIFICATION" />
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-blue group-focus-within:w-full transition-all duration-500" />
                </div>
                <div className="relative group">
                  <input type="email" className="w-full bg-transparent border-b border-text-main/10 py-4 focus:border-accent-blue focus:outline-none transition-all text-text-main placeholder:text-text-secondary/30 font-light text-base md:text-lg" placeholder="COORDINATES" />
                  <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-blue group-focus-within:w-full transition-all duration-500" />
                </div>
              </div>
              <div className="relative group">
                <textarea rows="4" className="w-full bg-transparent border-b border-text-main/10 py-4 focus:border-accent-blue focus:outline-none transition-all text-text-main placeholder:text-text-secondary/30 font-light text-base md:text-lg resize-none" placeholder="TRANSMISSION DATA"></textarea>
                <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent-blue group-focus-within:w-full transition-all duration-500" />
              </div>
              <button 
                type="submit" 
                className="interactive group relative w-full flex items-center justify-center gap-4 md:gap-6 bg-secondary text-text-main font-display font-black py-5 md:py-6 rounded-full border border-text-main/5 hover:border-accent-blue/30 transition-all hover:bg-text-main hover:text-primary active:scale-[0.98] shadow-2xl"
              >
                <span className="tracking-[0.2em] md:tracking-[0.4em] uppercase text-xs md:text-sm">SEND SIGNAL</span>
                <Send className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-text-main/5 to-transparent" />
    </section>
  );
};

export default Contact;
