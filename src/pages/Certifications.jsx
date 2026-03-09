import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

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

const certifications = [
  {
    icon: '📖',
    title: 'Higher National Diploma (HND) in English',
    issuer: 'SLIATE – Sri Lanka Institute of Advanced Technological Education',
    year: '2023',
    category: 'Academic',
    color: '#c9973a',
    desc: 'The highest academic qualification in her current portfolio. This nationally recognised diploma covers linguistics, literature, communication theory, and English pedagogy at an advanced level.',
    skills: ['English Linguistics', 'Literature', 'Pedagogy', 'Communication Theory'],
    badge: 'HND',
  },
  {
    icon: '💻',
    title: 'NVQ Level 4 in Computer Studies',
    issuer: 'Vocational Training Authority of Sri Lanka',
    year: '2022',
    category: 'Technical',
    color: '#2a9d8f',
    desc: 'A nationally recognised NVQ (National Vocational Qualification) Level 4 in Information Technology, covering computer applications, data management, and digital communication tools.',
    skills: ['MS Office Suite', 'Data Management', 'Digital Communication', 'IT Fundamentals'],
    badge: 'NVQ4',
  },
  {
    icon: '🏫',
    title: 'English Teaching Internship Certificate',
    issuer: 'A/Isipathana Mahavidyalaya',
    year: '2023',
    category: 'Professional',
    color: '#e8b96a',
    desc: 'Formal certificate of completion for a 6-month English teaching internship, awarded upon successful delivery of structured lessons to secondary school students.',
    skills: ['Classroom Teaching', 'Lesson Delivery', 'Student Assessment', 'Curriculum Alignment'],
    badge: 'CERT',
  },
  {
    icon: '🏛️',
    title: 'Project Internship Certificate',
    issuer: 'University of Rajarata, Faculty of Technology',
    year: '2024',
    category: 'Professional',
    color: '#e8b96a',
    desc: 'Formal certificate awarded upon completion of a 6-month project assistant internship within the Department of Technology, University of Rajarata.',
    skills: ['Research Support', 'Academic Administration', 'Documentation', 'Faculty Collaboration'],
    badge: 'CERT',
  },
  {
    icon: '📚',
    title: 'G.C.E. Advanced Level Certificate',
    issuer: 'Department of Examinations, Sri Lanka',
    year: '2020',
    category: 'Academic',
    color: '#c9973a',
    desc: 'Completed the Sri Lankan Advanced Level examinations in the Arts stream with a Z-Score of 1.0350, covering Geography, Political Science, Sinhala, and General English.',
    skills: ['Geography', 'Political Science', 'Sinhala', 'General English'],
    badge: 'A/L',
    zscore: '1.0350',
  },
  {
    icon: '🏫',
    title: 'G.C.E. Ordinary Level Certificate',
    issuer: 'Department of Examinations, Sri Lanka',
    year: '2017',
    category: 'Academic',
    color: '#c9973a',
    desc: 'Passed 9 subjects at the Ordinary Level with results including an A in Buddhism, and B grades in English and Sinhala. Demonstrated broad academic foundations.',
    skills: ['English', 'Sinhala', 'Science', 'Mathematics', 'History'],
    badge: 'O/L',
  },
];

const categoryColors = { Academic: '#c9973a', Technical: '#2a9d8f', Professional: '#e8b96a' };

