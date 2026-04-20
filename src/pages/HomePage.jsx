import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [isDark, setIsDark] = useState(document.documentElement.getAttribute('data-theme') === 'dark');

  const toggleTheme = () => {
    const newTheme = isDark ? 'light' : 'dark';
    setIsDark(!isDark);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 48px', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ fontFamily: '"Cinzel Decorative", serif', fontSize: '24px', fontWeight: '700', color: 'var(--color-accent)' }}>
          Eternity
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <a href="https://mashroof.me" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'var(--color-text)', opacity: 0.8, fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', transition: 'opacity 0.2s' }} onMouseEnter={e => e.target.style.opacity=1} onMouseLeave={e => e.target.style.opacity=0.8}>
            Developer
          </a>
          <button onClick={toggleTheme} style={{ padding: '8px', borderRadius: '50%', backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}>
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        
        {/* Background Decorative Blur */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)', opacity: 0.1, zIndex: -1, filter: 'blur(60px)' }} />

        <div className="animate-fadeUp" style={{ animationDelay: '0s', fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(48px, 8vw, 80px)', color: 'var(--color-text)', lineHeight: 1.1, marginBottom: '24px', maxWidth: '900px' }}>
          Craft Your Perfect <span style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>Invitation</span>
        </div>
        
        <p className="animate-fadeUp" style={{ animationDelay: '0.1s', fontSize: '18px', lineHeight: 1.6, opacity: 0.7, maxWidth: '600px', marginBottom: '48px' }}>
          Design elegant, digital wedding invitations in minutes. Select premium typography, sophisticated color palettes, and share them instantly with your loved ones.
        </p>
        
        <div className="animate-fadeUp" style={{ animationDelay: '0.2s', display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/create" style={{
            display: 'inline-block',
            backgroundColor: 'var(--color-accent)',
            color: '#fff',
            textDecoration: 'none',
            padding: '18px 40px',
            borderRadius: '40px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontSize: '14px',
            boxShadow: '0 8px 24px rgba(184, 137, 90, 0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(184, 137, 90, 0.4)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(184, 137, 90, 0.3)'; }}
          >
            Start Creating
          </Link>
        </div>
        
        {/* Features Snippet */}
        <div className="animate-fadeUp" style={{ animationDelay: '0.4s', display: 'flex', gap: '48px', marginTop: '80px', padding: '40px', backgroundColor: 'var(--color-surface)', borderRadius: '24px', border: '1px solid var(--color-border)', boxShadow: '0 16px 40px rgba(0,0,0,0.03)', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { title: 'Live Preview', desc: 'See your changes instantly as you type' },
            { title: 'Premium Themes', desc: 'Curated colors, patterns and typography' },
            { title: 'Zero Setup', desc: 'No accounts required, entirely local' }
          ].map((feature, idx) => (
            <div key={idx} style={{ textAlign: 'center', width: '160px' }}>
              <div style={{ color: 'var(--color-accent)', fontSize: '24px', marginBottom: '12px' }}>✦</div>
              <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>{feature.title}</h3>
              <p style={{ fontSize: '12px', opacity: 0.6, lineHeight: 1.5 }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
      
      {/* Footer */}
      <footer style={{ padding: '32px', textAlign: 'center', borderTop: '1px solid var(--color-border)', fontSize: '12px', opacity: 0.6, letterSpacing: '0.05em', backgroundColor: 'var(--color-surface)' }}>
        Designed with care for your special day. © {new Date().getFullYear()} Eternity.
      </footer>
    </div>
  );
}
