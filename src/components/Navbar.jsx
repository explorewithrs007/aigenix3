import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';

function ChevronDownIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];

const solutionLinks = [
  {
    label: 'AI Strategy',
    href: '/services/ai-strategy',
    description: 'Identify high-value AI opportunities and implementation roadmap.'
  },
  {
    label: 'AI Agents & Chatbots',
    href: '/services/ai-agents',
    description: 'Deploy intelligent agents for support, sales, and operations.'
  },
  {
    label: 'Workflow Automation',
    href: '/services/workflow-automation',
    description: 'Automate repetitive operational processes across teams.'
  },
  {
    label: 'Systems Integrations',
    href: '/services/systems-integrations',
    description: 'Connect AI with your existing business systems.'
  },
  {
    label: 'Custom AI Software',
    href: '/services/custom-ai-software',
    description: 'Tailored AI-powered software built around your workflows.'
  },
  {
    label: 'Growth Systems',
    href: '/services/growth-systems',
    description: 'Build connected systems that improve acquisition, follow-up, and scale.'
  }
];

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const solutionsActive = currentPath === '/solutions' || currentPath === '/services' || currentPath.startsWith('/solutions/') || currentPath.startsWith('/services/');

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileSolutionsOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavigate = (event, href) => {
    if (!onNavigate) return;
    event.preventDefault();
    closeMenu();
    onNavigate(href);
  };

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className={`site-nav ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
        <a href="/" className="site-brand" aria-label="Aigenix Future home" onClick={(event) => handleNavigate(event, '/')}>
          <span className="site-brand-mark">AF</span>
          <span className="site-brand-name">Aigenix Future</span>
        </a>

        <div className="site-nav-links">
          <a
            href="/"
            className={currentPath === '/' ? 'is-active' : ''}
            data-cursor="link"
            data-magnetic
            onClick={(event) => handleNavigate(event, '/')}
          >
            Home
          </a>

          <div className="site-nav-dropdown">
            <a
              href="/solutions"
              className={solutionsActive ? 'is-active' : ''}
              data-cursor="link"
              data-magnetic
              onClick={(event) => handleNavigate(event, '/solutions')}
            >
              Solutions <ChevronDownIcon className="site-nav-chevron" />
            </a>
            <div className="site-dropdown-panel">
              {solutionLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={currentPath === item.href ? 'is-active' : ''}
                  onClick={(event) => handleNavigate(event, item.href)}
                >
                  <span className="site-dropdown-title">{item.label}</span>
                  <span className="site-dropdown-description">{item.description}</span>
                </a>
              ))}
            </div>
          </div>

          {navItems.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={currentPath === item.href ? 'is-active' : ''}
              data-cursor="link"
              data-magnetic
              onClick={(event) => handleNavigate(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="site-nav-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <Button
          href="/contact"
          data-cursor="button"
          data-cursor-label="View"
          onClick={(event) => handleNavigate(event, '/contact')}
        >
          Book Strategy Call
        </Button>
      </nav>

      <motion.button
        type="button"
        className="site-mobile-backdrop"
        aria-label="Close navigation menu"
        initial={false}
        animate={menuOpen ? { opacity: 1, pointerEvents: 'auto' } : { opacity: 0, pointerEvents: 'none' }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={closeMenu}
      />

      <motion.div
        className="site-mobile-menu"
        initial={false}
        animate={menuOpen ? { opacity: 1, y: 0, pointerEvents: 'auto' } : { opacity: 0, y: -20, pointerEvents: 'none' }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      >
        <div className="site-mobile-menu-header">
          <a href="/" className="site-mobile-brand" aria-label="Aigenix Future home" onClick={(event) => handleNavigate(event, '/')}>
            <span className="site-brand-mark">AF</span>
            <span>Aigenix Future</span>
          </a>
          <motion.button
            type="button"
            className="site-mobile-close"
            aria-label="Close navigation menu"
            initial={false}
            animate={menuOpen ? { opacity: 1, rotate: 0 } : { opacity: 0, rotate: -90 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={closeMenu}
          >
            <span />
            <span />
          </motion.button>
        </div>

        <nav className="site-mobile-menu-links" aria-label="Mobile navigation">
          <a href="/" className={currentPath === '/' ? 'is-active' : ''} onClick={(event) => handleNavigate(event, '/')}>
            Home
          </a>
          <div className="site-mobile-accordion">
            <button
              type="button"
              className={solutionsActive ? 'is-active' : ''}
              onClick={() => setMobileSolutionsOpen((open) => !open)}
            aria-expanded={mobileSolutionsOpen}
          >
              Solutions <ChevronDownIcon className={`site-mobile-chevron ${mobileSolutionsOpen ? 'is-open' : ''}`} />
            </button>
            <motion.div
              initial={false}
              animate={mobileSolutionsOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <a href="/solutions" onClick={(event) => handleNavigate(event, '/solutions')}>Overview</a>
              {solutionLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={currentPath === item.href ? 'is-active' : ''}
                  onClick={(event) => handleNavigate(event, item.href)}
                >
                  <span className="site-mobile-menu-title">{item.label}</span>
                  <span className="site-mobile-menu-description">{item.description}</span>
                </a>
              ))}
            </motion.div>
          </div>
          {navItems.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={currentPath === item.href ? 'is-active' : ''}
              onClick={(event) => handleNavigate(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="site-mobile-menu-cta">
          <Button
            href="/contact"
            data-cursor="button"
            data-cursor-label="View"
            onClick={(event) => handleNavigate(event, '/contact')}
          >
            Book Strategy Call
          </Button>
        </div>
      </motion.div>
    </motion.header>
  );
}
