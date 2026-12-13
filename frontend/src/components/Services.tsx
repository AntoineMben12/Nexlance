import { useState } from 'react'
import './Services.css'

interface Service {
  id: number
  title: string
  description: string
  image?: string
  icon?: string
  theme: 'image' | 'light'
}

const services: Service[] = [
  {
    id: 1,
    title: "L'orthodontie pas à pas",
    description:
      "Alignement, gouttières, appareils discrets : découvrez chaque étape de votre traitement.",
    image:
      'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85',
    theme: 'image'
  },
  {
    id: 2,
    title: 'Un blanchiment tout en douceur',
    description:
      'Retrouvez un sourire éclatant grâce à nos solutions de blanchiment adaptées.',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=85',
    theme: 'image'
  },
  {
    id: 3,
    title: 'Rassurer les plus jeunes',
    description:
      'Un accompagnement bienveillant pour faire découvrir les soins dentaires aux enfants.',
    icon: '✳',
    theme: 'light'
  },
  {
    id: 4,
    title: 'Des prothèses naturelles',
    description:
      'Des solutions modernes et personnalisées pour retrouver confort et confiance.',
    image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=85',
    theme: 'image'
  }
]

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')

  const activeService = services[activeIndex]

  const changeService = (index: number, dir: 'next' | 'prev') => {
    if (index === activeIndex) return
    setDirection(dir)
    setActiveIndex(index)
  }

  const next = () => {
    changeService((activeIndex + 1) % services.length, 'next')
  }

  const previous = () => {
    changeService((activeIndex - 1 + services.length) % services.length, 'prev')
  }

  const selectService = (index: number) => {
    const dir = index > activeIndex ? 'next' : 'prev'
    changeService(index, dir)
  }

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <header className="services-header">
          <span className="services-label">
            <span className="label-plus">+</span>
            Nos réalisations
          </span>
          <h2>Découvrez Nos Réalisations</h2>
        </header>

        <div className="services-content">
          <div className="featured-wrapper">
            <article key={activeService.id} className={`featured-card slide-${direction}`}>
              {activeService.image ? (
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="featured-image"
                />
              ) : (
                <div className="featured-placeholder">
                  <span>{activeService.icon}</span>
                </div>
              )}

              <div className="featured-overlay" />

              <div className="featured-content">
                <h3>{activeService.title}</h3>
                <p>{activeService.description}</p>
              </div>

              <button
                className="featured-arrow"
                onClick={next}
                aria-label="Service suivant"
                type="button"
              >
                ←
              </button>
            </article>

            <div className="services-navigation">
              <button
                onClick={previous}
                className="nav-button"
                aria-label="Service précédent"
                type="button"
              >
                ←
              </button>
              <button
                onClick={next}
                className="nav-button"
                aria-label="Service suivant"
                type="button"
              >
                →
              </button>
            </div>
          </div>

          <div className="services-right">
            <div key={activeIndex} className={`services-cards slide-${direction}`}>
              {services.map((service, index) => {
                if (index === activeIndex) return null

                return (
                  <article
                    key={service.id}
                    className={`service-card ${service.theme === 'light' ? 'service-card-light' : ''}`}
                    onClick={() => selectService(index)}
                  >
                    {service.image && (
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                      />
                    )}

                    <div className="service-card-overlay" />
                    <h3>{service.title}</h3>

                    {service.icon && (
                      <span className="service-icon">{service.icon}</span>
                    )}

                    <button
                      className="service-card-arrow"
                      aria-label={`Découvrir ${service.title}`}
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        selectService(index)
                      }}
                    >
                      →
                    </button>
                  </article>
                )
              })}
            </div>

            <div className="services-bottom">
              <p>
                Découvrez des histoires de patients et des soins qui redonnent
                le sourire. Des implants à l'orthodontie, plongez dans des
                parcours réels qui informent, rassurent et accompagnent.
              </p>

              <a href="#equipe" className="services-cta">
                <span>Découvrez notre équipe</span>
                <span className="cta-arrow">→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="services-pagination">
          {services.map((service, index) => (
            <button
              key={service.id}
              className={`pagination-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => selectService(index)}
              aria-label={`Afficher ${service.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              type="button"
            />
          ))}
        </div>
      </div>
    </section>
  )
}