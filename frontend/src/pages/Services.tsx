import { useMemo, useState } from 'react';
import { Facebook, Instagram, ArrowDownRight, ArrowUpRight, Code2, Layers3, MonitorSmartphone, Sparkles, Workflow, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar.js';
import SEO from '../components/SEO.js';
import { Reveal, ScrollProgress } from '../components/Reveal.js';

const work = [
  { number: '01', name: 'BusinessOS', type: 'Business platform', category: 'Web applications', description: 'A unified workspace concept for business owners to manage operations, customers and digital storefronts.', tags: ['SaaS', 'Dashboard', 'E-commerce'], tone: 'blue', image: '/image/Modern%20Developer%20Workspace.png', liveUrl: undefined },
  { number: '02', name: 'MWS / DayFlow', type: 'Productivity app', category: 'Mobile applications', description: 'A focused planning experience bringing projects, schedules, milestones and personal goals together.', tags: ['Productivity', 'Planning', 'Mobile'], tone: 'light', image: '/image/Sleek%20Cyan%20Developer%20Wave%20Background.png', liveUrl: undefined },
  { number: '03', name: 'Restos', type: 'Restaurant management', category: 'Web applications', description: 'A restaurant management application for handling day-to-day operations.', tags: ['Restaurant tech', 'Orders', 'Management'], tone: 'dark', image: '/image/Modern%20Developer%20Workspace.png', liveUrl: 'https://thebaobab-test.vercel.app' },
  { number: '04', name: 'ReportForge AI', type: 'AI-powered application', category: 'Web applications', description: 'An AI-powered application designed to help users create and work with reports.', tags: ['Artificial intelligence', 'Reports', 'Web app'], tone: 'blue', image: '/image/Sleek%20Cyan%20Developer%20Wave%20Background.png', liveUrl: 'https://report-fg.vercel.app' },
];

const filters = ['All work', 'Web applications', 'Mobile applications', 'UI/UX design'];

const capabilities = [
  { icon: Code2, title: 'Web development', text: 'Websites, platforms and custom applications engineered around your goals.' },
  { icon: MonitorSmartphone, title: 'Mobile applications', text: 'Useful, intuitive mobile experiences for customers and teams.' },
  { icon: Layers3, title: 'UI/UX & product design', text: 'Research-led interfaces, prototypes and scalable design systems.' },
  { icon: Workflow, title: 'Backend & APIs', text: 'Secure services, integrations and dependable application foundations.' },
  { icon: Sparkles, title: 'AI-powered solutions', text: 'Intelligent features and workflows that make work simpler.' },
  { icon: ShieldCheck, title: 'Maintenance & support', text: 'Ongoing improvements, optimization and technical care.' },
];

export default function Services() {
  const [filter, setFilter] = useState('All work');
  const visibleWork = useMemo(() => filter === 'All work' ? work : work.filter(item => item.category === filter), [filter]);

  return <>
    <SEO
      title="Our Work & Software Development Services"
      description="Explore Nexlance projects and capabilities in web applications, mobile app development, UI/UX design, backend engineering, APIs and AI-powered solutions."
      path="/services"
      keywords={['software development services', 'web application development', 'mobile app development', 'UI UX design services', 'AI development']}
      structuredData={{
        '@type': 'ItemList',
        name: 'Nexlance services',
        itemListElement: [
          'Web development',
          'Mobile application development',
          'UI/UX and product design',
          'Backend development and APIs',
          'AI-powered solutions',
          'Maintenance and support'
        ].map((name, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: { '@type': 'Service', name, provider: { '@id': 'https://nexlance-app.vercel.app/#organization' } }
        }))
      }}
    />
    <ScrollProgress />
    <Navbar />
    <main className="portfolio-page">
      <section className="portfolio-hero">
        <div className="container">
          <Reveal><span className="eyebrow eyebrow-light"><i /> THE NEXLANCE PORTFOLIO</span><h1>Ideas made <span>tangible.</span></h1><p>Explore selected products and concepts that reflect how we think, design and build. Each one starts with a challenge and a belief that technology can make things better.</p><a className="button button-primary" href="#portfolio-grid">Explore the work <ArrowDownRight size={18} /></a></Reveal>
          <div className="portfolio-hero-orbit" aria-hidden="true">N<span>.</span></div>
          <div className="portfolio-hero-note"><span>DESIGN / ENGINEERING / IMPACT</span><strong>Built for what’s next.</strong></div>
        </div>
      </section>

      <section className="section portfolio-work-section" id="portfolio-grid">
        <div className="container">
          <Reveal><div className="portfolio-section-heading"><div><span className="eyebrow"><i /> SELECTED PROJECTS</span><h2>Work with <span>purpose.</span></h2><p>Explore live applications and selected digital product work built by Nexlance.</p></div><span className="portfolio-count">0{visibleWork.length} PROJECTS</span></div></Reveal>
          <div className="portfolio-filters" role="group" aria-label="Filter projects">{filters.map(item => <button key={item} type="button" className={filter === item ? 'portfolio-filter active' : 'portfolio-filter'} onClick={() => setFilter(item)}>{item}</button>)}</div>
          <div className="portfolio-grid">{visibleWork.map((item, index) => <Reveal key={item.number} delay={index * 90}><article className="portfolio-card">
            <div className={`portfolio-art portfolio-art--${item.tone}`}><img src={item.image} alt="" loading="lazy" /><div className="portfolio-art-overlay" /><div className="portfolio-art-top"><span>NEXLANCE / SELECTED WORK</span><span>{item.number}</span></div><div className="portfolio-art-title"><small>{item.type}</small><strong>{item.name}</strong><span>PRODUCT DESIGN + ENGINEERING</span></div><span className="portfolio-art-mark">N<span>.</span></span></div>
            <div className="portfolio-card-copy"><div><span className="portfolio-category">{item.category}</span><h3>{item.name}</h3><p>{item.description}</p><div className="portfolio-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{item.liveUrl && <a className="portfolio-live-link" href={item.liveUrl} target="_blank" rel="noopener noreferrer">Visit live app <ArrowUpRight size={16} /></a>}</div><span className="portfolio-card-number">{item.number}</span></div>
          </article></Reveal>)}</div>
          {visibleWork.length === 0 && <p className="portfolio-empty">More projects in this category are coming soon.</p>}
          <div className="portfolio-disclaimer">Some portfolio entries are product concepts or works in progress. Live application links are provided where a public demo is available.</div>
        </div>
      </section>

      <section className="section portfolio-capabilities"><div className="container"><Reveal><span className="eyebrow"><i /> WHAT WE BRING TO THE TABLE</span><h2>From first thought to <span>finished product.</span></h2><p className="portfolio-capabilities-intro">Our teams bring the strategy, creativity and engineering needed to take your next idea forward.</p></Reveal><div className="portfolio-capability-grid">{capabilities.map((item,index)=>{const Icon=item.icon;return <Reveal key={item.title} delay={index*55}><article className="portfolio-capability"><span><Icon size={21}/></span><h3>{item.title}</h3><p>{item.text}</p></article></Reveal>})}</div></div></section>

      <section className="portfolio-cta"><div className="container"><Reveal><span className="eyebrow eyebrow-light"><i /> YOUR IDEA COULD BE NEXT</span><h2>Let’s create something <span>worth sharing.</span></h2><p>Have a challenge, an idea or a product that needs a thoughtful technology partner?</p><a className="button button-primary" href="/#contact">Start a conversation <ArrowUpRight size={18}/></a></Reveal></div></section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><a className="footer-brand" href="/"><span className="brand-symbol">N<span>.</span></span><span>Nexlance<small>BUILD WHAT’S NEXT.</small></span></a><p>Thoughtful technology. Meaningful progress.</p><div className="footer-links"><a href="/">Home</a><a href="/services">Our work</a><a href="/#contact">Contact</a></div><div className="footer-socials" aria-label="Nexlance social media"><a href="#" aria-label="Facebook" title="Facebook"><Facebook size={17} /></a><a href="#" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 7.1a6.7 6.7 0 0 1-4.1-1.4v8.1a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.2a3 3 0 1 0 1.8 2.8V2.5h3.1c.2 2.1 1.8 3.8 4.1 4.1v.5Z"/></svg></a><a href="#" aria-label="Instagram" title="Instagram"><Instagram size={17} /></a><a href="#" aria-label="X" title="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.9 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z"/></svg></a></div><span className="copyright">© {new Date().getFullYear()} Nexlance. All rights reserved.</span></div></footer>
  </>;
}
