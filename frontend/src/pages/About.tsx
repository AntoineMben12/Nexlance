import { ArrowDownRight, ArrowUpRight, Compass, HeartHandshake, Lightbulb, Target } from 'lucide-react';
import Navbar from '../components/Navbar.js';
import SEO from '../components/SEO.js';
import Team from '../components/Team.js';
import { Reveal, ScrollProgress } from '../components/Reveal.js';

const principles = [
  { icon: Target, number: '01', title: 'Purpose before pixels', text: 'We begin with the problem to solve and the people we are solving it for. Every feature should have a reason to exist.' },
  { icon: HeartHandshake, number: '02', title: 'Partnership over handoff', text: 'Good work comes from open communication, shared context and a genuine commitment to the outcome.' },
  { icon: Lightbulb, number: '03', title: 'Curiosity with intention', text: 'We stay curious about new tools and ideas, choosing technology because it helps—not simply because it is new.' },
  { icon: Compass, number: '04', title: 'Built for the long run', text: 'We care about clarity, accessibility, maintainability and the details that make products dependable.' },
];

export default function About() {
  return <>
    <SEO
      title="About Nexlance | Our Team, Values & Approach"
      description="Meet Nexlance: a technology company bringing strategy, design and engineering together to build thoughtful digital products and useful software."
      path="/about"
      keywords={['about Nexlance', 'software development team', 'technology company', 'digital product engineering']}
    />
    <ScrollProgress />
    <Navbar />
    <main className="about-page">
      <section className="about-hero">
        <div className="container about-hero-grid">
          <Reveal><span className="eyebrow eyebrow-light"><i /> GET TO KNOW NEXLANCE</span><h1>We build with <span>purpose.</span><br />We move with you.</h1><p>We are a technology company focused on turning ambitious ideas into useful, thoughtful digital products. Strategy, design and engineering come together to make progress tangible.</p><a className="button button-primary" href="#our-story">Discover our approach <ArrowDownRight size={18} /></a></Reveal>
          <Reveal delay={130}><div className="about-hero-visual"><img src="/image/Modern%20Developer%20Workspace.png" alt="A modern creative and software development workspace" /><div className="about-visual-caption"><span>THOUGHTFUL BY DESIGN</span><strong>Technology with a human point of view.</strong></div><span className="about-visual-mark">N<span>.</span></span></div></Reveal>
        </div>
        <div className="about-hero-orbit" aria-hidden="true">N<span>.</span></div>
      </section>

      <section className="section about-story" id="our-story"><div className="container about-story-grid">
        <Reveal><span className="eyebrow"><i /> OUR POINT OF VIEW</span><h2>Technology is powerful.<br /><span>Purpose gives it direction.</span></h2></Reveal>
        <Reveal delay={100}><div className="about-story-copy"><p>At Nexlance, we believe the best digital experiences make life and work a little clearer. They solve real problems, respect the people using them and create room for businesses to grow.</p><p>That belief shapes how we approach every collaboration—from the first conversation and early sketches to development, launch and what comes next.</p><a className="text-link" href="/services">Explore what we do <ArrowUpRight size={17} /></a></div></Reveal>
      </div></section>

      <section className="section about-principles"><div className="container"><Reveal><div className="about-section-heading"><span className="eyebrow"><i /> WHAT GUIDES US</span><h2>Our work is shaped by <span>what matters.</span></h2><p>These principles help us make thoughtful decisions, build trust and deliver work that stands up beyond launch day.</p></div></Reveal><div className="about-principles-grid">{principles.map((item,index)=>{const Icon=item.icon;return <Reveal key={item.number} delay={index*65}><article className="about-principle"><div className="about-principle-top"><span>{item.number}</span><Icon size={21}/></div><h3>{item.title}</h3><p>{item.text}</p></article></Reveal>})}</div></div></section>

      <Team />

      <section className="about-cta"><div className="container"><Reveal><span className="eyebrow eyebrow-light"><i /> LET’S MAKE PROGRESS</span><h2>Have an idea worth <span>building?</span></h2><p>Tell us what you are working towards. We would love to hear about the challenge and explore what we can create together.</p><a className="button button-primary" href="/#contact">Start a conversation <ArrowUpRight size={18}/></a></Reveal></div></section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><a className="footer-brand" href="/"><span className="brand-symbol">N<span>.</span></span><span>Nexlance<small>BUILD WHAT’S NEXT.</small></span></a><p>Thoughtful technology. Meaningful progress.</p><div className="footer-links"><a href="/">Home</a><a href="/services">Our work</a><a href="/#contact">Contact</a></div><span className="copyright">© {new Date().getFullYear()} Nexlance. All rights reserved.</span></div></footer>
  </>;
}
