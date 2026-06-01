import React from 'react';
import { motion } from 'motion/react';
import LucideIcon from './LucideIcon';

interface TestimonialCardProps {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  businessType: 'driving' | 'realestate';
  key?: string;
}

export default function TestimonialCard({
  name,
  role,
  text,
  rating,
  businessType
}: TestimonialCardProps) {
  
  const accentTheme = {
    driving: {
      border: 'border-l-4 border-l-teal-500',
      tagBg: 'bg-teal-50 text-teal-700 border-teal-100',
      badgeLabel: 'Driving Student',
      icon: 'Car'
    },
    realestate: {
      border: 'border-l-4 border-l-amber-500',
      tagBg: 'bg-amber-50 text-amber-800 border-amber-100',
      badgeLabel: 'Home Buyer/Seller',
      icon: 'Home'
    }
  }[businessType];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      className={`bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md border border-slate-100 transition-all duration-300 relative flex flex-col justify-between ${accentTheme.border}`}
    >
      <div>
        {/* Rating and Division Tag */}
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-0.5" aria-label={`Rating: ${rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, index) => (
              <LucideIcon
                key={index}
                name="Star"
                size={14}
                className={index < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
              />
            ))}
          </div>

          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${accentTheme.tagBg}`}>
            <LucideIcon name={accentTheme.icon} size={11} />
            {accentTheme.badgeLabel}
          </span>
        </div>

        {/* Testimonial Quote */}
        <p className="text-slate-600 font-sans italic text-sm sm:text-base leading-relaxed mb-6">
          "{text}"
        </p>
      </div>

      {/* User Information */}
      <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-display font-bold text-sm border border-slate-200">
          {name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h4 className="font-display font-semibold text-sm text-slate-900 leading-none">
            {name}
          </h4>
          <span className="text-xs text-slate-500 mt-1 inline-block">
            {role}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
