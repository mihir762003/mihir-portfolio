import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__line" />
      <div className="container footer__container">
        <div className="footer__brand">
          <a href="#home" className="navbar__logo footer__logo">
            <span style={{ color: 'var(--neon-cyan)', textShadow: '0 0 10px var(--neon-cyan)' }}>&lt;</span>
            <span style={{ color: 'white', margin: '0 2px' }}>MIHIR</span>
            <span style={{ color: 'var(--neon-cyan)', textShadow: '0 0 10px var(--neon-cyan)' }}>/&gt;</span>
          </a>
          <p className="footer__tagline">Shopify Developer · Surat, Gujarat 🇮🇳</p>
        </div>

        <div className="footer__links">
          {['Home', 'About', 'Skills', 'Projects', 'Services', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="footer__link">
              {item}
            </a>
          ))}
        </div>

        <div className="footer__socials">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__social">in</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer__social">gh</a>
          <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="footer__social">wa</a>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2025 Bhesaniya Mihir. All rights reserved.</p>
        <p>Built with <span className="neon-text">React</span> · Deployed on <span className="neon-text-purple">Vercel</span></p>
      </div>
    </footer>
  );
}
