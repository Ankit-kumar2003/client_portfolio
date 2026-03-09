import React, { useState, useEffect, useRef } from 'react';

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}
function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: `all 0.75s ease ${delay}s` }}>{children}</div>;
}

const inputStyle = {
  width: '100%', background: '#122040', border: '1px solid rgba(201,151,58,0.2)',
  borderRadius: 8, padding: '14px 18px', color: '#f5ede0',
  fontFamily: 'DM Sans, sans-serif', fontSize: 14,
  outline: 'none', transition: 'border-color 0.25s',
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  const contacts = [
    { icon: '📧', label: 'Email', value: 'ishararashmi2000@gmail.com', link: 'mailto:ishararashmi2000@gmail.com' },
    { icon: '📞', label: 'Phone', value: '077 323 4899', link: 'tel:+94773234899' },
    { icon: '📍', label: 'Location', value: 'No. 35, Isinbassagama, Medawachchiya, Sri Lanka', link: null },
    { icon: '🕐', label: 'Availability', value: 'Mon – Fri, 9am – 5pm (IST)', link: null },
  ];

  return (
    <div className="page-wrapper">

      {/* Hero */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(180deg, #0d1e38, #0a1628)', borderBottom: '1px solid rgba(201,151,58,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse 60% 50% at 60% 40%, rgba(42,157,143,0.06), transparent)' }} />
        <div className="container">
          <div className="section-label">Contact</div>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Let's start a<br /><em>conversation</em>
          </h1>
          <p style={{ fontSize: 16, color: '#8899bb', maxWidth: 520, lineHeight: 1.85 }}>
            Whether it's a teaching opportunity, a collaboration, or just a hello — Ishara would love to hear from you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 56 }}>

            {/* Contact Info */}
            <FadeIn delay={0}>
              <div>
                <div className="section-label">Reach Out</div>
                <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 600, color: '#f5ede0', marginBottom: 12, lineHeight: 1.2 }}>
                  Direct <em style={{ color: '#c9973a' }}>contact</em> details
                </h2>
                <div style={{ width: 60, height: 2, background: 'linear-gradient(90deg, #c9973a, transparent)', marginBottom: 36 }} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
                  {contacts.map(({ icon, label, value, link }) => (
                    <div key={label} style={{ display: 'flex', gap: 18, alignItems: 'flex-start', padding: '18px 22px', background: '#0d1e38', border: '1px solid rgba(201,151,58,0.12)', borderRadius: 12 }}>
                      <span style={{ fontSize: 24, flexShrink: 0 }}>{icon}</span>
                      <div>
                        <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
                        {link
                          ? <a href={link} style={{ fontSize: 14, color: '#ccd6e8', textDecoration: 'none', transition: 'color 0.25s' }}
                              onMouseEnter={e => e.target.style.color = '#c9973a'}
                              onMouseLeave={e => e.target.style.color = '#ccd6e8'}>{value}</a>
                          : <span style={{ fontSize: 14, color: '#ccd6e8' }}>{value}</span>
                        }
                      </div>
                    </div>
                  ))}
                </div>

                {/* What I'm Open To */}
                <div style={{ background: '#0d1e38', border: '1px solid rgba(201,151,58,0.12)', borderRadius: 12, padding: '24px 26px' }}>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase', marginBottom: 16 }}>Open To</div>
                  {['Teaching positions (schools & institutions)', 'English tutoring (individual & group)', 'Content development & curriculum design', 'Academic project collaboration', 'Volunteer & community education'].map(item => (
                    <div key={item} style={{ display: 'flex', gap: 12, marginBottom: 10, alignItems: 'center' }}>
                      <span style={{ color: '#2a9d8f', fontSize: 14, flexShrink: 0 }}>✓</span>
                      <span style={{ fontSize: 13.5, color: '#8899bb' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Contact Form */}
            <FadeIn delay={0.15}>
              <div style={{ background: '#0d1e38', border: '1px solid rgba(201,151,58,0.15)', borderRadius: 20, padding: '40px 40px' }}>
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '40px 0' }}>
                    <div style={{ fontSize: 56, marginBottom: 24 }}>✨</div>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 28, fontWeight: 600, color: '#f5ede0', marginBottom: 14 }}>
                      Message <em style={{ color: '#c9973a' }}>Received!</em>
                    </h3>
                    <p style={{ fontSize: 15, color: '#8899bb', lineHeight: 1.8, marginBottom: 28, maxWidth: 340, margin: '0 auto 28px' }}>
                      Thank you, {form.name}! I'll get back to you within 1–2 working days.
                    </p>
                    <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="btn-outline">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase', marginBottom: 6 }}>Send a Message</div>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600, color: '#f5ede0', marginBottom: 28 }}>
                      I'll get back to you <em style={{ color: '#c9973a' }}>promptly</em>
                    </h3>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        {[{ name: 'name', label: 'Full Name', placeholder: 'Your name', type: 'text' }, { name: 'email', label: 'Email Address', placeholder: 'your@email.com', type: 'email' }].map(({ name, label, placeholder, type }) => (
                          <div key={name}>
                            <label style={{ display: 'block', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase', marginBottom: 8 }}>{label}</label>
                            <input
                              type={type} name={name} value={form[name]}
                              onChange={handleChange} placeholder={placeholder}
                              required
                              style={{ ...inputStyle, borderColor: focused === name ? '#c9973a' : 'rgba(201,151,58,0.2)' }}
                              onFocus={() => setFocused(name)} onBlur={() => setFocused('')}
                            />
                          </div>
                        ))}
                      </div>

                      <div>
                        <label style={{ display: 'block', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase', marginBottom: 8 }}>Subject</label>
                        <input
                          type="text" name="subject" value={form.subject}
                          onChange={handleChange} placeholder="What's this about?"
                          style={{ ...inputStyle, borderColor: focused === 'subject' ? '#c9973a' : 'rgba(201,151,58,0.2)' }}
                          onFocus={() => setFocused('subject')} onBlur={() => setFocused('')}
                        />
                      </div>

                      <div>
                        <label style={{ display: 'block', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase', marginBottom: 8 }}>Message</label>
                        <textarea
                          name="message" value={form.message}
                          onChange={handleChange} placeholder="Tell me about your opportunity, question, or just say hello..."
                          required rows={6}
                          style={{ ...inputStyle, resize: 'vertical', borderColor: focused === 'message' ? '#c9973a' : 'rgba(201,151,58,0.2)' }}
                          onFocus={() => setFocused('message')} onBlur={() => setFocused('')}
                        />
                      </div>

                      <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: 6 }}>
                        Send Message ✉️
                      </button>
                    </form>
                  </>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="section-sm" style={{ background: '#060e1a' }}>
        <div className="container">
          <FadeIn>
            <div style={{ background: '#0d1e38', border: '1px solid rgba(201,151,58,0.12)', borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ padding: '36px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
                <div>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase', marginBottom: 8 }}>Location</div>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600, color: '#f5ede0', marginBottom: 6 }}>Based in Medawachchiya</h3>
                  <p style={{ fontSize: 14, color: '#8899bb' }}>No. 35, Isinbassagama, Medawachchiya, North Central Province, Sri Lanka 🇱🇰</p>
                </div>
                <a href="https://maps.google.com/?q=Medawachchiya,Sri+Lanka" target="_blank" rel="noreferrer" className="btn-outline">
                  View on Google Maps →
                </a>
              </div>
              <div style={{ height: 200, background: 'linear-gradient(135deg, #0a1e3a, #122040)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTop: '1px solid rgba(201,151,58,0.1)' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 48, marginBottom: 10 }}>🗺️</div>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#8899bb', letterSpacing: 2 }}>MEDAWACHCHIYA · SRI LANKA</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
