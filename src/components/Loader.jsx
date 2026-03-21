import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ finishLoading }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] bg-primary flex flex-col items-center justify-center transition-colors duration-500"
    >
      <div className="relative">
          <motion.div
            animate={{ 
                rotate: 360,
                scale: [1, 1.2, 1]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-32 h-32 rounded-[3rem] border-2 border-accent-blue/30 border-t-accent-blue"
          />
          <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-2 bg-accent-blue rounded-full animate-ping" />
          </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center"
      >
        <h2 className="text-text-main font-display font-black tracking-[0.5em] text-sm uppercase mb-3">
            Loading Sachin Kumar Portfolio
        </h2>
        <div className="w-48 h-1 bg-secondary rounded-full overflow-hidden mx-auto">
            <motion.div 
                className="h-full bg-accent-blue"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
            />
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        onClick={finishLoading}
        className="interactive mt-16 px-12 py-4 border border-text-main/10 rounded-full font-black text-[10px] tracking-[0.5em] hover:bg-text-main hover:text-primary transition-all duration-500"
      >
        ENTER EXPERIENCE
      </motion.button>
    </motion.div>
  );
};

export default Loader;
