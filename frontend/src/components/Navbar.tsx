import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Menu, X } from 'lucide-react';

const links = [
  { label: 'Services', href: '/#services' },
  { label: 'Our work', href: '/services' },
  { label: 'About', href: '/about' },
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
        <div className="nav-actions">
          <a
            className="nav-whatsapp"
            href="https://wa.me/237688495234?text=Hello%20Nexlance%2C%20I%27d%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Nexlance on WhatsApp"
            onClick={closeMenu}
          >
            <MessageCircle size={14} /> Chat on WhatsApp
          </a>
          <a className="nav-cta" href="/#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={16} /></a>
        </div>
        <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
  );
}
