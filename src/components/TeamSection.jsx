import React from 'react';
import { team } from '../data/websiteData.js';

export default function TeamSection() {
  return (
    <section className="site-section dark-section">
      <div className="section-inner">
        <p className="section-kicker">Team</p>
        <h2 className="editorial-heading light-heading">Built by experts.<br />Driven by innovation.</h2>
        <div className="team-grid">
          {team.map(([role, expertise], index) => (
            <article className="team-card" key={role}>
              <div className="portrait">{index + 1}</div>
              <h3>{role}</h3>
              <p>{expertise}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
