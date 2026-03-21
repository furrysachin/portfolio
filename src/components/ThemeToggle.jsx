import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.button
      onClick={toggleTheme}
      className="fixed top-6 right-24 z-[100] w-12 h-12 rounded-full glass-card flex items-center justify-center interactive shadow-lg"
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
      variants={{
        visible: { opacity: 1, y: 0, pointerEvents: "auto" },
        hidden: { opacity: 0, y: -20, pointerEvents: "none" }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.3 }}
      initial="visible"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'dark' ? 0 : 180 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
      >
        {theme === 'dark' ? (
          <Sun className="w-5 h-5 text-accent-cyan" />
        ) : (
          <Moon className="w-5 h-5 text-accent-purple" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
