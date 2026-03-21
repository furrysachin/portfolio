import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const revealText = (element) => {
  gsap.fromTo(element, 
    { y: 50, opacity: 0 },
    { 
      y: 0, 
      opacity: 1, 
      duration: 1, 
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
      }
    }
  );
};

export const staggerReveal = (elements) => {
  gsap.fromTo(elements,
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: elements[0],
        start: 'top 85%',
      }
    }
  );
};

export const fadeUp = (element) => {
  gsap.from(element, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    scrollTrigger: {
      trigger: element,
      start: "top 85%",
    }
  });
};
