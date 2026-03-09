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
  return <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(36px)', transition: `all 0.8s ease ${delay}s` }}>{children}</div>;
}

const experiences = [
  {
    title: 'English Teaching Intern',
    org: 'A/Isipathana Mahavidyalaya',
    duration: '6 Months',
    type: 'Teaching Internship',
    icon: '🏫',
    color: '#c9973a',
    overview: 'A formative 6-month teaching internship where I delivered English lessons to over 60 students across multiple grade levels in a structured school environment.',
    responsibilities: [
      'Delivered structured English language lessons to 60+ students across multiple grade levels, focusing on reading, writing, speaking and listening skills.',
      'Designed weekly lesson plans and learning materials aligned with the national curriculum, ensuring consistency and measurable learning outcomes.',
      'Assessed student progress through assignments, quizzes, and verbal activities; provided targeted feedback that contributed to improved classroom participation.',
      'Adapted teaching strategies to accommodate different learning styles and abilities, fostering an inclusive classroom environment.',
      'Collaborated with senior teachers and faculty to refine lesson delivery and integrate best practices in English language instruction.',
      'Organised classroom activities and group exercises that encouraged collaborative learning and peer communication.',
    ],
    skills: ['Lesson Planning', 'Curriculum Design', 'Student Assessment', 'Classroom Management', 'Differentiated Instruction', 'Communication'],
    impact: ['60+ students taught', 'Improved classroom participation', 'National curriculum alignment', '6 months of consistent delivery'],
  },
  {
    title: 'Project Assistant / Support',
    org: 'University of Rajarata, Faculty of Technology',
    duration: '6 Months',
    type: 'University Internship',
    icon: '🏛️',
    color: '#2a9d8f',
    overview: 'A professional 6-month internship within the Department of Technology, contributing to academic administration, research documentation, and faculty support across various projects.',
    responsibilities: [
      'Assisted the Department of Technology with research documentation, data organisation, and administrative coordination tasks.',
      'Maintained and updated departmental records, filing systems, and scheduling systems to improve operational workflow efficiency.',
      'Supported faculty members with correspondence drafting, report preparation, and logistical coordination for departmental events.',
      'Contributed to academic project support, including literature compilation, data entry, and formatting of research outputs.',
      'Coordinated with multiple department staff members, developing strong professional communication and interpersonal skills.',
      'Gained hands-on experience operating within a professional academic institution, understanding the workflow of a university faculty.',
    ],
    skills: ['Research Documentation', 'Data Entry', 'Administrative Coordination', 'Report Writing', 'MS Office', 'Professional Communication'],
    impact: ['Professional university environment', 'Departmental workflow support', 'Academic research exposure', '6 months of faculty-level experience'],
  },
];

