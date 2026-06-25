import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar.jsx';
import HeroContent from './HeroContent.jsx';
import HeroVisual from './HeroVisual.jsx';

export default function Hero({ currentPath = '/', onNavigate, showNavbar = false }) {
  return (
    <motion.section
      className="enterprise-hero aigenix-hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {showNavbar ? <Navbar currentPath={currentPath} onNavigate={onNavigate} /> : null}
      <main id="home" className="hero-shell aigenix-hero-shell">
        <HeroContent onNavigate={onNavigate} variant={showNavbar ? 'home' : 'pages'} />
        <HeroVisual />
      </main>
    </motion.section>
  );
}
