import React from 'react';
import { motion } from 'framer-motion';

export default function Button({
  as = 'a',
  variant = 'primary',
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const Component = as === 'button' ? motion.button : motion.a;
  const buttonClassName = ['button', `button-${variant}`, className].filter(Boolean).join(' ');

  return (
    <Component
      className={buttonClassName}
      type={as === 'button' ? type : undefined}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      data-cursor="button"
      data-magnetic
      {...props}
    >
      {children}
    </Component>
  );
}
