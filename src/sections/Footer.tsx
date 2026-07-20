import { FiArrowUp, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-mocha text-linen py-16 border-t border-clay/10 relative overflow-hidden">
      {/* Scroll to Top Circle Button */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <button
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-rosewood hover:bg-clay text-mocha hover:text-linen shadow-md flex items-center justify-center transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-rosewood focus:ring-offset-2"
          aria-label="Scroll to top"
        >
          <FiArrowUp size={20} className="group-hover:-translate-y-0.5 transition-transform duration-200" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left branding */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display font-bold text-2xl tracking-wide">
            Aura.
          </span>
          <p className="font-body text-xs text-linen/60 text-center md:text-left">
            Designing and coding digital products since 2022.
          </p>
        </div>

        {/* Center socials */}
        <div className="flex items-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-linen/70 hover:text-rosewood transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={20} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-linen/70 hover:text-rosewood transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={20} />
          </a>
          <a
            href={personalInfo.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-linen/70 hover:text-rosewood transition-colors"
            aria-label="Twitter"
          >
            <FiTwitter size={20} />
          </a>
        </div>

        {/* Right copyright */}
        <div className="text-center md:text-right font-body text-xs text-linen/50">
          <p>&copy; {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p className="mt-1">Handcrafted with premium design aesthetics.</p>
        </div>
      </div>
    </footer>
  );
};
