import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Button from './Button.jsx';

const reveal = {
  hidden: { opacity: 0, y: 32, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

const rotatingWords = ['speed', 'growth', 'efficiency', 'scale', 'intelligence'];

export default function HeroContent({ onNavigate, variant = 'pages' }) {
  const [activeWordIndex, setActiveWordIndex] = useState(0);

  const handleNavigate = (event, href) => {
    if (href.startsWith('#')) return;
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(href);
  };

  useEffect(() => {
    const rotation = window.setInterval(() => {
      setActiveWordIndex((currentIndex) => (currentIndex + 1) % rotatingWords.length);
    }, 2800);

    return () => window.clearInterval(rotation);
  }, []);

  return (
    <div className="hero-content reference-copy aigenix-hero-content">
      <motion.p
        className="hero-label reference-label"
        variants={reveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <span aria-hidden="true" />
        AI Strategy • AI Agents & Chatbots • Custom AI Software
      </motion.p>

      <motion.h1
        className="hero-title reference-title"
        variants={reveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="hero-title-line">
          Automate the{' '}
          <span className="dynamic-word" aria-live="polite">
            <span className="dynamic-word-sizer" aria-hidden="true">intelligence</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={rotatingWords[activeWordIndex]}
                className="dynamic-word-value hero-highlight"
                initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              >
                {rotatingWords[activeWordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
        <br />
        of business.
      </motion.h1>

      <motion.p
        className="hero-subtitle reference-subtitle"
        variants={reveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.62, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        We design AI agents, automation systems, and custom software that eliminate
        repetitive tasks, streamline operations, and help businesses scale intelligently.
      </motion.p>

      <motion.div
        className="hero-actions reference-actions"
        variants={reveal}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.58, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
      >
        <Button
          href={variant === 'home' ? '#contact' : '/contact'}
          variant="primary"
          data-cursor="button"
          data-cursor-label="Explore"
          onClick={(event) => handleNavigate(event, variant === 'home' ? '#contact' : '/contact')}
        >
          Book Strategy Call
        </Button>
        <Button
          href={variant === 'home' ? '#impact' : '/solutions'}
          variant="secondary"
          data-cursor="button"
          data-cursor-label="View"
          onClick={(event) => handleNavigate(event, variant === 'home' ? '#impact' : '/solutions')}
        >
          {variant === 'home' ? 'View Potential Impact' : 'Explore Solutions'}
        </Button>
      </motion.div>
    </div>
  );
}
