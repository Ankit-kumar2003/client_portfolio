import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function SkillBar({ name, level, color, delay }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
        <span style={{ fontSize: 13.5, color: '#ccd6e8', fontWeight: 500 }}>{name}</span>
        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: color }}>{level}%</span>
      </div>
      <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 6, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 6,
          background: `linear-gradient(90deg, ${color}, ${color}aa)`,
          width: visible ? `${level}%` : '0%',
          transition: `width 1.2s cubic-bezier(0.4,0,0.2,1) ${delay}s`,
          boxShadow: `0 0 10px ${color}55`,
        }} />
      </div>
    </div>
  );
}

function SkillBadge({ name, icon }) {
  return (
    <div style={{
      background: '#122040', border: '1px solid rgba(201,151,58,0.15)',
      borderRadius: 10, padding: '14px 18px',
      display: 'flex', alignItems: 'center', gap: 10,
      transition: 'all 0.3s ease',
      cursor: 'default',
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,151,58,0.45)'; e.currentTarget.style.background = '#1a2f55'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,151,58,0.15)'; e.currentTarget.style.background = '#122040'; }}
    >
      <span style={{ fontSize: 20 }}>{icon}</span>
      <span style={{ fontSize: 13.5, color: '#ccd6e8', fontWeight: 500 }}>{name}</span>
    </div>
  );
}

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: `all 0.75s ease ${delay}s` }}>{children}</div>;
}

