import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  variant = 'default',
  hover = false,
  ...props 
}) => {
  const baseStyle = "rounded-2xl overflow-hidden";
  
  const variants = {
    default: "bg-white border border-slate-100 shadow-sm",
    glass: "glass",
    blue: "bg-brand-50 border border-brand-100",
    gradient: "bg-gradient-to-br from-brand-600 to-indigo-700 text-white shadow-xl"
  };

  const hoverStyle = hover ? "transition-all duration-300 hover:shadow-lg hover:-translate-y-1" : "";

  return (
    <motion.div 
      className={`${baseStyle} ${variants[variant]} ${hoverStyle} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
