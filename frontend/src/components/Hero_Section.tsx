import React from 'react'

function Hero_Section() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <p className="hero-eyebrow">Un cabinet qui vous écoute, vous soigne et vous accompagne.</p>

      <h1 id="hero-title" className="hero-title">
        <span>Votre sourire,</span>
        <span>entre de bonnes mains</span>
      </h1>

      <p className="hero-description">
        Des soins dentaires modernes, une équipe à l'écoute et des technologies de pointe<br className="desktop-break" />
        pour un sourire en bonne santé, dans un cadre rassurant et sans stress.
      </p>

      <a className="hero-button" href="#rendez-vous">
        <span>Prendre rendez-vous</span>
        <span className="hero-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </a>
    </section>
  )
}

export default Hero_Section