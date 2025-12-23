'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  padding?: boolean;
}

export default function Card({
  children,
  onClick,
  className = '',
  padding = true,
}: CardProps) {
  const baseStyles = 'bg-white rounded-ios-lg ios-shadow';
  const paddingStyle = padding === false ? '' : 'p-4';
  const clickableStyle = onClick ? 'cursor-pointer active:scale-[0.98]' : '';

  return (
    <motion.div
      whileTap={onClick ? { scale: 0.98 } : undefined}
      onClick={onClick}
      className={`${baseStyles} ${paddingStyle} ${clickableStyle} ${className}`}
    >
      {children}
    </motion.div>
  );
}

