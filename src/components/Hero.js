import React, { useEffect, useState } from 'react';
import './Hero.css';

const roles = [
  'Shopify Developer',
  'Liquid Expert',
  'UI/UX Designer',
  'Headless Commerce Dev',
  'Theme Customizer',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIndex];
    let i = typing ? 0 : role.length;
    const interval = setInterval(() => {
      if (typing) {
        setDisplayed(role.slice(0, i + 1));
        i++;
        if (i === role.length) {
          clearInterval(interval);
          setTimeout(() => setTyping(false), 1800);
        }
      } else {
        setDisplayed(role.slice(0, i - 1));
        i--;
        if (i === 0) {
          clearInterval(interval);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTyping(true);
        }
      }
    }, typing ? 80 : 45);
    return () => clearInterval(interval);
  }, [roleIndex, typing]);

  return (
    <section className="hero" id="home">
      {/* Background blobs */}
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />
      <div className="hero__blob hero__blob--3" />

      <div className="container hero__container">
        <div className="hero__content animate-fadeInLeft">
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            Available for Work
          </div>

          <h1 className="hero__name">
            Bhesaniya<br />
            <span className="neon-text">Mihir</span>
          </h1>

          <div className="hero__role">
            <span className="hero__role-prefix">{'// '}</span>
            <span className="hero__role-text">{displayed}</span>
            <span className="hero__cursor">|</span>
          </div>

          <p className="hero__desc">
            5+ years of crafting high-performance Shopify stores, custom themes,
            and headless commerce experiences. From pixel-perfect designs to
            scalable Liquid code — I build stores that convert.
          </p>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-num neon-text">50+</span>
              <span className="hero__stat-label">Projects Done</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num neon-text">5+</span>
              <span className="hero__stat-label">Years Exp.</span>
            </div>
            <div className="hero__stat-divider" />
            <div className="hero__stat">
              <span className="hero__stat-num neon-text">30+</span>
              <span className="hero__stat-label">Happy Clients</span>
            </div>
          </div>

          <div className="hero__actions">
            <a href="#projects" className="btn-neon">
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="#contact" className="btn-neon btn-neon-purple">
              Let's Talk
            </a>
          </div>
        </div>

        <div className="hero__avatar-wrap animate-fadeInRight delay-2">
          <div className="hero__avatar-ring" />
          <div className="hero__avatar-ring hero__avatar-ring--2" />
          <div className="hero__avatar">
            <div className="hero__avatar-inner">
              <svg viewBox="0 0 200 200" className="hero__avatar-svg" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#bf5af2" stopOpacity="0.3"/>
                  </linearGradient>
                  <clipPath id="hexClip">
                    <polygon points="100,10 190,55 190,145 100,190 10,145 10,55"/>
                  </clipPath>
                </defs>
                <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" fill="url(#avatarGrad)" stroke="#00f5ff" strokeWidth="1.5"/>
                <g clipPath="url(#hexClip)">
                  {/* Abstract developer silhouette */}
                  <circle cx="100" cy="75" r="30" fill="rgba(0,245,255,0.2)" stroke="#00f5ff" strokeWidth="1"/>
                  <path d="M55 160 Q100 120 145 160" fill="rgba(0,245,255,0.15)" stroke="#00f5ff" strokeWidth="1"/>
                </g>
                {/* Code symbols */}
                <text x="72" y="108" fill="#00f5ff" fontSize="14" fontFamily="monospace" opacity="0.8">&lt;/&gt;</text>
              </svg>
              <div className="hero__avatar-initials">BM</div>
            </div>
          </div>

          {/* Floating badges */}
          <div className="hero__float-badge hero__float-badge--1">
            <span>💎</span> Shopify Expert
          </div>
          <div className="hero__float-badge hero__float-badge--2">
            <span>⚡</span> 5+ Years
          </div>
          <div className="hero__float-badge hero__float-badge--3">
            <span>🚀</span> 50+ Projects
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span>Scroll Down</span>
      </div>
    </section>
  );
}
