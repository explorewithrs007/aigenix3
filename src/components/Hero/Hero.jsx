import React from 'react';
import { motion } from 'framer-motion';
import Button from '../Button.jsx';

export default function Hero() {
  return (
    <header className="hero section-dark" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div
        className="hero-glow hero-glow-blue"
        aria-hidden="true"
        animate={{ x: [0, 32, -12, 0], y: [0, -24, 16, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
      />
      <motion.div
        className="hero-glow hero-glow-orange"
        aria-hidden="true"
        animate={{ x: [0, -28, 18, 0], y: [0, 22, -18, 0] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
      />
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            AI Consulting New Jersey
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            Turn AI Into Business Results
          </motion.h1>
          <motion.p
            className="hero-subhead"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.22 }}
          >
            We help businesses identify, build, and launch AI systems that automate work,
            improve customer experiences, and accelerate growth.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
          >
            <Button href="#contact" variant="primary">
              Book a Consultation
            </Button>
            <Button href="#solutions" variant="secondary">
              Explore Solutions
            </Button>
          </motion.div>
        </div>
        <motion.div
          className="ai-console"
          aria-label="AI automation workflow visualization"
          initial={{ opacity: 0, scale: 0.94, y: 34 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
        >
          <div className="console-top">
            <span />
            <span />
            <span />
          </div>
          <div className="console-body">
            <div className="signal-card">
              <small>Workflow automation</small>
              <strong>72%</strong>
              <span>Manual effort reduced</span>
            </div>
            <div className="flow-lines">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="agent-node">AI Agent</div>
            <div className="mini-grid">
              <span>CRM</span>
              <span>Docs</span>
              <span>Inbox</span>
              <span>Support</span>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
