import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import LucideIcon from './LucideIcon';
import Container from './Container';
import Button from './Button';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Handle scroll trigger for navbar sticky styling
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
    { name: 'Home', path: '/' },
    { name: 'Driving School', path: '/driving' },
    { name: 'Real Estate', path: '/real-estate' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#1a365d] shadow-lg border-b border-white/10 ${
        isScrolled ? 'py-3' : 'py-4'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          
          {/* Logo Name */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#319795] to-[#ed8936] p-0.5 flex items-center justify-center shadow-md shadow-slate-900/10">
              <div className="w-full h-full rounded-[10px] bg-[#1a365d] flex items-center justify-center">
                <span className="font-display font-extrabold text-lg text-white tracking-tighter">JS</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base text-white tracking-wide leading-none group-hover:text-[#ed8936] transition-colors">
                JS Business Group
              </span>
              <span className="text-[10px] text-slate-300 font-mono tracking-widest uppercase mt-0.5 leading-none">
                Driving & Real Estate
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/10 p-1 rounded-full border border-white/10">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `
                  relative px-4 py-2 rounded-full font-display font-medium text-xs tracking-wide transition-colors duration-200
                  ${isActive 
                    ? 'text-white bg-[#ed8936] shadow-md' 
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:block">
            <Link to="/contact">
              <Button color="orange" variant="primary">
                Free Consultation
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="lg:hidden">
            <button 
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#ed8936] cursor-pointer"
              aria-label="Toggle Menu"
            >
              <LucideIcon name={isMobileMenuOpen ? "X" : "Menu"} size={22} />
            </button>
          </div>

        </div>
      </Container>

      {/* Mobile Menu Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 top-[60px] bg-slate-950/80 backdrop-blur-xs z-40 lg:hidden"
            />

            {/* Menu Block */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-[60px] bottom-0 w-4/5 max-w-sm bg-slate-900 border-l border-slate-800 p-6 z-50 lg:hidden shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-6">
                <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block border-b border-slate-800 pb-2">
                  Navigation Menu
                </span>
                
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        className={`
                          flex items-center justify-between px-4 py-3.5 rounded-xl font-display font-semibold text-sm transition-all
                          ${isActive 
                            ? 'text-[#ed8936] bg-[#ed8936]/5 border border-[#ed8936]/10' 
                            : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                          }
                        `}
                      >
                        {link.name}
                        {isActive && <LucideIcon name="ChevronRight" size={16} className="text-[#ed8936]" />}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom CTA on Mobile Drawer */}
              <div className="space-y-4 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 px-4">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                    <LucideIcon name="Phone" size={14} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 leading-none">Callback Service</p>
                    <p className="text-xs font-semibold text-white mt-1">Free Consultation</p>
                  </div>
                </div>

                <Link to="/contact" className="block w-full">
                  <Button color="orange" className="w-full py-3.5">
                    Consultation Now
                  </Button>
                </Link>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
