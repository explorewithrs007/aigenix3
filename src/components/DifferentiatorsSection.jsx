import React from 'react';

export default function DifferentiatorsSection() {
  const good = ['Custom Solutions', 'Full Ownership', 'Scalable Systems', 'Transparent Pricing', 'Dedicated Support'];
  const bad = ['Vendor Lock-in', 'Hidden Costs', 'Generic Solutions', 'Subscription Dependency'];
  return (
    <section className="site-section dark-section" id="about">
      <div className="section-inner">
        <p className="section-kicker">Difference</p>
        <h2 className="editorial-heading light-heading">Built for ownership.<br />Not dependency.</h2>
        <div className="compare-grid">
          <article className="compare-card positive"><h3>Aigenix Future</h3>{good.map((item) => <p key={item}>✓ {item}</p>)}</article>
          <article className="compare-card"><h3>Typical Agencies</h3>{bad.map((item) => <p key={item}>× {item}</p>)}</article>
        </div>
      </div>
    </section>
  );
}
