import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import LucideIcon from './LucideIcon';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  iconName: string;
  duration?: string;
  price?: string;
  badge?: string;
  linkUrl: string;
  accentColor?: 'teal' | 'gold' | 'orange';
  key?: string;
}

export default function ServiceCard({
  title,
  description,
  iconName,
  duration,
  price,
  badge,
  linkUrl,
  accentColor = 'teal'
}: ServiceCardProps) {
  
  // Custom theme colors for icons
  const iconTheme = {
    teal: 'bg-teal-50 text-teal-600 border border-teal-100',
    gold: 'bg-amber-50 text-[#d69e2e] border border-amber-100',
    orange: 'bg-orange-50 text-[#ed8936] border border-orange-100'
  }[accentColor];

  const hoverHighlight = {
    teal: 'group-hover:border-teal-400 group-hover:text-teal-600',
    gold: 'group-hover:border-amber-400 group-hover:text-amber-600',
    orange: 'group-hover:border-orange-400 group-hover:text-orange-500'
  }[accentColor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className="group bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 hover:border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
    >
      <div>
        {/* Dynamic Badge */}
        {badge && (
          <span className="absolute top-4 right-4 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
            {badge}
          </span>
        )}

        {/* Brand Icon Circle */}
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105 ${iconTheme}`}>
          <LucideIcon name={iconName} size={22} strokeWidth={1.75} />
        </div>

        {/* Content */}
        <h3 className="font-display font-semibold text-lg text-slate-900 mb-3 group-hover:text-[#1a365d] transition-colors">
          {title}
        </h3>
        
        <p className="text-slate-500 text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>

      {/* Meta indicators and action */}
      <div className="pt-4 border-t border-slate-50">
        {(duration || price) && (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            {duration && (
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                <LucideIcon name="Clock" size={13} className="text-slate-400" />
                {duration}
              </div>
            )}
            {price && (
              <span className="font-display font-semibold text-sm text-slate-900 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1">
                {price}
              </span>
            )}
          </div>
        )}

        <Link 
          to={linkUrl}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 ${hoverHighlight} transition-all duration-200`}
        >
          Learn More
          <LucideIcon 
            name="ArrowRight" 
            size={14} 
            className="transition-transform duration-200 group-hover:translate-x-1" 
          />
        </Link>
      </div>
    </motion.div>
  );
}
