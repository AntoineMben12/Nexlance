import { useRef, useState, type FormEvent } from 'react';
import Navbar from '../components/Navbar.js';
import SEO from '../components/SEO.js';
import {
  Facebook, Instagram, ArrowDownRight, ArrowUpRight, Braces, Check, ChevronDown, ChevronLeft, ChevronRight,
  Code2, Layers3, Lightbulb, MonitorSmartphone, Rocket, Send,
  ShieldCheck, Sparkles, Workflow, Zap,
} from 'lucide-react';
import { Reveal, ScrollProgress } from '../components/Reveal.js';

const services = [
  { icon: Code2, number: '01', title: 'Web development', description: 'Fast, accessible and conversion-focused websites and web applications built around your business goals.', tags: ['React', 'Next.js', 'TypeScript'] },
  { icon: MonitorSmartphone, number: '02', title: 'Mobile applications', description: 'Intuitive Android and cross-platform experiences that keep your customers connected wherever they are.', tags: ['React Native', 'Kotlin', 'Flutter'] },
  { icon: Layers3, number: '03', title: 'UI/UX & product design', description: 'Thoughtful interfaces, clear user journeys and design systems that make complex products feel simple.', tags: ['Product design', 'Prototyping', 'Design systems'] },
  { icon: Workflow, number: '04', title: 'Backend & APIs', description: 'Secure, scalable foundations, integrations and reliable APIs that power your digital products.', tags: ['ASP.NET', 'Node.js', 'PostgreSQL'] },
  { icon: Sparkles, number: '05', title: 'AI-powered solutions', description: 'Practical AI features and intelligent workflows that automate repetitive work and unlock new possibilities.', tags: ['AI integration', 'Automation', 'Agents'] },
  { icon: ShieldCheck, number: '06', title: 'Maintenance & support', description: 'Continuous improvements, performance monitoring and technical support as your product grows.', tags: ['Optimization', 'Security', 'Support'] },
];

const projects = [
  { number: '01', type: 'Business platform', title: 'BusinessOS', description: 'A unified workspace for managing business operations, customers and digital storefronts.', className: 'project-art--blue', label: 'BUSINESS MANAGEMENT', liveUrl: undefined },
  { number: '02', type: 'Productivity app', title: 'MWS / DayFlow', description: 'A focused planning experience that brings projects, schedules and personal goals together.', className: 'project-art--light', label: 'PLAN WITH CLARITY', liveUrl: undefined },
  { number: '03', type: 'Restaurant technology', title: 'Restos', description: 'A restaurant management application for handling day-to-day operations.', className: 'project-art--dark', label: 'SMARTER OPERATIONS', liveUrl: 'https://thebaobab-test.vercel.app' },
  { number: '04', type: 'AI-powered application', title: 'ReportForge AI', description: 'An AI-powered application designed to help users create and work with reports.', className: 'project-art--blue', label: 'AI REPORT GENERATION', liveUrl: 'https://report-fg.vercel.app' },
];

const process = [
  { icon: Lightbulb, step: '01', title: 'Discover', text: 'We learn about your business, your users and what success should look like.' },
  { icon: Braces, step: '02', title: 'Design & build', text: 'We turn the strategy into a clear experience and build it with reliable technology.' },
  { icon: Rocket, step: '03', title: 'Launch & grow', text: 'We ship, measure and keep improving your product as your needs evolve.' },
];

const faqs = [
  { q: 'What kind of projects does Nexlance take on?', a: 'We work on company websites, custom web applications, mobile apps, backend systems, APIs, UI/UX design and AI-powered features. We can support a project from the first idea through launch and ongoing improvements.' },
  { q: 'How does a project usually begin?', a: 'It starts with a conversation. We learn about your goals, audience, requirements and timeline, then propose a practical scope and next steps.' },
  { q: 'Can you work with an existing product?', a: 'Absolutely. We can improve an existing website or application, add features, integrate services, improve performance or help modernize its architecture.' },
  { q: 'Do you provide support after launch?', a: 'Yes. We can agree on ongoing maintenance, updates, monitoring and technical support so your product remains dependable as it grows.' },
  { q: 'How much does a project cost?', a: 'Pricing depends on the scope, complexity and delivery timeline. After understanding your requirements, we prepare a clear proposal with the deliverables and estimated cost.' },
];

