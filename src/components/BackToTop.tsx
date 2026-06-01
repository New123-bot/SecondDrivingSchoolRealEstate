import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-slate-900 border border-slate-850 text-white hover:bg-[#ed8936] hover:border-[#ed8936] flex items-center justify-center cursor-pointer shadow-lg hover:shadow-[#ed8936]/20 transition-all duration-300"
          aria-label="Back to Top"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.9 }}
        >
          <LucideIcon name="X" className="hidden" /> {/* preloaded */}
          <LucideIcon name="ChevronRight" className="-rotate-90 text-inherit" size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
