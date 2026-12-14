import React from 'react';
import Navbar from '../components/Navbar.js';
import Hero_Section from '../components/Hero_Section.js';
import Hero_image from '../components/Hero_image.js';
import Services from '../components/Services.js';
import Team from '../components/Team.js';
import Pricing from '../components/Pricing.js';
import FAQ from '../components/Faq.js';
import { Reveal, ScrollProgress } from '../components/Reveal.js';

function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Reveal><Hero_Section /></Reveal>
      <Reveal delay={80}><Hero_image /></Reveal>
      <Reveal><Services /></Reveal>
      <Reveal><Team /></Reveal>
      <Reveal><Pricing /></Reveal>
      <Reveal><FAQ /></Reveal>
    </>
  );
}

export default Home;
