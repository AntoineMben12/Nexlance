
import { useEffect, useState } from "react";
import "./Team.css";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  description: string;
}

type Direction = "next" | "prev";
type Phase = "idle" | "prepare" | "enter";

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Dr. Sophie Martin",
    role: "Chirurgienne-dentiste",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
    description: "Spécialiste des soins dentaires.",
  },
  {
    id: 2,
    name: "Dr. Antoine Dubois",
    role: "Orthodontiste",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=85",
    description: "Expert en orthodontie et accompagnement personnalisé.",
  },
  {
    id: 3,
    name: "Dr. Adrien Rousseau",
    role: "Chirurgien-dentiste",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85",
    description: "Passionné par les nouvelles technologies.",
  },
  {
    id: 4,
    name: "Dr. Camille Bernard",
    role: "Pédodontiste",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85",
    description: "Spécialisée dans les soins dentaires pour enfants.",
  },
  {
    id: 5,
    name: "Dr. Claire Moreau",
    role: "Assistante dentaire",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=85",
    description: "Veille au confort de chaque patient.",
  },
];

export default function Team() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [previousIndex, setPreviousIndex] = useState(2);

  const [direction, setDirection] = useState<Direction>("next");
  const [phase, setPhase] = useState<Phase>("idle");

  const total = teamMembers.length;
  const activeMember = teamMembers[activeIndex];
  const previousMember = teamMembers[previousIndex];

  // Run the CSS transition in two stages.
  useEffect(() => {
    if (phase === "prepare") {
      const frame = window.setTimeout(() => {
        setPhase("enter");
      }, 20);

      return () => window.clearTimeout(frame);
    }

    if (phase === "enter") {
      const finish = window.setTimeout(() => {
        setPhase("idle");
      }, 700);

      return () => window.clearTimeout(finish);
    }
  }, [phase]);

  const navigate = (dir: Direction, target?: number) => {
    if (phase !== "idle") return;

    const nextIndex =
      target !== undefined
        ? target
        : dir === "next"
          ? (activeIndex + 1) % total
          : (activeIndex - 1 + total) % total;

    if (nextIndex === activeIndex) return;

    setPreviousIndex(activeIndex);
    setDirection(dir);
    setActiveIndex(nextIndex);
    setPhase("prepare");
  };

  const selectMember = (index: number) => {
    if (index === activeIndex || phase !== "idle") return;

    // Select the shortest direction around the carousel.
    const forwardDistance = (index - activeIndex + total) % total;
    const backwardDistance = (activeIndex - index + total) % total;

    navigate(
      forwardDistance <= backwardDistance ? "next" : "prev",
      index
    );
  };

  const getMember = (offset: number) => {
    const index = (activeIndex + offset + total) % total;
    return teamMembers[index];
  };

  const isAnimating = phase !== "idle";

  return (
    <section className="team-section" id="equipe">
      <div className="team-container">

        {/* HEADER */}
        <header className="team-header">
          <span className="team-eyebrow">
            <span className="team-eyebrow-dot" />
            NOTRE ÉQUIPE
          </span>

          <h2>
            L'équipe <span>Dentalis</span>
          </h2>

          <p>
            Des professionnels attentionnés, engagés chaque jour
            pour la santé et la beauté de votre sourire.
          </p>
        </header>

        {/* CAROUSEL */}
        <div className={`team-carousel ${isAnimating ? "is-animating" : ""}`}>

          <div className="team-track">

            {/* PREVIOUS MEMBER */}
            <article
              className="team-card team-card-side"
              onClick={() => selectMember((activeIndex - 1 + total) % total)}
            >
              <div className="team-image-wrapper">
                <img
                  src={getMember(-1).image}
                  alt={getMember(-1).name}
                  className="team-image"
                  draggable={false}
                />
              </div>

              <div className="team-member-info">
                <h3>{getMember(-1).name}</h3>
                <span>{getMember(-1).role}</span>
              </div>
            </article>

            {/* ACTIVE MEMBER */}
            <article className="team-card team-card-active">

              <div className={`team-image-wrapper team-image-stage phase-${phase}`}>

                {/* OUTGOING IMAGE */}
                {isAnimating && (
                  <img
                    key={`outgoing-${previousMember.id}`}
                    src={previousMember.image}
                    alt=""
                    className={`team-image team-image-outgoing direction-${direction}`}
                    draggable={false}
                  />
                )}

                {/* INCOMING IMAGE */}
                <img
                  key={`incoming-${activeMember.id}`}
                  src={activeMember.image}
                  alt={activeMember.name}
                  className={`team-image team-image-incoming direction-${direction}`}
                  draggable={false}
                />

                <div className="team-image-overlay" />

                <div className="team-card-actions">
                  <button
                    type="button"
                    onClick={() => navigate("prev")}
                    disabled={isAnimating}
                    aria-label="Membre précédent"
                  >
                    ←
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("next")}
                    disabled={isAnimating}
                    aria-label="Membre suivant"
                  >
                    →
                  </button>
                </div>
              </div>

              <div className={`team-member-info phase-info-${phase}`}>
                <h3>{activeMember.name}</h3>
                <span>{activeMember.role}</span>
              </div>

            </article>

            {/* NEXT MEMBER */}
            <article
              className="team-card team-card-side"
              onClick={() => selectMember((activeIndex + 1) % total)}
            >
              <div className="team-image-wrapper">
                <img
                  src={getMember(1).image}
                  alt={getMember(1).name}
                  className="team-image"
                  draggable={false}
                />
              </div>

              <div className="team-member-info">
                <h3>{getMember(1).name}</h3>
                <span>{getMember(1).role}</span>
              </div>
            </article>

          </div>
        </div>

        {/* NAVIGATION */}
        <div className="team-footer">

          <div className="team-arrows">
            <button
              className="team-nav-button"
              onClick={() => navigate("prev")}
              disabled={isAnimating}
              aria-label="Précédent"
            >
              ←
            </button>

            <button
              className="team-nav-button"
              onClick={() => navigate("next")}
              disabled={isAnimating}
              aria-label="Suivant"
            >
              →
            </button>
          </div>

          {/* PAGINATION */}
          <div className="team-pagination">
            {teamMembers.map((member, index) => (
              <button
                key={member.id}
                className={`team-dot ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => selectMember(index)}
                disabled={isAnimating}
                aria-label={`Afficher ${member.name}`}
                aria-current={activeIndex === index ? "true" : undefined}
              />
            ))}
          </div>

          {/* COUNTER */}
          <span className="team-counter">
            <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
            <span>/</span>
            {String(total).padStart(2, "0")}
          </span>

        </div>
      </div>
    </section>
  );
}
