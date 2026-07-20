import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Button } from '../components/Button';
import { personalInfo } from '../data/portfolio';

export const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
      },
    },
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Decorative premium gradients */}
      <div className="absolute top-0 right-0 w-[45vw] h-[45vw] bg-rosewood/15 rounded-full filter blur-[120px] -z-10 translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[35vw] h-[35vw] bg-clay/10 rounded-full filter blur-[100px] -z-10 -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Tagline */}
          <motion.span 
            variants={itemVariants}
            className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-clay bg-clay/5 px-4 py-1.5 rounded-full border border-clay/10"
          >
            Welcome to my portfolio
          </motion.span>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-8xl font-display font-medium text-mocha tracking-tight leading-[1.1] max-w-4xl"
          >
            Elevating code into <br />
            <span className="italic text-rosewood">digital artistry</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="font-body text-lg md:text-xl text-mocha/70 max-w-2xl leading-relaxed mt-4"
          >
            {personalInfo.bio}
          </motion.p>

          {/* Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mt-8"
          >
            <a href="#projects">
              <Button variant="primary">
                View My Work
              </Button>
            </a>
            <a href="#contact">
              <Button variant="outline">
                Let's Talk
              </Button>
            </a>
          </motion.div>

          {/* Floating interactive hint */}
          <motion.div
            variants={itemVariants}
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="mt-16 text-clay/60 hidden md:flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span className="font-body text-[10px] uppercase tracking-widest font-semibold">Scroll down</span>
            <div className="w-[1px] h-12 bg-clay/20 relative overflow-hidden">
              <motion.div 
                animate={{ y: [-48, 48] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute top-0 left-0 right-0 h-4 bg-rosewood"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
