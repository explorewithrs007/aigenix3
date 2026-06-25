import React from 'react';
import About from '../../components/About/About.jsx';
import CaseStudies from '../../components/CaseStudies/CaseStudies.jsx';
import Contact from '../../components/Contact/Contact.jsx';
import FAQ from '../../components/FAQ/FAQ.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import Hero from '../../components/Hero/Hero.jsx';
import Industries from '../../components/Industries/Industries.jsx';
import Navbar from '../../components/Navbar/Navbar.jsx';
import Process from '../../components/Process/Process.jsx';
import Services from '../../components/Services/Services.jsx';
import WhyChooseUs from '../../components/WhyChooseUs/WhyChooseUs.jsx';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Industries />
        <Services />
        <Process />
        <WhyChooseUs />
        <CaseStudies />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
