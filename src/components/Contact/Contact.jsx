import React from 'react';
import Reveal from '../Shared/Reveal.jsx';
import Button from '../Button.jsx';

export default function Contact() {
  return (
    <section className="section contact-section section-dark" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <Reveal className="contact-copy">
          <p className="eyebrow">Start here</p>
          <h2 className="section-title left" id="contact-title">
            Let's Build Your AI Advantage
          </h2>
          <p>
            Tell us where your team is losing time or where growth is being slowed down.
            We will help identify the AI systems worth building first.
          </p>
          <div className="contact-details">
            <span>New Jersey, United States</span>
            <a href="mailto:hello@aigenixfuture.com">hello@aigenixfuture.com</a>
          </div>
        </Reveal>
        <Reveal className="contact-card" delay={0.1}>
          <form name="consultation" aria-label="Consultation request form">
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Company
              <input name="company" type="text" autoComplete="organization" />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label className="full">
              Message
              <textarea name="message" rows="5" required />
            </label>
            <Button as="button" type="submit" variant="primary" className="full">
              Schedule a Consultation
            </Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