export default function Certifications() {
  const [filter, setFilter] = useState('All');
  const cats = ['All', 'Academic', 'Technical', 'Professional'];
  const filtered = filter === 'All' ? certifications : certifications.filter(c => c.category === filter);

  return (
    <div className="page-wrapper">

      {/* Hero */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(180deg, #0d1e38, #0a1628)', borderBottom: '1px solid rgba(201,151,58,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse 50% 60% at 20% 50%, rgba(201,151,58,0.06), transparent)' }} />
        <div className="container">
          <div className="section-label">Certifications</div>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Formally <em>recognised</em><br />& verified
          </h1>
          <p style={{ fontSize: 16, color: '#8899bb', maxWidth: 520, lineHeight: 1.85 }}>
            Each qualification represents a chapter of dedicated study, examination, and professional growth.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section style={{ padding: '24px 0', background: '#0d1e38', borderBottom: '1px solid rgba(201,151,58,0.1)', position: 'sticky', top: 72, zIndex: 100 }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 10 }}>
            {cats.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)} style={{
                padding: '7px 20px', borderRadius: 30,
                background: filter === cat ? '#c9973a' : 'rgba(201,151,58,0.08)',
                color: filter === cat ? '#0a1628' : '#8899bb',
                border: `1px solid ${filter === cat ? '#c9973a' : 'rgba(201,151,58,0.2)'}`,
                fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 500,
                transition: 'all 0.25s', cursor: 'pointer',
              }}>{cat}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 28 }}>
            {filtered.map((cert, i) => (
              <FadeIn key={cert.title} delay={i * 0.08}>
                <div style={{
                  background: '#0d1e38', border: `1px solid ${cert.color}22`,
                  borderRadius: 18, overflow: 'hidden', height: '100%',
                  display: 'flex', flexDirection: 'column',
                  transition: 'all 0.35s ease',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = `${cert.color}55`; e.currentTarget.style.boxShadow = `0 20px 44px rgba(0,0,0,0.3)`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = `${cert.color}22`; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  {/* Top bar */}
                  <div style={{ height: 4, background: `linear-gradient(90deg, ${cert.color}, ${cert.color}44)` }} />

                  {/* Badge and meta */}
                  <div style={{ padding: '28px 28px 20px', background: `linear-gradient(135deg, ${cert.color}10, transparent)` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                        <div style={{ width: 52, height: 52, background: `${cert.color}18`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>
                          {cert.icon}
                        </div>
                        <div>
                          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 18, fontWeight: 700, color: cert.color }}>{cert.badge}</div>
                          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 1.5, color: '#8899bb', textTransform: 'uppercase' }}>{cert.year}</div>
                        </div>
                      </div>
                      <span style={{ background: `${categoryColors[cert.category]}15`, color: categoryColors[cert.category], border: `1px solid ${categoryColors[cert.category]}30`, borderRadius: 20, padding: '3px 11px', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 1 }}>{cert.category}</span>
                    </div>
                  </div>

                  <div style={{ padding: '0 28px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 600, color: '#f5ede0', marginBottom: 6, lineHeight: 1.3 }}>{cert.title}</h3>
                    <div style={{ fontSize: 12, color: cert.color, fontStyle: 'italic', marginBottom: 14 }}>{cert.issuer}</div>
                    {cert.zscore && (
                      <div style={{ display: 'inline-block', background: 'rgba(201,151,58,0.1)', border: '1px solid rgba(201,151,58,0.2)', borderRadius: 6, padding: '3px 12px', fontFamily: 'DM Mono, monospace', fontSize: 10, color: '#c9973a', marginBottom: 12, width: 'fit-content' }}>
                        Z-Score: {cert.zscore}
                      </div>
                    )}
                    <p style={{ fontSize: 13, color: '#8899bb', lineHeight: 1.75, marginBottom: 18, flex: 1 }}>{cert.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      {cert.skills.map(s => (
                        <span key={s} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#8899bb', borderRadius: 6, padding: '3px 10px', fontSize: 11 }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Future Certifications */}
      <section className="section" style={{ background: '#060e1a' }}>
        <div className="container">
          <FadeIn>
            <div style={{ marginBottom: 40 }}>
              <div className="section-label">Future Goals</div>
              <h2 className="section-title">Coming <em>next</em></h2>
              <div className="gold-divider" />
            </div>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { icon: '📘', title: 'CELTA / TEFL Certification', desc: 'International English teaching certification to expand global teaching opportunities.' },
              { icon: '🌐', title: 'IELTS Band 8+', desc: 'Targeting a high IELTS score to open doors to international academic and professional roles.' },
              { icon: '🎓', title: 'BA in Social Sciences', desc: 'Expected completion 2026 — a full undergraduate degree from The Open University of Sri Lanka.' },
            ].map(({ icon, title, desc }, i) => (
              <FadeIn key={title} delay={i * 0.1}>
                <div style={{ background: '#0d1e38', border: '1px dashed rgba(201,151,58,0.2)', borderRadius: 12, padding: 24 }}>
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 600, color: '#f5ede0', marginBottom: 8 }}>{title}</div>
                  <p style={{ fontSize: 13, color: '#8899bb', lineHeight: 1.7 }}>{desc}</p>
                  <div style={{ marginTop: 14, fontFamily: 'DM Mono, monospace', fontSize: 10, color: '#c9973a', letterSpacing: 1 }}>IN PROGRESS →</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '72px 0', textAlign: 'center', background: '#0a1628', borderTop: '1px solid rgba(201,151,58,0.1)' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 600, color: '#f5ede0', marginBottom: 16 }}>
            Interested in <em style={{ color: '#c9973a' }}>connecting</em>?
          </h2>
          <p style={{ fontSize: 15, color: '#8899bb', maxWidth: 400, margin: '0 auto 32px' }}>Reach out for collaboration, teaching roles, or just a conversation.</p>
          <Link to="/contact" className="btn-primary">Get In Touch</Link>
        </div>
      </section>
    </div>
  );
}
