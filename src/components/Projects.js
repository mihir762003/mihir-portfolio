import React, { useState } from 'react';
import './Projects.css';

const categories = ['All', 'Custom Theme', 'Shopify App', 'Headless', 'Store Setup'];

const projects = [
  {
    id: 1,
    title: 'LuxeWear Fashion Store',
    category: 'Custom Theme',
    tags: ['Liquid', 'CSS', 'JavaScript', 'Figma'],
    desc: 'Fully custom Shopify theme from scratch for a premium fashion brand. Includes mega menu, size guide, 3D product viewer integration, and BFCM sales sections.',
    color: '#00f5ff',
    icon: '👗',
    features: ['Custom Sections', 'BFCM Ready', 'Mobile First', 'Page Speed 95+'],
  },
  {
    id: 2,
    title: 'TechGadgets Headless Store',
    category: 'Headless',
    tags: ['Hydrogen', 'Oxygen', 'React', 'GraphQL'],
    desc: 'Headless Shopify store built with Hydrogen & Oxygen for a tech gadgets brand. Blazing fast, fully custom React components, Shopify Storefront API.',
    color: '#bf5af2',
    icon: '⚡',
    features: ['Hydrogen 2.0', 'Oxygen Deploy', 'GraphQL API', 'Sub-second Load'],
  },
  {
    id: 3,
    title: 'FreshMart Grocery Store',
    category: 'Store Setup',
    tags: ['Dawn Theme', 'Liquid', 'Shopify Payments', 'SEO'],
    desc: 'Complete Shopify store setup for a local grocery chain. Theme customization, product import, payment gateway, shipping configuration, and SEO optimization.',
    color: '#39ff14',
    icon: '🛒',
    features: ['100+ Products', 'Local Delivery', 'Multi-location', 'SEO Optimized'],
  },
  {
    id: 4,
    title: 'SmartReview App',
    category: 'Shopify App',
    tags: ['Node.js', 'Shopify API', 'React', 'Polaris'],
    desc: 'Custom Shopify app for automated review collection & display. Sends post-purchase emails, collects star ratings, and displays them beautifully on product pages.',
    color: '#ff2d78',
    icon: '⭐',
    features: ['Auto Emails', 'Review Widgets', 'Admin Dashboard', 'App Bridge'],
  },
  {
    id: 5,
    title: 'OrganicLife Wellness Brand',
    category: 'Custom Theme',
    tags: ['Liquid', 'CSS3', 'JS Animations', 'Figma'],
    desc: 'Bespoke organic wellness store with custom subscription box configurator, ingredient sourcing map, blog with rich content, and loyalty program UI.',
    color: '#00f5ff',
    icon: '🌿',
    features: ['Subscription Box', 'Custom Filters', 'Blog Engine', 'Loyalty UI'],
  },
  {
    id: 6,
    title: 'SnapQuote Pricing App',
    category: 'Shopify App',
    tags: ['Shopify API', 'React', 'Polaris', 'Webhooks'],
    desc: 'B2B quote management app for Shopify merchants. Customers request custom quotes, merchants respond with pricing, all managed from a clean admin interface.',
    color: '#bf5af2',
    icon: '💼',
    features: ['B2B Quotes', 'Email Alerts', 'PDF Export', 'Custom Pricing'],
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hovered, setHovered] = useState(null);

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <p className="about__tag neon-text" style={{ textAlign: 'center', marginBottom: 8 }}>// MY WORK</p>
        <h2 className="section-title">
          Featured <span className="neon-text">Projects</span>
        </h2>
        <div className="section-line" />

        {/* Filter */}
        <div className="projects__filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`projects__filter ${activeFilter === cat ? 'projects__filter--active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="projects__grid">
          {filtered.map((project) => (
            <div
              key={project.id}
              className="projects__card glass-card"
              style={{ '--card-color': project.color }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="projects__card-top">
                <div className="projects__card-icon">{project.icon}</div>
                <span className="projects__card-cat">{project.category}</span>
              </div>

              <h3 className="projects__card-title">{project.title}</h3>
              <p className="projects__card-desc">{project.desc}</p>

              <div className="projects__features">
                {project.features.map((f) => (
                  <span key={f} className="projects__feature">{f}</span>
                ))}
              </div>

              <div className="projects__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="projects__tag">{tag}</span>
                ))}
              </div>

              <div className={`projects__card-glow ${hovered === project.id ? 'projects__card-glow--active' : ''}`} />
            </div>
          ))}
        </div>

        <div className="projects__cta">
          <p className="projects__cta-text">Want to see more work or discuss a project?</p>
          <a href="#contact" className="btn-neon">Start a Project</a>
        </div>
      </div>
    </section>
  );
}
