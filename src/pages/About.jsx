import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeSection({ children, delay = 0, dir = 'up' }) {
  const [ref, visible] = useInView();
  const transforms = { up: 'translateY(40px)', left: 'translateX(-40px)', right: 'translateX(40px)' };
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : transforms[dir],
      transition: `all 0.8s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

export default function About() {
  const values = [
    { icon: '💡', title: 'Curiosity', desc: 'A genuine love for language and ideas that fuels every lesson and every conversation.' },
    { icon: '❤️', title: 'Empathy', desc: 'Understanding where students come from and meeting them with patience and encouragement.' },
    { icon: '🎯', title: 'Purpose', desc: 'Teaching with intention — every activity, every interaction is designed to make a real difference.' },
    { icon: '🌱', title: 'Growth', desc: 'Committed to evolving as an educator through continuous learning and reflection.' },
  ];

  const timeline = [
    { year: '2017', title: 'G.C.E. Ordinary Level', desc: 'Completed O/L with strong results, discovering a love for English and the Arts.', side: 'left' },
    { year: '2020', title: 'G.C.E. Advanced Level', desc: 'Completed A/L in the Arts stream with a Z-score of 1.0350, setting the foundation for a career in education.', side: 'right' },
    { year: '2022', title: 'NVQ Level 4 – Computer Studies', desc: 'Acquired formal computer literacy qualification from the Vocational Training Authority of Sri Lanka.', side: 'left' },
    { year: '2023', title: 'HND in English – SLIATE', desc: 'Completed the Higher National Diploma in English — the centrepiece of her academic journey.', side: 'right' },
    { year: '2023', title: 'Teaching Internship', desc: 'Delivered English lessons to 60+ students at A/Isipathana Mahavidyalaya over 6 transformative months.', side: 'left' },
    { year: '2024', title: 'Project Assistant – Rajarata University', desc: 'Supported the Faculty of Technology with documentation, research coordination and administration.', side: 'right' },
    { year: '2026', title: 'BA in Social Sciences (Expected)', desc: 'Currently following the BA programme at The Open University of Sri Lanka — expanding her academic horizons.', side: 'left' },
  ];

  return (
    <div className="page-wrapper">

      {/* ── Page Hero ── */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(180deg, #0d1e38 0%, #0a1628 100%)', borderBottom: '1px solid rgba(201,151,58,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: 400, height: 400, background: 'radial-gradient(circle, rgba(201,151,58,0.06), transparent 70%)' }} />
        <div className="container">
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: '#c9973a', textTransform: 'uppercase', marginBottom: 12 }}>About Me</div>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 600, color: '#f5ede0', lineHeight: 1.1, marginBottom: 24 }}>
            The person behind<br /><em style={{ color: '#c9973a' }}>the educator</em>
          </h1>
          <p style={{ fontSize: 16, color: '#8899bb', maxWidth: 560, lineHeight: 1.85 }}>
            More than a resume — a story of curiosity, resilience, and a deep belief in the power of language to transform lives.
          </p>
        </div>
      </section>

      {/* ── Introduction ── */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 64, alignItems: 'start' }}>
            <FadeSection dir="left">
              {/* Avatar placeholder with initials */}
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: '100%', maxWidth: 340, aspectRatio: '4/5',
                  background: 'linear-gradient(135deg, #122040, #1e3560)',
                  borderRadius: 16, border: '1px solid rgba(201,151,58,0.2)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto',
                }}>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 72, fontWeight: 700, color: '#c9973a', opacity: 0.5 }}>IR</div>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: '#8899bb', textTransform: 'uppercase', marginTop: 8 }}>Ishara Rashmi</div>
                </div>
                {/* Details card */}
                <div style={{
                  position: 'absolute', bottom: -20, right: -12,
                  background: '#122040', border: '1px solid rgba(201,151,58,0.2)',
                  borderRadius: 10, padding: '16px 20px',
                  display: 'none', // Hidden on mobile, shown via media query in style tag
                }} className="details-card">
                  {[['🎂', 'July 16, 2000'], ['🌍', 'Sri Lankan'], ['📍', 'Medawachchiya']].map(([icon, val]) => (
                    <div key={val} style={{ display: 'flex', gap: 10, marginBottom: 8, fontSize: 13, color: '#ccd6e8', alignItems: 'center' }}>
                      <span>{icon}</span><span>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeSection>

            <FadeSection dir="right" delay={0.1}>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: '#c9973a', textTransform: 'uppercase', marginBottom: 12 }}>My Story</div>
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 600, color: '#f5ede0', lineHeight: 1.2, marginBottom: 20 }}>
                Language as a bridge, teaching as a calling
              </h2>
              <div style={{ width: 60, height: 2, background: 'linear-gradient(90deg, #c9973a, transparent)', marginBottom: 28 }} />
              {[
                "I grew up in Medawachchiya, Sri Lanka, where the desire to communicate beyond boundaries drew me towards the English language. From my earliest school days, I found that a good teacher could change everything — and I knew I wanted to be that person for others.",
                "After completing my A/Levels with a focus on the Arts, I pursued the Higher National Diploma in English at SLIATE, deepening both my language expertise and my pedagogical understanding. Alongside this, I earned a NVQ Level 4 in Computer Studies — recognising that today's educators need digital fluency too.",
                "My two 6-month internships — one in the classroom at A/Isipathana Mahavidyalaya, and one supporting the Faculty of Technology at the University of Rajarata — gave me hands-on experience across the full spectrum of educational environments.",
                "Today, I'm following a Bachelor of Arts in Social Sciences at The Open University of Sri Lanka, continuing to grow as a thinker, a communicator, and an educator.",
              ].map((p, i) => (
                <p key={i} style={{ fontSize: 15, color: '#8899bb', lineHeight: 1.85, marginBottom: 16 }}>{p}</p>
              ))}

              <div style={{ display: 'flex', gap: 16, marginTop: 32, flexWrap: 'wrap' }}>
                <Link to="/experience" className="btn-primary">View Experience</Link>
                <Link to="/contact" className="btn-outline">Say Hello</Link>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── Personal Details ── */}
      <section className="section" style={{ background: '#060e1a' }}>
        <div className="container">
          <FadeSection>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <div className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>Details</div>
              <h2 className="section-title" style={{ textAlign: 'center' }}>At a <em>glance</em></h2>
            </div>
          </FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              { label: 'Full Name', value: 'Ishara Rashmi' },
              { label: 'Date of Birth', value: 'July 16, 2000' },
              { label: 'Gender', value: 'Female' },
              { label: 'Nationality', value: 'Sri Lankan' },
              { label: 'Location', value: 'Medawachchiya, Sri Lanka' },
              { label: 'Email', value: 'ishararashmi2000@gmail.com' },
              { label: 'Phone', value: '077 323 4899' },
              { label: 'Languages', value: 'Sinhala (Native), English (Professional)' },
            ].map(({ label, value }, i) => (
              <FadeSection key={label} delay={i * 0.05}>
                <div style={{ background: '#122040', border: '1px solid rgba(201,151,58,0.12)', borderRadius: 10, padding: '20px 22px' }}>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
                  <div style={{ fontSize: 14, color: '#f5ede0', fontWeight: 500 }}>{value}</div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <FadeSection>
            <div style={{ marginBottom: 48 }}>
              <div className="section-label">Philosophy</div>
              <h2 className="section-title">What I stand <em>for</em></h2>
              <div className="gold-divider" />
            </div>
          </FadeSection>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 24 }}>
            {values.map(({ icon, title, desc }, i) => (
              <FadeSection key={title} delay={i * 0.1}>
                <div style={{ background: '#0d1e38', border: '1px solid rgba(201,151,58,0.15)', borderRadius: 12, padding: 28, height: '100%' }}>
                  <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontWeight: 600, color: '#f5ede0', marginBottom: 10 }}>{title}</div>
                  <p style={{ fontSize: 13.5, color: '#8899bb', lineHeight: 1.75 }}>{desc}</p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="section" style={{ background: '#060e1a' }}>
        <div className="container">
          <FadeSection>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <div className="section-label" style={{ display: 'flex', justifyContent: 'center' }}>Journey</div>
              <h2 className="section-title" style={{ textAlign: 'center' }}>My <em>timeline</em></h2>
            </div>
          </FadeSection>
          <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
            {/* Centre line */}
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'linear-gradient(180deg, transparent, rgba(201,151,58,0.4), transparent)', transform: 'translateX(-50%)' }} />
            {timeline.map(({ year, title, desc, side }, i) => (
              <FadeSection key={i} delay={i * 0.1}>
                <div style={{
                  display: 'flex',
                  justifyContent: side === 'left' ? 'flex-start' : 'flex-end',
                  marginBottom: 32, position: 'relative',
                }}>
                  {/* Dot */}
                  <div style={{ position: 'absolute', left: '50%', top: 16, transform: 'translate(-50%,-50%)', width: 12, height: 12, borderRadius: '50%', background: '#c9973a', border: '2px solid #060e1a', zIndex: 2 }} />
                  <div style={{ width: '45%', background: '#122040', border: '1px solid rgba(201,151,58,0.15)', borderRadius: 10, padding: '18px 22px' }}>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#c9973a', letterSpacing: 2, marginBottom: 6 }}>{year}</div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 600, color: '#f5ede0', marginBottom: 8 }}>{title}</div>
                    <p style={{ fontSize: 13, color: '#8899bb', lineHeight: 1.7 }}>{desc}</p>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>
      <style>{`.details-card { display: block !important; } @media(max-width:600px){.details-card{display:none!important;}}`}</style>
    </div>
  );
}
