import React from 'react'// Import the CSS file for styling

export default function HeroImage() {
  return (
    <div className="hero-image-wrapper">
      <div className="clipped">
        <div className="hero-stat hero-stat--left">
          <span className="hero-stat-value">98%</span>
          <p>Entreprises satisfaites</p>
          <p>Efficacité et rapidité en tout temps</p>
        </div>

        <div className="hero-stat hero-stat--right">
          <span className="hero-stat-value">98%</span>
          <p>Entreprises satisfaites</p>
          <p>Efficacité et rapidité en tout temps</p>
        </div>
      </div>
    </div>
  )
}