export default function Experience() {
  return (
    <div className="page-wrapper">

      {/* Hero */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(180deg, #0d1e38, #0a1628)', borderBottom: '1px solid rgba(201,151,58,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 400, height: 400, background: 'radial-gradient(ellipse at left top, rgba(201,151,58,0.07), transparent 70%)' }} />
        <div className="container">
          <div className="section-label">Experience</div>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Where theory meets<br /><em>real-world impact</em>
          </h1>
          <p style={{ fontSize: 16, color: '#8899bb', maxWidth: 520, lineHeight: 1.85 }}>
            12+ months of hands-on experience across classroom teaching and university-level project support.
          </p>
        </div>
      </section>

      {/* Quick stats */}
      <section style={{ padding: '40px 0', background: '#0d1e38', borderBottom: '1px solid rgba(201,151,58,0.1)' }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', justifyContent: 'center' }}>
            {[['12+', 'Months Total'], ['2', 'Internships'], ['60+', 'Students Taught'], ['2', 'Institutions']].map(([val, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 700, color: '#c9973a' }}>{val}</div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 3, color: '#8899bb', textTransform: 'uppercase', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          {experiences.map((exp, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div style={{
                background: '#0d1e38', border: '1px solid rgba(201,151,58,0.15)',
                borderRadius: 20, padding: '40px 44px', marginBottom: 40,
                position: 'relative', overflow: 'hidden',
              }}>
                {/* Top accent */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${exp.color}, transparent)` }} />

                {/* Header */}
                <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap' }}>
                  <div style={{ fontSize: 48, flexShrink: 0 }}>{exp.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginBottom: 6 }}>
                      <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)', fontWeight: 600, color: '#f5ede0' }}>{exp.title}</h2>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <span style={{ background: `${exp.color}18`, color: exp.color, border: `1px solid ${exp.color}35`, borderRadius: 20, padding: '4px 14px', fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 1 }}>{exp.type}</span>
                        <span style={{ background: 'rgba(255,255,255,0.05)', color: '#8899bb', borderRadius: 20, padding: '4px 14px', fontFamily: 'DM Mono, monospace', fontSize: 10 }}>{exp.duration}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 15, color: exp.color, fontStyle: 'italic', fontFamily: 'Cormorant Garamond, serif' }}>{exp.org}</div>
                  </div>
                </div>

                {/* Overview */}
                <p style={{ fontSize: 15, color: '#8899bb', lineHeight: 1.85, marginBottom: 32, paddingLeft: 68 }}>{exp.overview}</p>

                {/* Two-col layout */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 36 }}>
                  {/* Responsibilities */}
                  <div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: exp.color, textTransform: 'uppercase', marginBottom: 18 }}>Responsibilities</div>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {exp.responsibilities.map((r, j) => (
                        <li key={j} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: exp.color, marginTop: 6, flexShrink: 0 }} />
                          <span style={{ fontSize: 13.5, color: '#8899bb', lineHeight: 1.7 }}>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    {/* Skills Used */}
                    <div style={{ marginBottom: 32 }}>
                      <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: exp.color, textTransform: 'uppercase', marginBottom: 14 }}>Skills Applied</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {exp.skills.map(s => (
                          <span key={s} style={{ background: `${exp.color}12`, border: `1px solid ${exp.color}25`, color: '#ccd6e8', borderRadius: 6, padding: '6px 14px', fontSize: 12 }}>{s}</span>
                        ))}
                      </div>
                    </div>

                    {/* Impact */}
                    <div>
                      <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: exp.color, textTransform: 'uppercase', marginBottom: 14 }}>Key Impact</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {exp.impact.map(item => (
                          <div key={item} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            <span style={{ color: exp.color, fontSize: 16 }}>✓</span>
                            <span style={{ fontSize: 13.5, color: '#ccd6e8' }}>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* What I Learned */}
      <section className="section" style={{ background: '#060e1a' }}>
        <div className="container">
          <FadeIn>
            <div style={{ marginBottom: 48 }}>
              <div className="section-label">Reflection</div>
              <h2 className="section-title">What I <em>learned</em></h2>
              <div className="gold-divider" />
            </div>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[
              { icon: '🧠', title: 'Adaptability', desc: 'Every classroom and every workplace is different. I learned to read the room, adjust my approach, and deliver results in varied environments.' },
              { icon: '💬', title: 'Communication', desc: 'Whether addressing students or faculty, clear and empathetic communication is the most powerful tool an educator can have.' },
              { icon: '📋', title: 'Organisation', desc: 'Managing lesson plans, departmental records, and deadlines simultaneously sharpened my ability to prioritise and stay on top of complex workflows.' },
              { icon: '🤝', title: 'Collaboration', desc: 'Both internships involved close teamwork with supervisors, colleagues, and peers — reinforcing the value of trust and shared purpose.' },
            ].map(({ icon, title, desc }, i) => (
              <FadeIn key={title} delay={i * 0.1}>
                <div style={{ background: '#0d1e38', border: '1px solid rgba(201,151,58,0.12)', borderRadius: 12, padding: 28, height: '100%' }}>
                  <div style={{ fontSize: 36, marginBottom: 14 }}>{icon}</div>
                  <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontWeight: 600, color: '#f5ede0', marginBottom: 10 }}>{title}</div>
                  <p style={{ fontSize: 13.5, color: '#8899bb', lineHeight: 1.75 }}>{desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '72px 0', textAlign: 'center', background: '#0a1628', borderTop: '1px solid rgba(201,151,58,0.1)' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.8rem, 3vw, 2.8rem)', fontWeight: 600, color: '#f5ede0', marginBottom: 16 }}>
            Explore the <em style={{ color: '#c9973a' }}>skills</em> behind the work
          </h2>
          <p style={{ fontSize: 15, color: '#8899bb', maxWidth: 400, margin: '0 auto 32px' }}>See the full range of competencies that power everything above.</p>
          <Link to="/skills" className="btn-primary">View Skills</Link>
        </div>
      </section>
    </div>
  );
}
