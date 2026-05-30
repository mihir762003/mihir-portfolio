import React from 'react';
import './Services.css';

const services = [
  {
    icon: '🎨',
    title: 'Custom Theme Development',
    desc: 'Pixel-perfect Shopify themes built from scratch or based on your Figma designs. Mobile-first, fast, and fully customizable with Liquid.',
    features: ['From Scratch or Figma', 'Responsive Design', 'Custom Sections', 'Page Speed Optimized'],
    color: 'cyan',
  },
  {
    icon: '⚡',
    title: 'Headless Commerce',
    desc: 'Build blazing-fast headless Shopify stores using Hydrogen & Oxygen. Full React-based frontend with Shopify Storefront API on the backend.',
    features: ['Hydrogen 2.0', 'Oxygen Hosting', 'React + GraphQL', 'Sub-second Load'],
    color: 'purple',
  },
  {
    icon: '🔧',
    title: 'Theme Customization',
    desc: 'Modify and extend existing Shopify themes like Dawn, Debut, or any paid theme. Add custom sections, fix bugs, improve UX.',
    features: ['Dawn / Debut', 'Custom Sections', 'Bug Fixes', 'UX Improvements'],
    color: 'pink',
  },
  {
    icon: '📱',
    title: 'Shopify App Development',
    desc: 'Build custom private or public Shopify apps to extend store functionality. Admin apps, storefront extensions, checkout customizations.',
    features: ['Admin Apps', 'Checkout Extensions', 'App Bridge', 'Shopify Polaris'],
    color: 'cyan',
  },
  {
    icon: '🚀',
    title: 'Store Setup & Launch',
    desc: 'Complete Shopify store setup from scratch — theme, products, payment gateways, shipping, SEO, and launch-ready configuration.',
    features: ['Product Import', 'Payment Gateway', 'SEO Setup', 'Launch Ready'],
    color: 'purple',
  },
  {
    icon: '🎯',
    title: 'UI/UX Design',
    desc: 'Design stunning eCommerce interfaces in Figma before development. User-research driven designs focused on conversion and brand identity.',
    features: ['Figma Design', 'Wireframes', 'Prototyping', 'Conversion Focus'],
    color: 'pink',
  },
];

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <p className="about__tag neon-text" style={{ textAlign: 'center', marginBottom: 8 }}>// WHAT I OFFER</p>
        <h2 className="section-title">
          My <span className="neon-text">Services</span>
        </h2>
        <div className="section-line" />

        <div className="services__grid">
          {services.map((service, i) => (
            <div key={service.title} className={`services__card glass-card services__card--${service.color}`}>
              <div className="services__card-num">0{i + 1}</div>
              <div className={`services__icon services__icon--${service.color}`}>{service.icon}</div>
              <h3 className="services__title">{service.title}</h3>
              <p className="services__desc">{service.desc}</p>
              <ul className="services__features">
                {service.features.map((f) => (
                  <li key={f} className={`services__feature services__feature--${service.color}`}>
                    <span className="services__feature-dot" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="services__cta glass-card">
          <div className="services__cta-content">
            <h3 className="services__cta-title">Ready to Build Your Dream Store?</h3>
            <p className="services__cta-sub">Let's discuss your project and create something extraordinary together.</p>
          </div>
          <div className="services__cta-actions">
            <a href="#contact" className="btn-neon">Get Free Quote</a>
          </div>
        </div>
      </div>
    </section>
  );
}
