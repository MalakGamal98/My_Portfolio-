import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-linen/80 backdrop-blur-md border-b border-clay/10 py-4 shadow-sm' 
            : 'bg-transparent py-6'
        }`}
      >
        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-rosewood origin-left"
          style={{ scaleX }}
        />

        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="font-display font-bold text-xl md:text-2xl text-mocha group-hover:text-rosewood transition-colors">
              Aura.
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-sm font-medium text-mocha/80 hover:text-mocha relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-rosewood after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Icons & Contact CTA */}
          <div className="hidden md:flex items-center gap-5">
            <a 
              href={personalInfo.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-mocha/75 hover:text-rosewood transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a 
              href={personalInfo.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-mocha/75 hover:text-rosewood transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <a 
              href={personalInfo.twitter} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-mocha/75 hover:text-rosewood transition-colors"
              aria-label="Twitter"
            >
              <FiTwitter size={18} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-mocha focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <motion.div
          initial="closed"
          animate={isOpen ? 'open' : 'closed'}
          variants={{
            open: { opacity: 1, height: 'auto', display: 'block' },
            closed: { opacity: 0, height: 0, transitionEnd: { display: 'none' } },
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-linen border-b border-clay/10"
        >
          <div className="px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-body text-lg font-medium text-mocha hover:text-rosewood transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="h-[1px] bg-clay/10 my-2" />
            <div className="flex items-center gap-6">
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-mocha/75 hover:text-rosewood"
                aria-label="GitHub"
              >
                <FiGithub size={20} />
              </a>
              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-mocha/75 hover:text-rosewood"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={20} />
              </a>
              <a 
                href={personalInfo.twitter} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-mocha/75 hover:text-rosewood"
                aria-label="Twitter"
              >
                <FiTwitter size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.nav>
    </>
  );
};
