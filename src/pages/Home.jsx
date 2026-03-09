import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function StatCard({ number, label, delay }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)',
      transition: `all 0.7s ease ${delay}s`,
      textAlign: 'center',
    }}>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 52, fontWeight: 700, color: '#c9973a', lineHeight: 1 }}>{number}</div>
      <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: '#8899bb', textTransform: 'uppercase', marginTop: 8 }}>{label}</div>
    </div>
  );
}

function QuickCard({ icon, title, desc, path, delay }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)',
      transition: `all 0.7s ease ${delay}s`,
    }}>
      <Link to={path}>
        <div style={{
          background: '#122040', border: '1px solid rgba(201,151,58,0.15)', borderRadius: 12,
          padding: '32px 28px', cursor: 'pointer',
          transition: 'all 0.35s ease',
          height: '100%',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,151,58,0.5)'; e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.4)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,151,58,0.15)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <div style={{ fontSize: 36, marginBottom: 16 }}>{icon}</div>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontWeight: 600, color: '#f5ede0', marginBottom: 10 }}>{title}</div>
          <p style={{ fontSize: 13.5, color: '#8899bb', lineHeight: 1.7 }}>{desc}</p>
          <div style={{ marginTop: 20, fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#c9973a', letterSpacing: 1 }}>Explore →</div>
        </div>
      </Link>
    </div>
  );
}

export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => { setTimeout(() => setHeroVisible(true), 100); }, []);

  const [aboutRef, aboutVisible] = useInView();
  const [statsRef, statsVisible] = useInView();

  const quickLinks = [
    { icon: '🎓', title: 'Education', desc: 'HND in English, BA in Social Sciences, NVQ Level 4 — a lifelong commitment to learning.', path: '/education', delay: 0 },
    { icon: '💼', title: 'Experience', desc: 'Classroom teaching & university-level project support across two 6-month internships.', path: '/experience', delay: 0.1 },
    { icon: '🛠️', title: 'Skills', desc: 'From lesson planning to MS Office — a versatile skill set built for the modern classroom.', path: '/skills', delay: 0.2 },
    { icon: '📜', title: 'Certifications', desc: 'Formally recognised qualifications that underpin her professional practice.', path: '/certifications', delay: 0.3 },
    { icon: '📂', title: 'Portfolio', desc: 'Teaching materials, academic projects and resources created with care.', path: '/portfolio', delay: 0.4 },
    { icon: '✉️', title: 'Contact', desc: 'Ready to connect, collaborate, or discuss teaching opportunities.', path: '/contact', delay: 0.5 },
  ];

  return (
    <div className="page-wrapper" style={{ paddingTop: 0 }}>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {/* Background mesh */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #060e1a 0%, #0a1628 50%, #0d2244 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse 80% 60% at 70% 40%, rgba(201,151,58,0.07) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(42,157,143,0.06) 0%, transparent 60%)' }} />

        {/* Decorative grid */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(201,151,58,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(201,151,58,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px', opacity: 0.6 }} />

        {/* Floating orbs */}
        <div style={{ position: 'absolute', top: '15%', right: '10%', width: 320, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,151,58,0.08), transparent 70%)', animation: 'float 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '20%', left: '5%', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(42,157,143,0.07), transparent 70%)', animation: 'float 10s ease-in-out infinite reverse' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: 100, paddingBottom: 80 }}>
          <div style={{ maxWidth: 700 }}>
            {/* Tag */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(201,151,58,0.1)', border: '1px solid rgba(201,151,58,0.3)',
              borderRadius: 40, padding: '7px 18px', marginBottom: 32,
              opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.7s ease 0.1s',
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#c9973a', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase' }}>
                English Educator · Sri Lanka
              </span>
            </div>

            {/* Name */}
            <h1 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
              fontWeight: 600, lineHeight: 1.05,
              color: '#f5ede0', marginBottom: 12,
              opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s ease 0.25s',
            }}>
              Ishara<br />
              <span style={{ fontStyle: 'italic', color: '#c9973a' }}>Rashmi</span>
            </h1>

            {/* Role */}
            <div style={{
              fontFamily: 'DM Mono, monospace', fontSize: 13, letterSpacing: 3, color: '#2a9d8f',
              textTransform: 'uppercase', marginBottom: 28,
              opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.7s ease 0.4s',
            }}>
              Educator · Communicator · Lifelong Learner
            </div>

            {/* Bio */}
            <p style={{
              fontSize: 17, color: '#8899bb', lineHeight: 1.85, maxWidth: 520, marginBottom: 40,
              opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.7s ease 0.55s',
            }}>
              A passionate English language educator with a Higher National Diploma in English
              and 12+ months of hands-on classroom and university experience. Committed to
              inspiring students through creative, student-centered teaching.
            </p>

            {/* CTA Buttons */}
            <div style={{
              display: 'flex', gap: 16, flexWrap: 'wrap',
              opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.7s ease 0.7s',
            }}>
              <Link to="/about" className="btn-primary">Discover My Journey</Link>
              <Link to="/contact" className="btn-outline">Get In Touch</Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          opacity: heroVisible ? 0.6 : 0, transition: 'opacity 1s ease 1.5s',
        }}>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 3, color: '#8899bb', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ width: 1, height: 50, background: 'linear-gradient(#c9973a, transparent)', animation: 'scrollLine 2s ease-in-out infinite' }} />
        </div>
      </section>

      {/* ── STATS ── */}
      <section ref={statsRef} style={{ padding: '60px 0', borderTop: '1px solid rgba(201,151,58,0.1)', borderBottom: '1px solid rgba(201,151,58,0.1)', background: '#0d1e38' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 40 }}>
            <StatCard number="12+" label="Months Experience" delay={0} />
            <StatCard number="60+" label="Students Taught" delay={0.1} />
            <StatCard number="3" label="Qualifications" delay={0.2} />
            <StatCard number="2" label="Institutions" delay={0.3} />
          </div>
        </div>
      </section>

      {/* ── ABOUT SNIPPET ── */}
      <section ref={aboutRef} className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 64, alignItems: 'center' }}>
            <div style={{ opacity: aboutVisible ? 1 : 0, transform: aboutVisible ? 'translateX(0)' : 'translateX(-40px)', transition: 'all 0.8s ease' }}>
              <div className="section-label">About Me</div>
              <h2 className="section-title">Teaching is an <em>art</em> I live every day</h2>
              <div className="gold-divider" />
              <p style={{ color: '#8899bb', fontSize: 15, lineHeight: 1.85, marginBottom: 20 }}>
                Born on July 16, 2000, in Sri Lanka, I discovered my passion for language and communication early on.
                My journey from completing my A/Levels in the Arts stream to earning my HND in English has been shaped
                by a deep love for empowering others through the gift of language.
              </p>
              <p style={{ color: '#8899bb', fontSize: 15, lineHeight: 1.85, marginBottom: 32 }}>
                Through classroom teaching and university-level project work, I've developed a versatile,
                student-centered approach that blends structure with creativity.
              </p>
              <Link to="/about" className="btn-primary">Read My Full Story</Link>
            </div>

            <div style={{ opacity: aboutVisible ? 1 : 0, transform: aboutVisible ? 'translateX(0)' : 'translateX(40px)', transition: 'all 0.8s ease 0.2s' }}>
              {/* Feature cards */}
              {[
                { icon: '🌟', title: 'Student-Centered Teaching', desc: 'Every lesson is designed with the learner at the heart — engaging, relevant, and empowering.' },
                { icon: '📚', title: 'Continuous Learning', desc: 'Currently completing a BA in Social Sciences while applying every insight to my teaching practice.' },
                { icon: '🌏', title: 'Bilingual Communicator', desc: 'Native Sinhala speaker with professional English proficiency — bridging language gaps with ease.' },
              ].map(({ icon, title, desc }, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 18, marginBottom: 24,
                  padding: 20, background: '#122040', borderRadius: 10,
                  border: '1px solid rgba(201,151,58,0.1)',
                }}>
                  <span style={{ fontSize: 28, flexShrink: 0 }}>{icon}</span>
                  <div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 18, fontWeight: 600, color: '#f5ede0', marginBottom: 6 }}>{title}</div>
                    <p style={{ fontSize: 13, color: '#8899bb', lineHeight: 1.7 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK LINKS GRID ── */}
      <section className="section" style={{ background: '#060e1a' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>Explore</div>
            <h2 className="section-title" style={{ textAlign: 'center' }}>Everything in <em>one place</em></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {quickLinks.map((item) => (
              <QuickCard key={item.path} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #0d2244, #122040)', borderTop: '1px solid rgba(201,151,58,0.15)', borderBottom: '1px solid rgba(201,151,58,0.15)', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, letterSpacing: 3, color: '#c9973a', textTransform: 'uppercase', marginBottom: 16 }}>Ready to connect?</div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: '#f5ede0', marginBottom: 16 }}>
            Let's build something <em style={{ color: '#c9973a' }}>meaningful</em> together
          </h2>
          <p style={{ color: '#8899bb', fontSize: 15, maxWidth: 480, margin: '0 auto 36px' }}>
            Whether it's a teaching role, collaboration, or just a conversation — Ishara would love to hear from you.
          </p>
          <Link to="/contact" className="btn-primary">Start a Conversation</Link>
        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; } 50% { opacity: 0.4; }
        }
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
      `}</style>
    </div>
  );
}
