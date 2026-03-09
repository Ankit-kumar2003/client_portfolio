import React, { useState, useEffect, useRef } from 'react';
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
  return <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(32px)', transition: `all 0.75s ease ${delay}s` }}>{children}</div>;
}

const allItems = [
  { id: 1, category: 'Lesson Plans', icon: '📝', title: 'Grade 6 English Lesson: Descriptive Writing', desc: 'A structured 50-minute lesson plan focused on developing descriptive writing skills through guided activities, visual prompts, and peer review.', tags: ['Teaching', 'Grade 6', 'Writing'], color: '#c9973a', status: 'Sample' },
  { id: 2, category: 'Lesson Plans', icon: '📝', title: 'Grade 8 Comprehension & Vocabulary Unit', desc: 'A three-lesson unit designed to improve reading comprehension and vocabulary acquisition through contextual learning techniques.', tags: ['Teaching', 'Grade 8', 'Reading'], color: '#c9973a', status: 'Sample' },
  { id: 3, category: 'Teaching Materials', icon: '📚', title: 'Vocabulary Flashcard Sets', desc: 'Custom-designed flashcard sets for beginner to intermediate learners, covering thematic vocabulary relevant to everyday Sri Lankan contexts.', tags: ['Resource', 'Vocabulary', 'Visual'], color: '#2a9d8f', status: 'Printable' },
  { id: 4, category: 'Teaching Materials', icon: '📚', title: 'Classroom Speaking Activity Booklet', desc: 'A compiled booklet of speaking and discussion activities designed to build oral communication confidence in secondary school students.', tags: ['Speaking', 'Activity', 'Secondary'], color: '#2a9d8f', status: 'Activity Book' },
  { id: 5, category: 'Academic Projects', icon: '🎓', title: 'HND Research Paper: Language Acquisition in Sri Lankan Schools', desc: 'An academic research paper exploring challenges and strategies in English language acquisition within the Sri Lankan secondary school system.', tags: ['Research', 'HND', 'Linguistics'], color: '#e8b96a', status: 'Academic' },
  { id: 6, category: 'Academic Projects', icon: '🎓', title: 'University Documentation Portfolio', desc: 'A compilation of administrative documents, reports, and research outputs produced during the Rajarata University Faculty of Technology internship.', tags: ['Documentation', 'University', 'Admin'], color: '#e8b96a', status: 'Professional' },
  { id: 7, category: 'Workshop Ideas', icon: '💡', title: 'English Communication Skills Workshop Plan', desc: 'A full-day workshop plan designed for young adults, covering public speaking, professional writing, and conversational English in a practical format.', tags: ['Workshop', 'Communication', 'Adults'], color: '#8b5cf6', status: 'Workshop' },
  { id: 8, category: 'Workshop Ideas', icon: '💡', title: '"Speak Up!" Debate and Discussion Series', desc: 'A 6-session debate programme for secondary school students, designed to build confidence, critical thinking, and structured argumentation in English.', tags: ['Debate', 'Critical Thinking', 'Series'], color: '#8b5cf6', status: 'Programme' },
];

const categories = ['All', 'Lesson Plans', 'Teaching Materials', 'Academic Projects', 'Workshop Ideas'];

export default function Portfolio() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? allItems : allItems.filter(i => i.category === active);

  return (
    <div className="page-wrapper">

      {/* Hero */}
      <section style={{ padding: '80px 0 60px', background: 'linear-gradient(180deg, #0d1e38, #0a1628)', borderBottom: '1px solid rgba(201,151,58,0.15)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: 0, top: 0, width: 500, height: 400, background: 'radial-gradient(ellipse at right top, rgba(139,92,246,0.06), transparent 70%)' }} />
        <div className="container">
          <div className="section-label">Portfolio</div>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
            Work that speaks<br /><em>for itself</em>
          </h1>
          <p style={{ fontSize: 16, color: '#8899bb', maxWidth: 520, lineHeight: 1.85 }}>
            Lesson plans, teaching materials, academic projects and workshop ideas — a growing collection of educational work.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section style={{ padding: '28px 0', background: '#0d1e38', borderBottom: '1px solid rgba(201,151,58,0.1)', position: 'sticky', top: 72, zIndex: 100 }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)} style={{
                padding: '8px 20px', borderRadius: 30,
                background: active === cat ? '#c9973a' : 'rgba(201,151,58,0.08)',
                color: active === cat ? '#0a1628' : '#8899bb',
                border: `1px solid ${active === cat ? '#c9973a' : 'rgba(201,151,58,0.2)'}`,
                fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 500,
                transition: 'all 0.25s ease', cursor: 'pointer',
              }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section" style={{ background: '#0a1628' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 28 }}>
            {filtered.map((item, i) => (
              <FadeIn key={item.id} delay={i * 0.07}>
                <div style={{
                  background: '#0d1e38', border: '1px solid rgba(201,151,58,0.12)', borderRadius: 16,
                  overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column',
                  transition: 'all 0.35s ease', cursor: 'pointer',
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 24px 48px rgba(0,0,0,0.35)'; e.currentTarget.style.borderColor = `${item.color}40`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(201,151,58,0.12)'; }}
                >
                  {/* Card header */}
                  <div style={{ background: `linear-gradient(135deg, ${item.color}15, ${item.color}05)`, padding: '32px 28px 28px', borderBottom: `1px solid ${item.color}20` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                      <span style={{ fontSize: 40 }}>{item.icon}</span>
                      <span style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}30`, borderRadius: 20, padding: '3px 12px', fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 1 }}>{item.status}</span>
                    </div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 2, color: item.color, textTransform: 'uppercase', marginBottom: 8 }}>{item.category}</div>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 20, fontWeight: 600, color: '#f5ede0', lineHeight: 1.3 }}>{item.title}</h3>
                  </div>

                  {/* Card body */}
                  <div style={{ padding: '24px 28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <p style={{ fontSize: 13.5, color: '#8899bb', lineHeight: 1.75, flex: 1, marginBottom: 20 }}>{item.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      {item.tags.map(tag => (
                        <span key={tag} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#8899bb', borderRadius: 6, padding: '4px 12px', fontSize: 11 }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Coming soon notice */}
          <FadeIn delay={0.3}>
            <div style={{ marginTop: 60, background: 'linear-gradient(135deg, #122040, #0d1e38)', border: '1px dashed rgba(201,151,58,0.3)', borderRadius: 16, padding: '40px', textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>🚀</div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600, color: '#f5ede0', marginBottom: 10 }}>
                More Work Coming Soon
              </h3>
              <p style={{ fontSize: 14, color: '#8899bb', maxWidth: 480, margin: '0 auto 24px', lineHeight: 1.8 }}>
                I'm continuously adding new materials, lesson plans, and project documentation to this portfolio.
                Check back soon — or reach out directly to request specific resources.
              </p>
              <Link to="/contact" className="btn-outline">Request Resources</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
