import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'Our work', href: '/services' },
  { label: 'About', href: '/#about' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="/" onClick={closeMenu}>
          <span className="brand-symbol">N<span>.</span></span>
          <span className="brand-word">Nexlance</span>
        </a>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          {links.map(link => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>)}
        </div>
        <a className="nav-cta" href="/#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={16} /></a>
        <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
  );
}
