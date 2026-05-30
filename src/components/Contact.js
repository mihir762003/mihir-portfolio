import React, { useState } from 'react';
import './Contact.css';

const contactInfo = [
  {
    icon: '📧',
    label: 'Email',
    value: 'mihir@example.com',
    link: 'mailto:mihir@example.com',
  },
  {
    icon: '📱',
    label: 'WhatsApp',
    value: '+91 98765 43210',
    link: 'https://wa.me/919876543210',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/mihirbhesaniya',
    link: 'https://linkedin.com',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/mihirbhesaniya',
    link: 'https://github.com',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <p className="about__tag neon-text" style={{ textAlign: 'center', marginBottom: 8 }}>// LET'S TALK</p>
        <h2 className="section-title">
          Get In <span className="neon-text">Touch</span>
        </h2>
        <div className="section-line" />

        <div className="contact__grid">
          {/* Info Side */}
          <div className="contact__info animate-fadeInLeft">
            <h3 className="contact__info-title">Let's Build Something Amazing</h3>
            <p className="contact__info-desc">
              Have a Shopify project in mind? Whether it's a custom theme, headless store,
              Shopify app, or complete store setup — I'm here to help turn your vision into reality.
            </p>

            <div className="contact__cards">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.link}
                  className="contact__card glass-card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="contact__card-icon">{item.icon}</span>
                  <div>
                    <div className="contact__card-label">{item.label}</div>
                    <div className="contact__card-value">{item.value}</div>
                  </div>
                  <svg className="contact__card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
              ))}
            </div>

            <div className="contact__availability">
              <span className="contact__avail-dot" />
              <span>Currently available for freelance projects</span>
            </div>
          </div>

          {/* Form Side */}
          <div className="contact__form-wrap animate-fadeInRight delay-2">
            <div className="glass-card contact__form-card">
              {sent ? (
                <div className="contact__success">
                  <div className="contact__success-icon">✅</div>
                  <h3>Message Sent!</h3>
                  <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact__form">
                  <div className="contact__form-row">
                    <div className="contact__field">
                      <label className="contact__label">Your Name</label>
                      <input
                        className="contact__input"
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="contact__field">
                      <label className="contact__label">Email Address</label>
                      <input
                        className="contact__input"
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="contact__field">
                    <label className="contact__label">Subject</label>
                    <input
                      className="contact__input"
                      type="text"
                      name="subject"
                      placeholder="Custom Shopify Theme Development"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="contact__field">
                    <label className="contact__label">Message</label>
                    <textarea
                      className="contact__input contact__textarea"
                      name="message"
                      placeholder="Tell me about your project..."
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                    />
                  </div>

                  <button type="submit" className="btn-neon contact__submit">
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
