import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Container from '../components/Container';
import Button from '../components/Button';
import LucideIcon from '../components/LucideIcon';

export default function NotFound() {
  return (
    <div className="pt-20 min-h-[90vh] flex items-center bg-slate-900 border-b border-slate-850 text-white relative overflow-hidden text-center sm:text-left">
      
      {/* Background radial overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(237,137,54,0.1),transparent_50%)] pointer-events-none" />
      <div className="absolute -left-12 -top-12 w-80 h-80 rounded-full bg-blue-900/10 blur-3xl pointer-events-none" />

      <Container className="relative z-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Main Error descriptions (Left column) */}
          <div className="space-y-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-mono font-bold uppercase tracking-widest rounded-full"
            >
              <LucideIcon name="ShieldAlert" size={13} className="text-red-400" />
              Error 404 - Section Missing
            </motion.div>

            <div className="space-y-3">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none text-white">
                Lost your way?
              </h1>
              <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-md font-light leading-relaxed">
                We couldn't locate this folder. Whether you made an incorrect turn on the road or searched for an unlisted property, let's navigate you back onto the map safely.
              </p>
            </div>

            {/* Anchors shortcuts list */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link to="/">
                <Button color="orange" variant="primary" className="py-3 px-6 w-full sm:w-auto">
                  Back to Home
                </Button>
              </Link>
              
              <Link to="/driving">
                <Button color="navy" variant="secondary" className="py-3 px-6 w-full sm:w-auto text-teal-400 bg-teal-500/5 hover:bg-teal-500/15 border border-teal-500/15">
                  Driving Academy
                </Button>
              </Link>

              <Link to="/real-estate">
                <Button color="navy" variant="secondary" className="py-3 px-6 w-full sm:w-auto text-amber-400 bg-amber-500/5 hover:bg-amber-500/15 border border-amber-500/15">
                  Real Estate Listings
                </Button>
              </Link>
            </div>
          </div>

          {/* Isometric Lost car / house vector block (Right column) */}
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 90, delay: 0.2 }}
              className="w-72 h-72 sm:w-80 sm:h-80 rounded-2xl bg-slate-950/40 border border-slate-800 flex items-center justify-center shadow-2xl relative"
            >
              <div className="absolute top-4 left-4 font-mono text-[10px] text-slate-500 tracking-widest uppercase">Navigation Radar</div>
              
              <div className="relative">
                {/* Visual road lanes lines */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-1 bg-slate-800 border-dashed border-b border-slate-700 pointer-events-none" />
                
                {/* Spinning GPS pin indicator icon */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                  className="flex gap-4 relative z-10"
                >
                  <div className="w-16 h-16 rounded-2xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center text-teal-400 shadow-lg">
                    <LucideIcon name="Car" size={28} />
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 shadow-lg">
                    <LucideIcon name="Home" size={28} />
                  </div>
                </motion.div>
              </div>

              {/* Glowing signal ring circles on backdrop */}
              <div className="absolute w-40 h-40 rounded-full border border-slate-800 animate-ping opacity-5" />
            </motion.div>
          </div>

        </div>
      </Container>
    </div>
  );
}
