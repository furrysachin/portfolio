import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useTheme } from '../context/ThemeContext';

const Cursor = () => {
  const { theme } = useTheme();
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const particleContainerRef = useRef(null);
  const [cursorState, setCursorState] = useState('normal'); // 'normal', 'hover', 'click'

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    // Smooth movement
    const onMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      
      gsap.to(cursor, {
        x,
        y,
        duration: 0.1,
        ease: 'power2.out'
      });

      // Find if we are near any interactive element for "sticky" effect
      let targetX = x;
      let targetY = y;
      let isSticky = false;

      const interactives = document.querySelectorAll('.interactive');
      interactives.forEach(el => {
          const rect = el.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dist = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));

          if (dist < 100) { // Magnet radius
              targetX = centerX + (x - centerX) * 0.3;
              targetY = centerY + (y - centerY) * 0.3;
              isSticky = true;
          }
      });

      gsap.to(follower, {
        x: targetX,
        y: targetY,
        duration: 0.4,
        ease: 'power3.out'
      });

      // Create fading particle
      if (Math.random() > 0.7) {
          createParticle(x, y);
      }
    };

    const createParticle = (x, y) => {
        const p = document.createElement('div');
        p.className = `fixed top-0 left-0 w-1 h-1 rounded-full pointer-events-none z-[9997]`;
        p.style.backgroundColor = theme === 'dark' ? '#3b82f6' : '#8b5cf6';
        p.style.transform = `translate(${x}px, ${y}px)`;
        document.body.appendChild(p);

        gsap.to(p, {
            y: y + (Math.random() - 0.5) * 50,
            x: x + (Math.random() - 0.5) * 50,
            opacity: 0,
            scale: 0,
            duration: 1,
            ease: 'power2.out',
            onComplete: () => p.remove()
        });
    };

    const onMouseDown = () => setCursorState('click');
    const onMouseUp = () => setCursorState('normal');

    const updateInteractions = () => {
        const elements = document.querySelectorAll('button, a, .interactive');
        elements.forEach(el => {
            el.addEventListener('mouseenter', () => setCursorState('hover'));
            el.addEventListener('mouseleave', () => setCursorState('normal'));
        });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    
    updateInteractions();
    const interval = setInterval(updateInteractions, 1000);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      clearInterval(interval);
    };
  }, [theme]);

  useEffect(() => {
    const follower = followerRef.current;
    const cursor = cursorRef.current;

    if (cursorState === 'hover') {
      gsap.to(follower, {
        scale: 2.5,
        backgroundColor: theme === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(139, 92, 246, 0.1)',
        borderColor: theme === 'dark' ? 'rgba(59, 130, 246, 0.5)' : 'rgba(139, 92, 246, 0.5)',
        duration: 0.4
      });
      gsap.to(cursor, { scale: 0.5, duration: 0.3 });
    } else if (cursorState === 'click') {
      gsap.to(follower, { scale: 1.5, duration: 0.2 });
      gsap.to(cursor, { scale: 1.5, duration: 0.2 });
      // Ripple effect
      createRipple();
    } else {
      gsap.to(follower, {
        scale: 1,
        backgroundColor: 'transparent',
        borderColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
        duration: 0.4
      });
      gsap.to(cursor, { scale: 1, duration: 0.3 });
    }
  }, [cursorState, theme]);

  const createRipple = () => {
      const ripple = document.createElement('div');
      ripple.className = "fixed top-0 left-0 rounded-full border border-accent-blue pointer-events-none z-[9996]";
      const rect = cursorRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      
      ripple.style.width = '20px';
      ripple.style.height = '20px';
      ripple.style.transform = `translate(${x - 10}px, ${y - 10}px)`;
      document.body.appendChild(ripple);

      gsap.to(ripple, {
          scale: 4,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          onComplete: () => ripple.remove()
      });
  };

  return (
    <>
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-text-main rounded-full pointer-events-none z-[9999] shadow-[0_0_10px_rgba(59,130,246,0.5)]"
        style={{ transform: 'translate(-50%, -50%)', left: 0, top: 0 }}
      />
      <div 
        ref={followerRef}
        className="fixed top-0 left-0 w-12 h-12 border border-text-main/20 rounded-full pointer-events-none z-[9998] transition-colors duration-500"
        style={{ transform: 'translate(-50%, -50%)', left: 0, top: 0 }}
      />
    </>
  );
};

export default Cursor;
