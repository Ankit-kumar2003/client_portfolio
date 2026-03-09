import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#060e1a', borderTop: '1px solid rgba(201,151,58,0.15)', padding: '48px 0 28px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600, color: '#f5ede0', marginBottom: 8 }}>
              Ishara Rashmi
            </div>
            <p style={{ fontSize: 13, color: '#8899bb', lineHeight: 1.8 }}>
              English Educator & Lifelong Learner.<br />
              Based in Medawachchiya, Sri Lanka.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: '#c9973a', textTransform: 'uppercase', marginBottom: 16 }}>
              Quick Links
            </div>
            {[['/', 'Home'], ['/about', 'About Me'], ['/education', 'Education'], ['/experience', 'Experience'], ['/contact', 'Contact']].map(([path, label]) => (
              <Link key={path} to={path} style={{ display: 'block', fontSize: 13, color: '#8899bb', marginBottom: 8, transition: 'color 0.25s' }}
                onMouseEnter={e => e.target.style.color = '#c9973a'}
                onMouseLeave={e => e.target.style.color = '#8899bb'}>
                {label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 10, letterSpacing: 3, color: '#c9973a', textTransform: 'uppercase', marginBottom: 16 }}>
              Get In Touch
            </div>
            <p style={{ fontSize: 13, color: '#8899bb', marginBottom: 8 }}>📧 ishararashmi2000@gmail.com</p>
            <p style={{ fontSize: 13, color: '#8899bb', marginBottom: 8 }}>📞 077 323 4899</p>
            <p style={{ fontSize: 13, color: '#8899bb' }}>📍 Medawachchiya, Sri Lanka</p>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#8899bb' }}>
            © {new Date().getFullYear()} Ishara Rashmi. All rights reserved.
          </span>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11, color: '#8899bb' }}>
            Built with React · Django Backend Coming Soon
          </span>
        </div>
      </div>
    </footer>
  );
}
