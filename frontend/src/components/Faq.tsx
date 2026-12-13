
import { useState } from "react";
import "./Faq.css";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: 1,
    question: "Comment prendre rendez-vous ?",
    answer:
      "Utilisez le bouton « Rendez-vous », remplissez le formulaire de contact ou appelez le cabinet. Nous confirmons votre créneau sous 24 heures ouvrées.",
  },
  {
    id: 2,
    question: "Les soins sont-ils douloureux ?",
    answer:
      "Nous accordons une attention particulière à votre confort. Les soins sont réalisés avec des techniques adaptées et une anesthésie locale lorsque cela est nécessaire.",
  },
  {
    id: 3,
    question: "Recevez-vous les enfants ?",
    answer:
      "Oui, nous accueillons les enfants dans un environnement rassurant et adapté. Notre équipe prend le temps de les accompagner pour que chaque visite se déroule sereinement.",
  },
  {
    id: 4,
    question: "Que faire en cas d'urgence dentaire ?",
    answer:
      "Contactez directement notre cabinet par téléphone afin que nous puissions évaluer votre situation et vous proposer une prise en charge dans les meilleurs délais.",
  },
  {
    id: 5,
    question: "Quels moyens de paiement acceptez-vous ?",
    answer:
      "Vous pouvez régler vos soins selon les moyens de paiement acceptés par notre cabinet. Contactez notre équipe pour connaître les modalités disponibles.",
  },
  {
    id: 6,
    question: "Combien de temps dure une consultation ?",
    answer:
      "La durée dépend du type de consultation et des soins nécessaires. Une première visite comprend généralement un échange sur vos besoins et un bilan de votre santé bucco-dentaire.",
  },
];

export default function FAQ() {
  const [activeId, setActiveId] = useState<number | null>(1);

  const toggleFAQ = (id: number) => {
    setActiveId((currentId) => (currentId === id ? null : id));
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">

        {/* LEFT IMAGE */}
        <div className="faq-visual">
          <div className="faq-image-wrapper">
            <img
              src="/images/faq-person.png"
              alt="Une personne souriante utilisant un ordinateur"
              className="faq-image"
              loading="lazy"
            />
          </div>

          <div className="faq-image-decoration" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="faq-content">

          {/* HEADER */}
          <header className="faq-header">

            <span className="faq-eyebrow">
              FAQ
            </span>

            <h2>
              Vos questions,
              <span>nos réponses.</span>
            </h2>

            <p>
              Tout ce qu'il faut savoir avant votre première
              visite au cabinet.
            </p>

          </header>

          {/* ACCORDION */}
          <div className="faq-list">

            {faqItems.map((item) => {
              const isOpen = activeId === item.id;

              return (
                <article
                  className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                  key={item.id}
                >

                  <button
                    className="faq-question"
                    type="button"
                    onClick={() => toggleFAQ(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                  >
                    <span>{item.question}</span>

                    <span
                      className="faq-toggle"
                      aria-hidden="true"
                    >
                      <span className="faq-toggle-horizontal" />
                      <span className="faq-toggle-vertical" />
                    </span>

                  </button>

                  <div
                    className="faq-answer-wrapper"
                    id={`faq-answer-${item.id}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>

                </article>
              );
            })}

          </div>

          {/* FOOTER */}
          <div className="faq-footer">
            <p>
              Vous avez encore des questions ?
            </p>

            <a href="#contact" className="faq-contact-link">
              Contactez notre équipe
              <span>↗</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
