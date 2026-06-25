import React, { useEffect, useMemo, useState } from 'react';
import MagneticCursor from './components/MagneticCursor.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import SmoothScroll from './components/SmoothScroll.jsx';
import {
  AboutPage,
  ContactPage,
  HomePage,
  ServicePage,
  servicePages,
  SolutionsPage
} from './pages/SitePages.jsx';

const routes = {
  '/': HomePage,
  '/services': SolutionsPage,
  '/solutions': SolutionsPage,
  '/services/ai-strategy': (props) => <ServicePage {...props} service={servicePages['ai-strategy']} />,
  '/services/ai-agents': (props) => <ServicePage {...props} service={servicePages['ai-agents']} />,
  '/services/workflow-automation': (props) => <ServicePage {...props} service={servicePages['workflow-automation']} />,
  '/services/systems-integrations': (props) => <ServicePage {...props} service={servicePages.integrations} />,
  '/services/custom-ai-software': (props) => <ServicePage {...props} service={servicePages['custom-software']} />,
  '/services/growth-systems': (props) => <ServicePage {...props} service={servicePages['growth-systems']} />,
  '/solutions/ai-strategy': (props) => <ServicePage {...props} service={servicePages['ai-strategy']} />,
  '/solutions/ai-agents': (props) => <ServicePage {...props} service={servicePages['ai-agents']} />,
  '/solutions/ai-agents-chatbots': (props) => <ServicePage {...props} service={servicePages['ai-agents']} />,
  '/solutions/workflow-automation': (props) => <ServicePage {...props} service={servicePages['workflow-automation']} />,
  '/solutions/systems-integrations': (props) => <ServicePage {...props} service={servicePages.integrations} />,
  '/solutions/custom-ai-software': (props) => <ServicePage {...props} service={servicePages['custom-software']} />,
  '/solutions/growth-systems': (props) => <ServicePage {...props} service={servicePages['growth-systems']} />,
  '/about': AboutPage,
  '/contact': ContactPage
};

function normalizePath(pathname) {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  return routes[cleanPath] ? cleanPath : '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname));
  const Page = useMemo(() => routes[currentPath] || HomePage, [currentPath]);

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    window.requestAnimationFrame(() => {
      if (window.__aigenixScrollTo) {
        window.__aigenixScrollTo(0, { immediate: true });
        return;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }, [currentPath]);

  const navigate = (href) => {
    const nextPath = normalizePath(href);
    if (nextPath !== currentPath) {
      window.history.pushState({}, '', nextPath);
      setCurrentPath(nextPath);
    }
    window.requestAnimationFrame(() => {
      if (window.__aigenixScrollTo) {
        window.__aigenixScrollTo(0, { immediate: true });
        return;
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  return (
    <>
      <SmoothScroll />
      <MagneticCursor />
      {currentPath !== '/' ? <Navbar currentPath={currentPath} onNavigate={navigate} /> : null}
      <div className={`page-wrapper ${currentPath === '/' ? 'page-wrapper-home' : 'page-wrapper-inner'}`}>
        <Page onNavigate={navigate} currentPath={currentPath} />
      </div>
      <Footer onNavigate={navigate} />
    </>
  );
}
