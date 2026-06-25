import React from 'react';
import { motion } from 'framer-motion';
import { navigation } from '../../data/siteData.js';
import Button from '../Button.jsx';

export default function Navbar() {
  return (
    <motion.div
      className="nav-shell"
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="Aigenix Future home">
          <span className="brand-mark">AF</span>
          <span>Aigenix Future</span>
        </a>
        <div className="nav-links">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <Button href="#contact" variant="primary">
          Book a Consultation
        </Button>
      </nav>
    </motion.div>
  );
}
