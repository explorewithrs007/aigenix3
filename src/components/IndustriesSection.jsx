import React from 'react';
import { industries } from '../data/websiteData.js';

export default function IndustriesSection() {
  return (
    <section className="site-section light-section" id="industries">
      <div className="section-inner">
        <p className="section-kicker purple">Industries</p>
        <h2 className="editorial-heading">Solutions tailored<br />for every industry.</h2>
        <div className="industry-grid">
          {industries.map(([name, useCase]) => (
            <article className="industry-tile" key={name}>
              <h3>{name}</h3>
              <p>{useCase}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
