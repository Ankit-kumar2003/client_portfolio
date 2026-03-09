import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { path: '/',               label: 'Home' },
  { path: '/about',          label: 'About' },
  { path: '/education',      label: 'Education' },
  { path: '/experience',     label: 'Experience' },
  { path: '/skills',         label: 'Skills' },
  { path: '/portfolio',      label: 'Portfolio' },
  { path: '/certifications', label: 'Certifications' },
  { path: '/contact',        label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(10,22,40,0.97)' : 'rgba(10,22,40,0.6)',
      backdropFilter: 'blur(16px)',
      borderBottom: scrolled ? '1px solid rgba(201,151,58,0.2)' : '1px solid transparent',
      transition: 'all 0.4s ease',
      height: 72,
      display: 'flex', alignItems: 'center',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 32px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: '#f5ede0', letterSpacing: 1 }}>
            Ishara Rashmi
          </span>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 9, letterSpacing: 3, color: '#c9973a', textTransform: 'uppercase', marginTop: 2 }}>
            Educator · Sri Lanka
          </span>
        </NavLink>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="nav-desktop">
          {NAV_LINKS.map(({ path, label }) => (
            <li key={path}>
              <NavLink to={path} end={path === '/'} style={({ isActive }) => ({
                fontFamily: 'DM Sans, sans-serif',
                fontSize: 13,
                fontWeight: 500,
                padding: '6px 12px',
                borderRadius: 4,
                color: isActive ? '#c9973a' : '#ccd6e8',
                background: isActive ? 'rgba(201,151,58,0.1)' : 'transparent',
                transition: 'all 0.25s ease',
                display: 'block',
              })}
              onMouseEnter={e => { if (!e.currentTarget.classList.contains('active')) { e.currentTarget.style.color = '#e8b96a'; e.currentTarget.style.background = 'rgba(201,151,58,0.07)'; }}}
              onMouseLeave={e => { const isActive = e.currentTarget.getAttribute('aria-current'); if (!isActive) { e.currentTarget.style.color = '#ccd6e8'; e.currentTarget.style.background = 'transparent'; }}}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', background: 'none', padding: 8, color: '#f5ede0', fontSize: 22 }}
          className="nav-hamburger"
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: 72, left: 0, right: 0,
          background: 'rgba(10,22,40,0.98)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(201,151,58,0.2)',
          padding: '16px 24px 24px',
        }}>
          {NAV_LINKS.map(({ path, label }) => (
            <NavLink key={path} to={path} end={path === '/'} style={({ isActive }) => ({
              display: 'block', padding: '12px 0',
              fontFamily: 'DM Sans, sans-serif', fontSize: 16, fontWeight: 500,
              color: isActive ? '#c9973a' : '#ccd6e8',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            })}>
              {label}
            </NavLink>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
