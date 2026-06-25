import React from 'react';
import Reveal from '../Shared/Reveal.jsx';

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <Reveal className="about-copy">
          <p className="eyebrow">About Aigenix Future</p>
          <h2 className="section-title left" id="about-title">
            Where Strategy Meets AI Execution
          </h2>
          <p>
            Aigenix Future helps businesses move from AI ideas to working AI systems. We
            combine strategy, implementation, integration, and optimization so AI becomes a
            useful operating advantage instead of a stalled experiment.
          </p>
        </Reveal>
        <Reveal className="about-panel" delay={0.12}>
          <article>
            <span>Mission</span>
            <p>Make practical AI accessible to growth-focused businesses.</p>
          </article>
          <article>
            <span>Approach</span>
            <p>Start with business value, build the right workflow, then improve through usage.</p>
          </article>
          <article>
            <span>Expertise</span>
            <p>AI agents, assistants, chatbots, automations, integrations, and support.</p>
          </article>
          <article>
            <span>Business focus</span>
            <p>Save time, improve operations, serve customers better, and grow faster.</p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
