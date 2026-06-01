import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  color?: 'navy' | 'orange' | 'teal' | 'gold';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  id?: string;
}

export default function Button({
  children,
  variant = 'primary',
  color = 'navy',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  id
}: ButtonProps) {
  
  // Base styles
  const baseStyle = "inline-flex items-center justify-center font-display font-semibold text-sm rounded-xl px-5 py-3 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  // Color specifications for navy
  const navyPrimary = "bg-[#1a365d] hover:bg-[#142a4a] text-white focus:ring-[#1a365d]";
  const navySecondary = "bg-[#f0f4f8] hover:bg-[#e1e9f0] text-[#1a365d] focus:ring-[#1a365d]";
  const navyOutline = "border border-slate-300 hover:border-[#1a365d] text-slate-700 hover:text-[#1a365d] focus:ring-[#1a365d]";

  // Color specifications for orange
  const orangePrimary = "bg-[#ed8936] hover:bg-[#dd7826] text-white focus:ring-[#ed8936]";
  const orangeSecondary = "bg-[#fff5eb] hover:bg-[#ffead4] text-[#ed8936] focus:ring-[#ed8936]";
  const orangeOutline = "border border-amber-200 hover:border-[#ed8936] text-amber-900 hover:text-[#ed8936] focus:ring-[#ed8936]";

  // Color specifications for teal (Driving Academy theme)
  const tealPrimary = "bg-[#319795] hover:bg-[#287d7b] text-white focus:ring-[#319795]";
  const tealSecondary = "bg-[#e6fffa] hover:bg-[#b2f5ea] text-[#319795] focus:ring-[#319795]";
  const tealOutline = "border border-teal-200 hover:border-[#319795] text-teal-800 hover:text-[#319795] focus:ring-[#319795]";

  // Color specifications for gold (Real Estate theme)
  const goldPrimary = "bg-[#d69e2e] hover:bg-[#b78521] text-white focus:ring-[#d69e2e]";
  const goldSecondary = "bg-[#fefcbf] hover:bg-[#f6e05e] text-[#b7791f] focus:ring-[#d69e2e]";
  const goldOutline = "border border-[#d69e2e]/20 hover:border-[#d69e2e] text-[#b7791f] hover:text-[#d69e2e] focus:ring-[#d69e2e]";

  // White spec
  const whitePrimary = "bg-white text-[#1a365d] hover:bg-slate-50 shadow-sm focus:ring-white";

  let variantClass = '';
  if (variant === 'white') {
    variantClass = whitePrimary;
  } else if (color === 'navy') {
    if (variant === 'primary') variantClass = navyPrimary;
    if (variant === 'secondary') variantClass = navySecondary;
    if (variant === 'outline') variantClass = navyOutline;
  } else if (color === 'orange') {
    if (variant === 'primary') variantClass = orangePrimary;
    if (variant === 'secondary') variantClass = orangeSecondary;
    if (variant === 'outline') variantClass = orangeOutline;
  } else if (color === 'teal') {
    if (variant === 'primary') variantClass = tealPrimary;
    if (variant === 'secondary') variantClass = tealSecondary;
    if (variant === 'outline') variantClass = tealOutline;
  } else {
    if (variant === 'primary') variantClass = goldPrimary;
    if (variant === 'secondary') variantClass = goldSecondary;
    if (variant === 'outline') variantClass = goldOutline;
  }

  return (
    <motion.button
      id={id}
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${variantClass} ${className}`}
    >
      {children}
    </motion.button>
  );
}
