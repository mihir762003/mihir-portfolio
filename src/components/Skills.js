import React, { useEffect, useRef, useState } from 'react';
import './Skills.css';

const skillCategories = [
  {
    title: 'Shopify & eCommerce',
    icon: '🛍️',
    color: 'cyan',
    skills: [
      { name: 'Shopify Theme Dev', level: 98 },
      { name: 'Liquid Templating', level: 96 },
      { name: 'Shopify Apps', level: 85 },
      { name: 'Headless / Hydrogen', level: 80 },
    ],
  },
  {
    title: 'Frontend Dev',
    icon: '💻',
    color: 'purple',
    skills: [
      { name: 'HTML5 / CSS3', level: 98 },
      { name: 'JavaScript', level: 90 },
      { name: 'React.js', level: 82 },
      { name: 'WordPress', level: 85 },
    ],
  },
  {
    title: 'Design Tools',
    icon: '🎨',
    color: 'pink',
    skills: [
      { name: 'Figma', level: 92 },
      { name: 'Adobe Photoshop', level: 88 },
      { name: 'Adobe Illustrator', level: 85 },
      { name: 'UI/UX Design', level: 88 },
    ],
  },
];

const techStack = [
  'Shopify', 'Liquid', 'HTML5', 'CSS3', 'JavaScript', 'React',
  'Figma', 'Photoshop', 'Illustrator', 'WordPress', 'Git', 'Hydrogen',
  'Shopify CLI', 'Dawn Theme', 'TailwindCSS', 'REST API',
];

function SkillBar({ name, level, color, animate }) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className={`skill-bar__num skill-bar__num--${color}`}>{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className={`skill-bar__fill skill-bar__fill--${color}`}
          style={{ width: animate ? `${level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section skills" id="skills" ref={ref}>
      <div className="container">
        <p className="about__tag neon-text" style={{ textAlign: 'center', marginBottom: 8 }}>// WHAT I KNOW</p>
        <h2 className="section-title">
          My <span className="neon-text">Skills</span>
        </h2>
        <div className="section-line" />

        <div className="skills__grid">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="glass-card skills__card">
              <div className={`skills__card-header skills__card-header--${cat.color}`}>
                <span className="skills__card-icon">{cat.icon}</span>
                <span className="skills__card-title">{cat.title}</span>
              </div>
              <div className="skills__bars">
                {cat.skills.map((sk) => (
                  <SkillBar key={sk.name} {...sk} color={cat.color} animate={animate} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Badges */}
        <div className="skills__stack">
          <p className="skills__stack-title">Tech Stack</p>
          <div className="skills__badges">
            {techStack.map((tech) => (
              <span key={tech} className="skills__badge glass-card">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
