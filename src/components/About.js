import React from 'react';
import './About.css';

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__visual animate-fadeInLeft">
            <div className="about__code-card glass-card">
              <div className="code-card__header">
                <span className="code-dot code-dot--red" />
                <span className="code-dot code-dot--yellow" />
                <span className="code-dot code-dot--green" />
                <span className="code-card__title">developer.js</span>
              </div>
              <pre className="code-card__body">
{`const mihir = {
  name: "Bhesaniya Mihir",
  role: "Shopify Developer",
  location: "Surat, Gujarat 🇮🇳",
  experience: "5+ years",

  expertise: [
    "Custom Shopify Themes",
    "Liquid Templating",
    "Headless Commerce",
    "Shopify Apps",
    "UI/UX Design",
  ],

  tools: ["Figma", "Photoshop",
          "Illustrator", "VS Code"],

  passion: "Building stores
            that convert 🚀",
};`}
              </pre>
            </div>

            <div className="about__exp-badge glass-card">
              <span className="about__exp-num neon-text">5+</span>
              <span className="about__exp-label">Years of<br />Experience</span>
            </div>
          </div>

          <div className="about__content animate-fadeInRight delay-2">
            <p className="about__tag neon-text">// WHO AM I</p>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              About <span className="neon-text">Me</span>
            </h2>
            <div className="section-line" style={{ margin: '16px 0 28px' }} />

            <p className="about__para">
              I'm <strong className="neon-text">Bhesaniya Mihir</strong>, a dedicated Shopify Developer
              based in Surat, Gujarat, India with over 5 years of hands-on experience building
              and scaling eCommerce solutions.
            </p>
            <p className="about__para">
              I specialize in <strong>custom Shopify theme development</strong>, Liquid templating,
              headless commerce with <strong>Hydrogen & Oxygen</strong>, and building custom Shopify
              apps that enhance store functionality.
            </p>
            <p className="about__para">
              Beyond coding, I bring a strong design eye using <strong>Figma, Photoshop,
              and Illustrator</strong> to craft visually stunning, conversion-focused experiences.
            </p>

            <div className="about__highlights">
              {[
                { icon: '🎯', label: 'Shopify Partner' },
                { icon: '⚡', label: 'Fast Delivery' },
                { icon: '💬', label: 'Clear Communication' },
                { icon: '🔄', label: 'Ongoing Support' },
              ].map((item) => (
                <div key={item.label} className="about__highlight glass-card">
                  <span className="about__highlight-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="about__actions">
              <a href="#contact" className="btn-neon">Get In Touch</a>
              <a href="#projects" className="btn-neon btn-neon-purple">View Work</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