export default function Skills() {
  const teachingSkills = [
    { name: 'English Language Teaching (ELT)', level: 92, color: '#c9973a' },
    { name: 'Lesson Planning & Curriculum Design', level: 88, color: '#c9973a' },
    { name: 'Student Assessment & Feedback', level: 85, color: '#c9973a' },
    { name: 'Classroom Management', level: 87, color: '#c9973a' },
    { name: 'Differentiated Instruction', level: 80, color: '#c9973a' },
    { name: 'Academic Writing & Research', level: 83, color: '#c9973a' },
  ];
  const computerSkills = [
    { name: 'MS Office (Word, Excel, PowerPoint)', level: 85, color: '#2a9d8f' },
    { name: 'Google Workspace', level: 82, color: '#2a9d8f' },
    { name: 'Data Entry & Management', level: 88, color: '#2a9d8f' },
    { name: 'Digital Communication Tools', level: 80, color: '#2a9d8f' },
    { name: 'Internet Research', level: 87, color: '#2a9d8f' },
  ];
  const languageSkills = [
    { name: 'Sinhala', level: 100, color: '#e8b96a' },
    { name: 'English', level: 88, color: '#e8b96a' },
  ];
  const softSkills = [
    { name: '🤝', label: 'Teamwork & Collaboration' },
    { name: '💬', label: 'Communication' },
    { name: '⏰', label: 'Time Management' },
    { name: '🔄', label: 'Adaptability' },
    { name: '💡', label: 'Critical Thinking' },
    { name: '❤️', label: 'Empathy' },
    { name: '📋', label: 'Organisation' },
    { name: '🎯', label: 'Goal Orientation' },
    { name: '🧠', label: 'Problem Solving' },
    { name: '🌟', label: 'Leadership' },
  ];

  return (
    <div className="page-wrapper">

      {/* Hero */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(180deg, #0d1e38, #0a1628)', borderBottom: '1px solid rgba(201,151,58,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(42,157,143,0.06), transparent)' }} />
        <div className="container">
          <div className="section-label">Skills</div>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Competencies built<br />through <em>practice</em>
          </h1>
          <p style={{ fontSize: 16, color: '#8899bb', maxWidth: 520, lineHeight: 1.85 }}>
            A diverse skill set spanning teaching, technology, and communication — shaped by education and real-world experience.
          </p>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 36 }}>

            {/* Teaching */}
            <FadeIn delay={0}>
              <div style={{ background: '#0d1e38', border: '1px solid rgba(201,151,58,0.15)', borderRadius: 16, padding: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                  <span style={{ fontSize: 32 }}>🎓</span>
                  <div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: '#f5ede0' }}>Teaching Skills</div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: '#c9973a', textTransform: 'uppercase' }}>Core Competency</div>
                  </div>
                </div>
                {teachingSkills.map((s, i) => <SkillBar key={s.name} {...s} delay={0.1 + i * 0.07} />)}
              </div>
            </FadeIn>

            {/* Computer */}
            <FadeIn delay={0.1}>
              <div style={{ background: '#0d1e38', border: '1px solid rgba(42,157,143,0.2)', borderRadius: 16, padding: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                  <span style={{ fontSize: 32 }}>💻</span>
                  <div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: '#f5ede0' }}>Computer Skills</div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: '#2a9d8f', textTransform: 'uppercase' }}>NVQ Level 4 Certified</div>
                  </div>
                </div>
                {computerSkills.map((s, i) => <SkillBar key={s.name} {...s} delay={0.15 + i * 0.07} />)}
              </div>
            </FadeIn>

            {/* Languages */}
            <FadeIn delay={0.2}>
              <div style={{ background: '#0d1e38', border: '1px solid rgba(232,185,106,0.2)', borderRadius: 16, padding: 36 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                  <span style={{ fontSize: 32 }}>🌐</span>
                  <div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: '#f5ede0' }}>Languages</div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: '#e8b96a', textTransform: 'uppercase' }}>Bilingual</div>
                  </div>
                </div>
                {languageSkills.map((s, i) => <SkillBar key={s.name} {...s} delay={0.2 + i * 0.1} />)}
                <div style={{ marginTop: 28 }}>
                  {[{ lang: 'Sinhala', level: 'Native Speaker', flag: '🇱🇰' }, { lang: 'English', level: 'Professional Proficiency', flag: '🇬🇧' }].map(({ lang, level, flag }) => (
                    <div key={lang} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <span style={{ fontSize: 15, color: '#f5ede0', fontWeight: 500 }}>{flag}  {lang}</span>
                      <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, color: '#e8b96a', background: 'rgba(232,185,106,0.1)', padding: '3px 10px', borderRadius: 10 }}>{level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Soft Skills */}
      <section className="section" style={{ background: '#060e1a' }}>
        <div className="container">
          <FadeIn>
            <div style={{ marginBottom: 44 }}>
              <div className="section-label">Interpersonal</div>
              <h2 className="section-title">Soft Skills that <em>matter</em></h2>
              <div className="gold-divider" />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 14 }}>
              {softSkills.map(({ name, label }) => (
                <SkillBadge key={label} name={label} icon={name} />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Tools */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <FadeIn>
            <div style={{ marginBottom: 44 }}>
              <div className="section-label">Tools & Tech</div>
              <h2 className="section-title">Tools I work <em>with</em></h2>
              <div className="gold-divider" />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14 }}>
              {[
                { icon: '📝', name: 'MS Word' },
                { icon: '📊', name: 'MS Excel' },
                { icon: '📑', name: 'MS PowerPoint' },
                { icon: '📧', name: 'Gmail' },
                { icon: '📁', name: 'Google Drive' },
                { icon: '📋', name: 'Google Docs' },
                { icon: '🗓️', name: 'Google Calendar' },
                { icon: '🖥️', name: 'Windows OS' },
                { icon: '🔍', name: 'Internet Research' },
                { icon: '📹', name: 'Online Meeting Tools' },
              ].map(({ icon, name }) => (
                <SkillBadge key={name} name={name} icon={icon} />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section style={{ padding: '72px 0', textAlign: 'center', background: '#060e1a', borderTop: '1px solid rgba(201,151,58,0.1)' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 600, color: '#f5ede0', marginBottom: 16 }}>
            Formally <em style={{ color: '#c9973a' }}>recognised</em> expertise
          </h2>
          <p style={{ fontSize: 15, color: '#8899bb', maxWidth: 400, margin: '0 auto 32px' }}>See the certifications that back these skills.</p>
          <Link to="/certifications" className="btn-primary">View Certifications</Link>
        </div>
      </section>
    </div>
  );
}
