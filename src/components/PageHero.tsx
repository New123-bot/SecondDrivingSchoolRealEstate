import { ReactNode } from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';
import Container from './Container';

interface PageHeroProps {
  title: string;
  subtitle: string;
  badge?: string;
  iconName?: string;
  accentColor?: 'navy' | 'orange';
  imageBg?: string;
  children?: ReactNode;
}

export default function PageHero({
  title,
  subtitle,
  badge,
  iconName,
  accentColor = 'navy',
  imageBg,
  children
}: PageHeroProps) {
  return (
    <div className="relative overflow-hidden bg-[#1a365d] border-b border-white/10 text-white py-16 md:py-24">
      {/* Background gradients and abstract shapes */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,rgba(237,137,54,0.15),transparent_50%)]" />
      <div className="absolute -left-10 -bottom-10 w-96 h-96 rounded-full bg-slate-950/20 blur-3xl" />
      
      {imageBg && (
        <div 
          className="absolute inset-0 opacity-15 mix-blend-overlay bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${imageBg})` }}
        />
      )}

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            {badge && (
              <motion.span 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase ${
                  accentColor === 'orange' 
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                    : 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                }`}
              >
                {iconName && <LucideIcon name={iconName} className="w-3.5 h-3.5" />}
                {badge}
              </motion.span>
            )}

            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight"
              >
                {title}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-slate-400 text-lg sm:text-xl max-w-2xl font-light"
              >
                {subtitle}
              </motion.p>
            </div>

            {children && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-4 flex flex-wrap gap-4"
              >
                {children}
              </motion.div>
            )}
          </div>

          {/* Isometric Graphic Indicator or Floating Medal Emblem */}
          {iconName && (
            <div className="hidden lg:col-span-4 lg:flex justify-end">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 80, delay: 0.2 }}
                className={`p-8 rounded-3xl backdrop-blur-sm border ${
                  accentColor === 'orange'
                    ? 'bg-amber-500/5 border-amber-500/20 text-[#ed8936]'
                    : 'bg-teal-500/5 border-teal-500/20 text-teal-400'
                } shadow-2xl relative group`}
              >
                {/* Decorative glows */}
                <div className={`absolute inset-0 rounded-3xl blur-2xl opacity-10 transition-opacity group-hover:opacity-25 ${
                  accentColor === 'orange' ? 'bg-amber-500' : 'bg-teal-500'
                }`} />
                
                <LucideIcon 
                  name={iconName} 
                  className="w-24 h-24 stroke-[1.25] drop-shadow-xl" 
                />
              </motion.div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
