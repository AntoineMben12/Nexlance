import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import './Team.css';

interface TeamDiscipline {
  id: number;
  name: string;
  role: string;
  image: string;
  description: string;
  focus: string[];
}

type Direction = 'next' | 'prev';
type Phase = 'idle' | 'prepare' | 'enter';

const teamMembers: TeamDiscipline[] = [
  {
    id: 1,
    name: 'Product & strategy',
    role: 'Turning ideas into clear direction',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85',
    description: 'We start by understanding the people, problems and ambitions behind every project. Research, planning and product thinking give the work a meaningful direction.',
    focus: ['Discovery', 'Product strategy', 'Roadmapping'],
  },
  {
    id: 2,
    name: 'Design & experience',
    role: 'Making complex things feel simple',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
    description: 'We shape intuitive digital experiences with purposeful interfaces, thoughtful interactions and a consistent visual language across every screen.',
    focus: ['UI/UX design', 'Prototyping', 'Design systems'],
  },
  {
    id: 3,
    name: 'Engineering',
    role: 'Building dependable digital products',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
    description: 'Our engineering practice turns designs into reliable products: from responsive websites and mobile apps to APIs, integrations and scalable platforms.',
    focus: ['Web & mobile', 'Backend & APIs', 'Quality engineering'],
  },
  {
    id: 4,
    name: 'AI & innovation',
    role: 'Exploring what technology makes possible',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85',
    description: 'We look for practical ways to use AI and automation to remove friction, improve decisions and create smarter experiences for people and businesses.',
    focus: ['AI integration', 'Automation', 'Applied research'],
  },
];

export default function Team() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>('next');
  const [phase, setPhase] = useState<Phase>('idle');

  const total = teamMembers.length;
  const activeMember = teamMembers[activeIndex];
  const previousMember = teamMembers[previousIndex];
  const isAnimating = phase !== 'idle';

  useEffect(() => {
    if (phase === 'prepare') {
      const frame = window.setTimeout(() => setPhase('enter'), 20);
      return () => window.clearTimeout(frame);
    }
    if (phase === 'enter') {
      const finish = window.setTimeout(() => setPhase('idle'), 680);
      return () => window.clearTimeout(finish);
    }
  }, [phase]);

  const navigate = (dir: Direction, target?: number) => {
    if (isAnimating) return;
    const nextIndex = target ?? (dir === 'next' ? (activeIndex + 1) % total : (activeIndex - 1 + total) % total);
    if (nextIndex === activeIndex) return;
    setPreviousIndex(activeIndex);
    setDirection(dir);
    setActiveIndex(nextIndex);
    setPhase('prepare');
  };

  const selectMember = (index: number) => {
    if (index === activeIndex || isAnimating) return;
    const forward = (index - activeIndex + total) % total;
    const backward = (activeIndex - index + total) % total;
    navigate(forward <= backward ? 'next' : 'prev', index);
  };

  const getMember = (offset: number) => teamMembers[(activeIndex + offset + total) % total];

  return (
    <section className="team-section" id="team" aria-labelledby="team-heading">
      <div className="team-container">
        <header className="team-header">
          <span className="team-eyebrow"><span className="team-eyebrow-dot" /> THE PEOPLE & PRACTICES BEHIND THE WORK</span>
          <h2 id="team-heading">Different minds. <span>One direction.</span></h2>
          <p>Great digital products happen when strategy, design and engineering work together. Explore the disciplines we bring to every collaboration.</p>
        </header>

        <div className={`team-carousel ${isAnimating ? 'is-animating' : ''}`}>
          <div className="team-track">
            <button className="team-card team-card-side" type="button" onClick={() => selectMember((activeIndex - 1 + total) % total)} aria-label={`Show ${getMember(-1).name}`} disabled={isAnimating}>
              <span className="team-image-wrapper"><img src={getMember(-1).image} alt="" className="team-image" loading="lazy" /></span>
              <span className="team-member-info"><strong>{getMember(-1).name}</strong><small>{getMember(-1).role}</small></span>
            </button>

            <article className="team-card team-card-active" aria-live="polite">
              <div className={`team-image-wrapper team-image-stage phase-${phase}`}>
                {isAnimating && <img key={`outgoing-${previousMember.id}`} src={previousMember.image} alt="" className={`team-image team-image-outgoing direction-${direction}`} />}
                <img key={`incoming-${activeMember.id}`} src={activeMember.image} alt={`${activeMember.name} collaborative workspace`} className={`team-image team-image-incoming direction-${direction}`} />
                <div className="team-image-overlay" />
                <div className="team-card-actions">
                  <button type="button" onClick={() => navigate('prev')} disabled={isAnimating} aria-label="Previous discipline"><ArrowLeft size={18} /></button>
                  <button type="button" onClick={() => navigate('next')} disabled={isAnimating} aria-label="Next discipline"><ArrowRight size={18} /></button>
                </div>
                <span className="team-image-index">0{activeIndex + 1} / 0{total}</span>
              </div>
              <div className={`team-member-info team-active-info phase-info-${phase}`}>
                <span className="team-active-kicker"><Sparkles size={13} /> OUR PRACTICE</span>
                <h3>{activeMember.name}</h3>
                <span className="team-member-role">{activeMember.role}</span>
                <p>{activeMember.description}</p>
                <div className="team-focus-list">{activeMember.focus.map(item => <span key={item}>{item}</span>)}</div>
              </div>
            </article>

            <button className="team-card team-card-side" type="button" onClick={() => selectMember((activeIndex + 1) % total)} aria-label={`Show ${getMember(1).name}`} disabled={isAnimating}>
              <span className="team-image-wrapper"><img src={getMember(1).image} alt="" className="team-image" loading="lazy" /></span>
              <span className="team-member-info"><strong>{getMember(1).name}</strong><small>{getMember(1).role}</small></span>
            </button>
          </div>
        </div>

        <div className="team-footer">
          <div className="team-arrows">
            <button className="team-nav-button" type="button" onClick={() => navigate('prev')} disabled={isAnimating} aria-label="Previous practice"><ArrowLeft size={18} /></button>
            <button className="team-nav-button" type="button" onClick={() => navigate('next')} disabled={isAnimating} aria-label="Next practice"><ArrowRight size={18} /></button>
          </div>
          <div className="team-pagination" role="group" aria-label="Choose a practice">
            {teamMembers.map((member, index) => <button key={member.id} type="button" className={`team-dot ${activeIndex === index ? 'active' : ''}`} onClick={() => selectMember(index)} disabled={isAnimating} aria-label={`Show ${member.name}`} aria-pressed={activeIndex === index} />)}
          </div>
          <span className="team-counter"><strong>0{activeIndex + 1}</strong><span>/</span>0{total}</span>
        </div>
      </div>
    </section>
  );
}
