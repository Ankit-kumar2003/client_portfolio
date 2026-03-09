import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, dir = 'up' }) {
  const [ref, visible] = useInView();
  const t = { up: 'translateY(32px)', left: 'translateX(-32px)', right: 'translateX(32px)' };
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : t[dir], transition: `all 0.8s ease ${delay}s` }}>
      {children}
    </div>
  );
}

const qualifications = [
  {
    degree: 'Bachelor of Arts (BA) in Social Sciences',
    institution: 'The Open University of Sri Lanka',
    date: 'Expected 2026',
    status: 'In Progress',
    statusColor: '#2a9d8f',
    icon: '🎓',
    description: 'Currently following a BA programme encompassing sociology, political science, history, and communication. This degree deepens my understanding of society and human interaction — directly enriching my teaching approach.',
    highlights: ['Social Sciences', 'Research Methods', 'Academic Writing', 'Critical Analysis'],
  },
  {
    degree: 'Higher National Diploma (HND) in English',
    institution: 'SLIATE – Sri Lanka Institute of Advanced Technological Education',
    date: '2023',
    status: 'Completed',
    statusColor: '#c9973a',
    icon: '📖',
    description: 'The cornerstone of my academic formation. This comprehensive diploma covers linguistics, literature, communication theory, and pedagogy — equipping me with the knowledge and tools to teach English at a high level.',
    highlights: ['Linguistics & Language Studies', 'English Literature', 'Communication & Rhetoric', 'Teaching Methodology'],
  },
  {
    degree: 'NVQ Level 4 in Computer Studies',
    institution: 'Vocational Training Authority of Sri Lanka',
    date: '2022',
    status: 'Completed',
    statusColor: '#c9973a',
    icon: '💻',
    description: 'A nationally recognised qualification in information technology, covering computer applications, data management, and digital communication. Ensures I bring modern digital skills to the classroom.',
    highlights: ['MS Office Suite', 'Data Entry & Management', 'Digital Communication', 'IT Fundamentals'],
  },
  {
    degree: 'G.C.E. Advanced Level — Arts Stream',
    institution: 'Isinbassagama',
    date: '2020',
    status: 'Completed',
    statusColor: '#c9973a',
    icon: '📚',
    description: 'Completed the Sri Lankan Advanced Level examinations in the Arts stream with a commendable Z-Score of 1.0350, demonstrating consistent academic performance.',
    highlights: ['Geography (B)', 'Political Science (B)', 'Sinhala (B)', 'General English (S)'],
    zscore: '1.0350',
  },
  {
    degree: 'G.C.E. Ordinary Level',
    institution: 'Isinbassagama',
    date: '2017',
    status: 'Completed',
    statusColor: '#c9973a',
    icon: '🏫',
    description: 'Passed 9 subjects at the Ordinary Level, demonstrating a broad academic foundation across sciences, humanities, and languages.',
    highlights: ['Buddhism (A)', 'English (B)', 'Sinhala (B)', 'Science (C)', 'History (C)', 'Civic Education (C)'],
  },
];

export default function Education() {
  return (
    <div className="page-wrapper">

      {/* Hero */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(180deg, #0d1e38, #0a1628)', borderBottom: '1px solid rgba(201,151,58,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: 0, bottom: 0, width: 500, height: 300, background: 'radial-gradient(ellipse at right bottom, rgba(42,157,143,0.08), transparent 70%)' }} />
        <div className="container">
          <div className="section-label">Education</div>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Built on a foundation<br />of <em>deep learning</em>
          </h1>
          <p style={{ fontSize: 16, color: '#8899bb', maxWidth: 520, lineHeight: 1.85 }}>
            Every qualification tells a chapter of the story — from the first classroom to the university lecture hall.
          </p>
        </div>
      </section>

      {/* Overview stats */}
      <section style={{ padding: '40px 0', background: '#0d1e38', borderBottom: '1px solid rgba(201,151,58,0.1)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[['5', 'Qualifications'], ['2017 – 2026', 'Academic Journey'], ['3+', 'Institutions'], ['Arts + Tech', 'Dual Domain']].map(([val, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 700, color: '#c9973a' }}>{val}</div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 3, color: '#8899bb', textTransform: 'uppercase', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {qualifications.map((q, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div style={{
                  background: '#0d1e38', border: '1px solid rgba(201,151,58,0.15)', borderRadius: 16,
                  padding: '36px 40px', display: 'grid',
                  gridTemplateColumns: 'auto 1fr', gap: '0 32px',
                  position: 'relative', overflow: 'hidden',
                }}>
                  {/* Left accent bar */}
                  <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: q.statusColor, borderRadius: '16px 0 0 16px' }} />

                  {/* Icon col */}
                  <div style={{ fontSize: 40, paddingTop: 4, width: 56, textAlign: 'center' }}>{q.icon}</div>

                  {/* Content */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 6 }}>
                      <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)', fontWeight: 600, color: '#f5ede0' }}>{q.degree}</h3>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexShrink: 0 }}>
                        <span style={{ background: `${q.statusColor}20`, color: q.statusColor, fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 1.5, padding: '4px 12px', borderRadius: 20, border: `1px solid ${q.statusColor}40` }}>{q.status}</span>
                        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#8899bb' }}>{q.date}</span>
                      </div>
                    </div>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#c9973a', marginBottom: 14, fontStyle: 'italic' }}>{q.institution}</div>
                    {q.zscore && (
                      <div style={{ display: 'inline-block', background: 'rgba(201,151,58,0.1)', border: '1px solid rgba(201,151,58,0.2)', borderRadius: 6, padding: '4px 14px', fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#c9973a', marginBottom: 12 }}>
                        Z-Score: {q.zscore}
                      </div>
                    )}
                    <p style={{ fontSize: 14, color: '#8899bb', lineHeight: 1.8, marginBottom: 18 }}>{q.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {q.highlights.map(h => (
                        <span key={h} style={{ background: 'rgba(201,151,58,0.07)', border: '1px solid rgba(201,151,58,0.15)', borderRadius: 6, padding: '5px 14px', fontSize: 12, color: '#ccd6e8', fontFamily: 'DM Sans, sans-serif' }}>{h}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '72px 0', background: '#060e1a', textAlign: 'center', borderTop: '1px solid rgba(201,151,58,0.1)' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 600, color: '#f5ede0', marginBottom: 16 }}>
            Knowledge put into <em style={{ color: '#c9973a' }}>practice</em>
          </h2>
          <p style={{ fontSize: 15, color: '#8899bb', maxWidth: 420, margin: '0 auto 32px' }}>See how these qualifications translate into real-world experience.</p>
          <Link to="/experience" className="btn-primary">View My Experience</Link>
        </div>
      </section>
    </div>
  );
}
