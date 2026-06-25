import React from 'react';
import Button from './Button.jsx';

export default function CTASection() {
  return (
    <section className="site-section dark-section" id="contact">
      <div className="section-inner final-cta">
        <p className="section-kicker">Start building</p>
        <h2 className="editorial-heading light-heading">Ready to automate growth?</h2>
        <p>Let's build intelligent systems that work while you focus on scaling your business.</p>
        <div className="hero-actions center">
          <Button href="mailto:hello@aigenixfuture.com?subject=Strategy%20Call" variant="primary">Book Strategy Call</Button>
          <Button href="#impact" variant="secondary">View Potential Impact</Button>
        </div>
      </div>
    </section>
  );
}
