import React, { useLayoutEffect, useRef, useState } from 'react'

function Navbar() {
  const navItems = ['Accueil', 'Soins', 'L’équipe', 'Tarifs', 'FAQ']
  const [activeIndex, setActiveIndex] = useState(0)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const navLinksRef = useRef<HTMLDivElement>(null)
  const navLinkRefs = useRef<(HTMLAnchorElement | null)[]>([])

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const container = navLinksRef.current
      const activeLink = navLinkRefs.current[activeIndex]

      if (!container || !activeLink) return

      const containerRect = container.getBoundingClientRect()
      const linkRect = activeLink.getBoundingClientRect()

      setIndicator({
        left: linkRect.left - containerRect.left - 10,
        width: linkRect.width + 20
      })
    }

    updateIndicator()
    window.addEventListener('resize', updateIndicator)

    return () => window.removeEventListener('resize', updateIndicator)
  }, [activeIndex])

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Navigation principale">
        <a className="brand" href="#" aria-label="Dentails - Accueil">
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M8.1 3.5c1.2 0 2.1.6 3.9.6s2.7-.6 3.9-.6c2.2 0 3.6 1.7 3.6 4.1 0 2.1-.8 3.5-1.5 5.2-.8 2-1.1 4.9-2.5 7-.6.9-1.8.7-2-.5l-.5-3.1c-.2-1.2-.7-1.8-1-1.8s-.8.6-1 1.8l-.5 3.1c-.2 1.2-1.4 1.4-2 .5-1.4-2.1-1.7-5-2.5-7-.7-1.7-1.5-3.1-1.5-5.2 0-2.4 1.4-4.1 3.6-4.1Z" />
              <path d="M8.5 6.2c.8.5 1.9.8 3.5.8 1.5 0 2.7-.3 3.5-.8" />
            </svg>
          </span>
          <span className="brand-name">Dentails</span>
        </a>

        <div className="nav-links" ref={navLinksRef}>
          <span
            className="nav-active-pill"
            style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
            aria-hidden="true"
          />

          {navItems.map((item, index) => (
            <a
              key={item}
              ref={(element) => {
                navLinkRefs.current[index] = element
              }}
              className={index === activeIndex ? 'nav-link active' : 'nav-link'}
              href={`#${item.toLowerCase().replace(/’/g, '-')}`}
              onClick={() => setActiveIndex(index)}
            >
              {item}
            </a>
          ))}
        </div>

        <a className="appointment-button" href="#rendez-vous">
          <span>Rendez-vous</span>
          <span className="arrow-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </nav>
    </header>
  )
}

export default Navbar