import React from 'react';
import { motion } from 'framer-motion';

const footerNavigation = [
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];

const footerSolutions = [
  { label: 'AI Strategy', href: '/services/ai-strategy' },
  { label: 'AI Agents & Chatbots', href: '/services/ai-agents' },
  { label: 'Workflow Automation', href: '/services/workflow-automation' },
  { label: 'Systems Integrations', href: '/services/systems-integrations' },
  { label: 'Custom AI Software', href: '/services/custom-ai-software' },
  { label: 'Growth Systems', href: '/services/growth-systems' }
];

export default function Footer({ onNavigate }) {
  const handleNavigate = (event, href) => {
    if (!onNavigate || href.startsWith('mailto:') || href.startsWith('http')) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <motion.footer
      className="footer-section"
      initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="section-inner footer-grid">
        <div className="footer-brand-column">
          <a href="/" className="footer-brand" aria-label="Aigenix Future home" onClick={(event) => handleNavigate(event, '/')}>
            <span className="footer-brand-mark">AF</span>
            <span>Aigenix Future</span>
          </a>
          <p>
            Practical AI systems for businesses that want to automate operations,
            accelerate growth, and scale confidently.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h3>Navigation</h3>
          {footerNavigation.map((link) => (
            <a key={link.label} href={link.href} onClick={(event) => handleNavigate(event, link.href)}>{link.label}</a>
          ))}
        </nav>

        <nav aria-label="Footer solutions">
          <h3>Solutions</h3>
          {footerSolutions.map((link) => (
            <a key={link.label} href={link.href} onClick={(event) => handleNavigate(event, link.href)}>{link.label}</a>
          ))}
        </nav>

        <nav aria-label="Contact Aigenix Future">
          <h3>Contact</h3>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:hello@aigenixfuture.com">hello@aigenixfuture.com</a>
          <span className="footer-location">New Jersey, United States</span>
          <a href="/contact" onClick={(event) => handleNavigate(event, '/contact')}>Book Strategy Call</a>
        </nav>
      </div>

      <div className="section-inner footer-bottom">
        <span>© 2026 Aigenix Future. All rights reserved.</span>
      </div>
    </motion.footer>
  );
}
