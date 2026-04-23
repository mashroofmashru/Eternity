import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {
  const [isDark, setIsDark] = useState(document.documentElement.getAttribute('data-theme') === 'dark');

  const toggleTheme = () => {
    const newTheme = isDark ? 'light' : 'dark';
    setIsDark(!isDark);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="home-logo">
          Eternity
        </div>
        <div className="home-nav">
          <a href="https://mashroof.me" target="_blank" rel="noreferrer" className="home-link">
            Developer
          </a>
          <button onClick={toggleTheme} className="home-theme-toggle">
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="home-main">
        <div className="home-bg-blur" />

        <div className="animate-fadeUp home-title" style={{ animationDelay: '0s' }}>
          Craft Your Perfect <span>Invitation</span>
        </div>
        
        <p className="animate-fadeUp home-subtitle" style={{ animationDelay: '0.1s' }}>
          Design elegant, digital wedding invitations in minutes. Select premium typography, sophisticated color palettes, and share them instantly with your loved ones.
        </p>
        
        <div className="animate-fadeUp home-cta-container" style={{ animationDelay: '0.2s' }}>
          <Link to="/create" className="home-btn">
            Start Creating
          </Link>
        </div>
        
        <div className="animate-fadeUp home-features" style={{ animationDelay: '0.4s' }}>
          {[
            { title: 'Live Preview', desc: 'See your changes instantly as you type' },
            { title: 'Premium Themes', desc: 'Curated colors, patterns and typography' },
            { title: 'Zero Setup', desc: 'No accounts required, entirely local' }
          ].map((feature, idx) => (
            <div key={idx} className="home-feature-card">
              <div className="home-feature-icon">✦</div>
              <h3 className="home-feature-title">{feature.title}</h3>
              <p className="home-feature-desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
      
      <footer className="home-footer">
        Designed with care for your special day. © {new Date().getFullYear()} Eternity.
      </footer>
    </div>
  );
}
