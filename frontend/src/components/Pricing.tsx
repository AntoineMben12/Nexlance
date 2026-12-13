
import "./Pricing.css";

interface PricingItem {
  name: string;
  price: string;
}

interface PricingPlan {
  id: number;
  title: string;
  subtitle: string;
  startingPrice: string;
  items: PricingItem[];
  featured?: boolean;
  badge?: string;
}

const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    title: "Prévention",
    subtitle: "Communiquer et prendre soin de votre sourire",
    startingPrice: "10 000 F",
    items: [
      { name: "Consultation et bilan", price: "10 000 F" },
      { name: "Détartrage", price: "25 000 F" },
      { name: "Radio panoramique", price: "12 000 F" },
      { name: "Application de fluor", price: "8 000 F" },
    ],
  },
  {
    id: 2,
    title: "Soins courants",
    subtitle: "Soigner et préserver vos dents",
    startingPrice: "15 000 F",
    featured: true,
    badge: "Le plus demandé",
    items: [
      { name: "Soin de carie", price: "20 000 F" },
      { name: "Dévitalisation", price: "45 000 F" },
      { name: "Extraction simple", price: "15 000 F" },
      { name: "Couronne céramique", price: "120 000 F" },
    ],
  },
  {
    id: 3,
    title: "Esthétique & orthodontie",
    subtitle: "Un sourire aligné et éclatant",
    startingPrice: "15 000 F",
    items: [
      { name: "Bilan orthodontique", price: "15 000 F" },
      { name: "Blanchiment au cabinet", price: "90 000 F" },
      { name: "Facette (par dent)", price: "150 000 F" },
      { name: "Implant dentaire", price: "350 000 F" },
    ],
  },
];

interface PricingCardProps {
  plan: PricingPlan;
}

function PricingCard({ plan }: PricingCardProps) {
  return (
    <article
      className={`pricing-card ${
        plan.featured ? "pricing-card-featured" : ""
      }`}
    >
      {/* CARD HEADER */}
      <div className="pricing-card-header">

        <div className="pricing-card-heading">
          <h3>{plan.title}</h3>

          {plan.badge && (
            <span className="pricing-badge">
              {plan.badge}
            </span>
          )}
        </div>

        <p className="pricing-subtitle">
          {plan.subtitle}
        </p>

        {/* STARTING PRICE */}
        <div className="pricing-starting">
          <span>À partir de</span>
          <strong>{plan.startingPrice}</strong>
        </div>

      </div>

      {/* PRICE LIST */}
      <div className="pricing-list">

        {plan.items.map((item, index) => (
          <div
            className="pricing-item"
            key={`${plan.id}-${index}`}
          >
            <span className="pricing-item-name">
              {item.name}
            </span>

            <strong className="pricing-item-price">
              {item.price}
            </strong>
          </div>
        ))}

      </div>

      {/* APPOINTMENT BUTTON */}
      <a
        href="#contact"
        className="pricing-button"
        aria-label={`Prendre rendez-vous pour ${plan.title}`}
      >
        <span>Prendre rendez-vous</span>

        <span className="pricing-button-arrow">
          →
        </span>
      </a>

    </article>
  );
}

export default function Pricing() {
  return (
    <section className="pricing-section" id="tarifs">

      <div className="pricing-container">

        {/* SECTION HEADER */}
        <header className="pricing-header">

          <span className="pricing-eyebrow">
            NOS TARIFS
          </span>

          <h2>
            Des prix clairs,
            <span> sans mauvaise surprise.</span>
          </h2>

          <p>
            Les tarifs affichés sont nos tarifs indicatifs.
            La consultation permet d'établir un devis
            personnalisé et adapté à vos besoins.
          </p>

        </header>

        {/* PRICING CARDS */}
        <div className="pricing-grid">

          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
            />
          ))}

        </div>

        {/* FOOTNOTE */}
        <div className="pricing-note">
          <span className="pricing-note-icon">ⓘ</span>

          <p>
            Tarifs indicatifs en FCFA — un devis personnalisé
            est établi après la consultation.
          </p>
        </div>

      </div>

    </section>
  );
}
