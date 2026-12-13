import React from 'react'
import Navbar from '../components/Navbar.js'
import Hero_Section from '../components/Hero_Section.js'
import Hero_image from '../components/Hero_image.js'
import Services from '../components/Services.js'
import Team from '../components/Team.js'
import Pricing from '../components/Pricing.js'
import FAQ from '../components/Faq.js'

function Home() {
  return (
    <>
      <Navbar />
      <Hero_Section />
      <Hero_image />
      <Services />
      <Team />
      <Pricing />
      <FAQ />
    </>
  )
}

export default Home