function SectionHeading({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent?: string; description?: string }) {
  return <div className="section-heading"><span className="eyebrow"><i />{eyebrow}</span><h2>{title} {accent && <span>{accent}</span>}</h2>{description && <p>{description}</p>}</div>;
}

export default function Home() {
  const servicesTrackRef = useRef<HTMLDivElement>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const scrollServices = (direction: 'prev' | 'next') => {
    const track = servicesTrackRef.current;
    if (!track) return;
    const slide = track.querySelector<HTMLElement>('.service-slide');
    const distance = slide ? slide.getBoundingClientRect().width + 20 : track.clientWidth;
    track.scrollBy({ left: direction === 'next' ? distance : -distance, behavior: 'smooth' });
  };
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent('Project enquiry — Nexlance');
    const body = encodeURIComponent(`Email: ${email}\n\nProject details:\n${message}`);
    window.location.href = `mailto:hello@nexlance.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <SEO
        title="Web Development, Custom Software & AI Solutions"
        description="Nexlance helps ambitious businesses grow with professional website development, custom software, mobile apps, UI/UX design, backend APIs and AI-powered solutions."
        path="/"
        keywords={['web development company', 'custom software development', 'mobile app development', 'AI solutions', 'UI UX design', 'backend API development']}
        structuredData={{
          '@type': 'ProfessionalService',
          '@id': 'https://nexlance-app.vercel.app/#professional-service',
          name: 'Nexlance',
          url: 'https://nexlance-app.vercel.app/',
          email: 'hello@nexlance.com',
          description: 'Software engineering, web development, mobile applications, UI/UX design and AI-powered solutions.',
          serviceType: ['Web development', 'Custom software development', 'Mobile app development', 'UI/UX design', 'AI solutions', 'Backend API development']
        }}
      />
      <ScrollProgress />
      <Navbar />
      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <Reveal><span className="hero-kicker"><span className="status-dot" /> DIGITAL PRODUCTS. BUILT WITH PURPOSE.</span></Reveal>
            <Reveal delay={80}><h1>We turn bold ideas into <span>digital reality.</span></h1></Reveal>
            <Reveal delay={150}><p className="hero-copy">Nexlance is a technology partner for ambitious businesses. We design and build digital experiences, powerful software and intelligent solutions that move your business forward.</p></Reveal>
            <Reveal delay={220}><div className="hero-actions"><a className="button button-primary" href="#contact">Start a project <ArrowUpRight size={18} /></a><a className="text-link" href="#work">Explore our work <ArrowDownRight size={17} /></a></div></Reveal>
            <Reveal delay={290}><div className="hero-proof"><div className="proof-avatars"><span>N</span><span>X</span><span>+</span></div><p><strong>Built around your vision.</strong><br />Designed for what comes next.</p></div></Reveal>
          </div>
          <Reveal delay={180} className="hero-visual-reveal"><div className="hero-visual">
            <div className="visual-glow" /><img className="hero-visual-photo gsap-parallax" src="/image/Modern%20Developer%20Workspace.png" alt="Modern software development workspace" loading="eager" />
            <div className="code-window">
              <div className="window-top"><div className="window-dots"><i /><i /><i /></div><span>nexlance.ts</span><span className="window-status">● LIVE PREVIEW</span></div>
              <div className="code-content"><div className="code-line"><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-cyan">future</span> = {'{'}</div><div className="code-line indent"><span className="line-no">02</span> idea: <span className="code-green">'yours'</span>,</div><div className="code-line indent"><span className="line-no">03</span> execution: <span className="code-green">'ours'</span>,</div><div className="code-line indent"><span className="line-no">04</span> impact: <span className="code-orange">'limitless'</span></div><div className="code-line"><span className="line-no">05</span>{'}'};</div><div className="code-line spacer"><span className="line-no">06</span></div><div className="code-line"><span className="line-no">07</span><span className="code-purple">await</span> <span className="code-cyan">nexlance</span>.<span className="code-yellow">build</span>(future);<span className="cursor">|</span></div></div>
              <div className="code-footer"><span><i /> Type-safe · Scalable · Thoughtful</span><span>v.01.26</span></div>
            </div>
            <div className="float-card float-card-top"><span className="float-icon"><Zap size={16} /></span><div><strong>Ideas to impact</strong><small>One step at a time</small></div></div>
            <div className="float-card float-card-bottom"><span className="float-check"><Check size={16} /></span><div><strong>Built to scale</strong><small>Ready for what’s next</small></div></div>
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          </div></Reveal>
          <a className="scroll-cue" href="#services"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
        </section>

        <section className="trust-strip"><p>TECHNOLOGY THAT WORKS FOR YOUR AMBITION</p><div><span>DESIGN</span><i /><span>ENGINEERING</span><i /><span>INNOVATION</span><i /><span>GROWTH</span></div></section>

        <section className="section services-section" id="services"><div className="container">
          <Reveal><SectionHeading eyebrow="WHAT WE DO" title="Everything you need to" accent="move forward." description="From the first sketch to the final deployment, we bring strategy, design and engineering together to create products that make a difference." /></Reveal>
          <div className="services-carousel-shell"><div className="services-carousel-controls"><span className="services-carousel-hint">EXPLORE OUR CAPABILITIES <i /></span><div className="services-carousel-buttons"><button type="button" aria-label="Previous services" onClick={() => scrollServices('prev')}><ChevronLeft size={19} /></button><button type="button" aria-label="Next services" onClick={() => scrollServices('next')}><ChevronRight size={19} /></button></div></div><div className="services-carousel" ref={servicesTrackRef} aria-label="Our services">{services.map((service, index) => { const Icon = service.icon; return <Reveal key={service.number} delay={index * 55} className="service-slide"><article className="service-card"><div className="service-top"><span className="service-icon"><Icon size={22} strokeWidth={1.7} /></span><span className="service-number">{service.number}</span></div><h3>{service.title}</h3><p>{service.description}</p><div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Discuss ${service.title}`} className="service-arrow"><ArrowUpRight size={19} /></a></article></Reveal>; })}</div><div className="services-carousel-footer"><span>01 — 06</span><span>Drag or use arrows to explore</span></div></div>
        </div></section>

        <section className="section work-section" id="work"><div className="container">
          <Reveal><div className="work-heading"><SectionHeading eyebrow="SELECTED WORK" title="Made to solve." accent="Built to last." description="A look at the kinds of digital experiences we love creating. Every product starts with a real-world challenge." /><div className="work-heading-actions"><a href="/services" className="text-link work-link">View all work <ArrowUpRight size={17} /></a><a href="#contact" className="text-link work-link">Have a project in mind? <ArrowUpRight size={17} /></a></div></div></Reveal>
          <div className="projects-grid">{projects.map((project, index) => <Reveal key={project.number} delay={index * 90}><article className="project-card"><div className={`project-art ${project.className}`}><img className="project-art-photo gsap-parallax" src="/image/Sleek%20Cyan%20Developer%20Wave%20Background.png" alt="" loading="lazy" /><div className="project-art-top"><span>NEXLANCE / LAB</span><span>{project.number}</span></div><div className="project-art-center"><span>{project.label}</span><strong>{project.title}</strong><div className="project-art-lines"><i /><i /><i /></div></div><div className="project-art-bottom"><span>PRODUCT DESIGN + ENGINEERING</span><ArrowUpRight size={19} /></div></div><div className="project-meta"><div><span>{project.type}</span><h3>{project.title}</h3><p>{project.description}</p>{project.liveUrl && <a className="project-live-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit live app <ArrowUpRight size={15} /></a>}</div><span className="project-index">{project.number}</span></div></article></Reveal>)}</div>
        </div></section>

        <section className="statement-section" id="about"><div className="container statement-inner"><Reveal><span className="eyebrow eyebrow-light"><i /> WHY NEXLANCE</span><h2>Technology should make the <span>complex feel simple.</span></h2><p>We believe great software is more than code. It is clarity, craft and a deep understanding of the people who use it. We bring that mindset to every collaboration.</p><a className="button button-light" href="#contact">Let’s build something meaningful <ArrowUpRight size={18} /></a></Reveal><div className="statement-mark" aria-hidden="true">N<span>.</span></div></div></section>

        <section className="section process-section"><div className="container"><Reveal><SectionHeading eyebrow="HOW WE WORK" title="A clear path from" accent="idea to impact." description="A collaborative process that keeps your goals in focus and makes every step count." /></Reveal><div className="process-grid">{process.map((item, index) => { const Icon = item.icon; return <Reveal key={item.step} delay={index * 90}><article className="process-card"><div className="process-card-top"><span>{item.step}</span><Icon size={23} /></div><h3>{item.title}</h3><p>{item.text}</p></article></Reveal>; })}</div></div></section>

        <section className="section pricing-section" id="pricing"><div className="container pricing-inner"><Reveal><div><SectionHeading eyebrow="WORK WITH US" title="The right team for" accent="your next move." description="No one-size-fits-all packages. We shape the scope around your goals, priorities and stage of growth." /></div></Reveal><Reveal delay={100}><div className="pricing-panel"><span className="pricing-panel-icon"><Sparkles size={21} /></span><span className="pricing-panel-label">A COLLABORATIVE PARTNERSHIP</span><h3>Let’s scope your project.</h3><p>Tell us what you want to achieve. We’ll help define the right approach, timeline and investment before the work begins.</p><a href="#contact" className="button button-primary">Request a proposal <ArrowUpRight size={18} /></a><div className="pricing-includes"><span><Check size={15} /> Clear deliverables</span><span><Check size={15} /> Transparent estimates</span><span><Check size={15} /> No-obligation discussion</span></div></div></Reveal></div></section>

        <section className="section faq-section" id="faq"><div className="container faq-layout"><Reveal><SectionHeading eyebrow="GOOD TO KNOW" title="Questions?" accent="We’ve got answers." description="A few things you might want to know before we get started." /><a className="text-link faq-contact-link" href="#contact">Still have a question? Talk to us <ArrowUpRight size={17} /></a></Reveal><Reveal delay={100}><div className="faq-list">{faqs.map((faq, index) => <article className={`faq-item ${activeFaq === index ? 'faq-open' : ''}`} key={faq.q}><button type="button" className="faq-question" aria-expanded={activeFaq === index} onClick={() => setActiveFaq(activeFaq === index ? null : index)}><span><small>0{index + 1}</small>{faq.q}</span><span className="faq-toggle"><ChevronDown size={18} /></span></button>{activeFaq === index && <div className="faq-answer"><p>{faq.a}</p></div>}</article>)}</div></Reveal></div></section>

        <section className="contact-section" id="contact"><div className="container contact-layout"><Reveal><div className="contact-copy"><span className="eyebrow eyebrow-light"><i /> HAVE A CHALLENGE?</span><h2>Let’s make your <span>next idea real.</span></h2><p>Tell us a little about what you’re building. We’ll get back to you to explore how we can help.</p><div className="contact-detail"><span className="contact-detail-icon"><Send size={17} /></span><div><small>EMAIL US</small><a href="mailto:hello@nexlance.com">hello@nexlance.com</a></div></div></div></Reveal><Reveal delay={100}><form className="contact-form" onSubmit={submitContact}><div className="form-heading"><span>LET’S TALK</span><h3>Tell us about your project</h3></div><label htmlFor="contact-email">Your email address</label><input id="contact-email" type="email" required placeholder="you@company.com" value={email} onChange={event => setEmail(event.target.value)} /><label htmlFor="contact-message">What would you like to build?</label><textarea id="contact-message" required rows={4} placeholder="A little about your idea, goals or challenge..." value={message} onChange={event => setMessage(event.target.value)} /><button className="button button-primary form-submit" type="submit">{sent ? 'Open your email app' : 'Send project enquiry'} <ArrowUpRight size={18} /></button><p className="form-note">Your email app will open with your message ready to send.</p></form></Reveal></div></section>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><a className="footer-brand" href="#home"><span className="brand-symbol">N<span>.</span></span><span>Nexlance<small>BUILD WHAT’S NEXT.</small></span></a><p>Thoughtful technology. Meaningful progress.</p><div className="footer-links"><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></div><div className="footer-socials" aria-label="Nexlance social media"><a href="#" aria-label="Facebook" title="Facebook"><Facebook size={17} /></a><a href="#" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 7.1a6.7 6.7 0 0 1-4.1-1.4v8.1a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.2a3 3 0 1 0 1.8 2.8V2.5h3.1c.2 2.1 1.8 3.8 4.1 4.1v.5Z"/></svg></a><a href="#" aria-label="Instagram" title="Instagram"><Instagram size={17} /></a><a href="#" aria-label="X" title="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.9 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z"/></svg></a></div><span className="copyright">© {new Date().getFullYear()} Nexlance. All rights reserved.</span></div></footer>
    </>
  );
}

