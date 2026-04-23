import React from 'react';
import { FONTS, PALETTES, BACKGROUNDS } from '../constants/theme';
import './BuilderPanel.css';

const InputField = ({ label, name, type = "text", required = false, maxLength, placeholder, value, onChange, palette }) => (
  <div className="builder-input-group">
    <label className="builder-input-label">
      {label} {required && <span>*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      maxLength={maxLength}
      placeholder={placeholder}
      className="builder-input"
      onFocus={(e) => e.target.style.borderColor = palette.accent}
      onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
    />
  </div>
);

export default function BuilderPanel({ form, setForm, fontId, setFontId, paletteId, setPaletteId, bgId, setBgId, handleDownload }) {
  const font = FONTS.find(f => f.id === fontId);
  const palette = PALETTES.find(p => p.id === paletteId);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCopyLink = () => {
    const params = new URLSearchParams();
    Object.entries(form).forEach(([key, value]) => {
      if (value && key !== 'guestName') params.set(key, value);
    });
    params.set('fontId', fontId);
    params.set('paletteId', paletteId);
    params.set('bgId', bgId);
    
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}/?${params.toString()}`;
    
    navigator.clipboard.writeText(fullUrl);
    alert('Shareable link copied to clipboard!');
  };

  return (
    <div className="custom-scrollbar builder-panel">
      <h1 className="builder-title" style={{ fontFamily: font.display, color: palette.accent }}>Invitation Builder</h1>
      <p className="builder-subtitle">Personalise your perfect day in real-time.</p>

      <section className="builder-section">
        <h2 className="builder-section-title">Typography</h2>
        <div className="builder-font-container">
          {FONTS.map(f => (
            <button
              key={f.id}
              className="builder-font-btn"
              onClick={() => setFontId(f.id)}
              style={{
                borderColor: fontId === f.id ? palette.accent : 'transparent',
                borderWidth: '2px',
                borderStyle: 'solid',
                backgroundColor: fontId === f.id ? palette.soft : 'var(--color-bg)',
                color: fontId === f.id ? palette.text : 'inherit'
              }}
            >
              <span className="builder-font-sample" style={{ fontFamily: f.display }}>{f.sample}</span>
              <span className="builder-font-label" style={{ opacity: fontId === f.id ? 1 : 0.7 }}>{f.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="builder-section">
        <h2 className="builder-section-title">Colour Palette</h2>
        <div className="builder-palette-container">
          {PALETTES.map(p => (
            <button
              key={p.id}
              className="builder-palette-btn"
              onClick={() => setPaletteId(p.id)}
              title={p.label}
              style={{
                backgroundColor: p.bg,
                border: `2px solid ${p.accent}`,
                boxShadow: paletteId === p.id ? `0 0 0 2px var(--color-surface), 0 0 0 4px ${p.accent}` : 'none',
              }}
            >
              <div className="builder-palette-inner" style={{ backgroundColor: p.accent }} />
            </button>
          ))}
        </div>
      </section>

      <section className="builder-section">
        <h2 className="builder-section-title">Background Pattern</h2>
        <div className="builder-bg-container">
          {BACKGROUNDS.map(b => (
            <button
              key={b.id}
              className="builder-bg-btn"
              onClick={() => setBgId(b.id)}
              style={{
                border: `1px solid ${bgId === b.id ? palette.accent : 'var(--color-border)'}`,
                backgroundColor: bgId === b.id ? palette.soft : 'var(--color-bg)',
                color: bgId === b.id ? palette.text : 'inherit',
              }}
            >
              {b.label}
            </button>
          ))}
        </div>
      </section>

      <section className="builder-section">
        <h2 className="builder-section-subtitle">Couple Details</h2>
        <InputField 
          label="Groom's Name" name="groom" required maxLength={50} placeholder="Groom's Name" 
          value={form.groom} onChange={handleInputChange} palette={palette}
        />
        <InputField 
          label="Bride's Name" name="bride" required maxLength={50} placeholder="Bride's Name" 
          value={form.bride} onChange={handleInputChange} palette={palette}
        />
      </section>

      <section className="builder-section">
        <h2 className="builder-section-subtitle">Event Details</h2>
        <div className="builder-row">
          <div className="builder-col">
            <InputField 
              label="Date" name="date" type="date" required 
              value={form.date} onChange={handleInputChange} palette={palette}
            />
          </div>
          <div className="builder-col">
            <InputField 
              label="Time" name="time" type="time" required 
              value={form.time} onChange={handleInputChange} palette={palette}
            />
          </div>
        </div>
        <InputField 
          label="Venue Name" name="venue" required 
          value={form.venue} onChange={handleInputChange} palette={palette}
        />
        <InputField 
          label="Venue Address" name="address" required 
          value={form.address} onChange={handleInputChange} palette={palette}
        />
        <InputField 
          label="Religious Date (Optional)" name="religiousDate" 
          value={form.religiousDate} onChange={handleInputChange} palette={palette}
        />
        <div className="builder-input-group">
          <label className="builder-input-label">Opening Quote / Verse (Optional)</label>
          <textarea
            name="quote"
            value={form.quote}
            onChange={handleInputChange}
            rows={3}
            className="builder-input builder-textarea"
            onFocus={(e) => e.target.style.borderColor = palette.accent}
            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
          />
        </div>
      </section>

      <section className="builder-section" style={{ marginBottom: '40px' }}>
        <h2 className="builder-section-subtitle">Share Invitation</h2>
        <button
          onClick={handleCopyLink}
          className="builder-download-btn"
          style={{
            backgroundColor: palette.soft,
            color: palette.text,
            border: `1px solid ${palette.accent}40`,
            marginBottom: '12px'
          }}
        >
          Copy Shareable Link
        </button>
        <p style={{ fontSize: '12px', opacity: 0.6, fontStyle: 'italic', textAlign: 'center' }}>
          Copy this link to share your digital invitation with guests.
        </p>
      </section>

      <section className="builder-section" style={{ marginBottom: '40px' }}>
        <h2 className="builder-section-subtitle">Download Invitation</h2>
        <button
          onClick={handleDownload}
          className="builder-download-btn"
          style={{
            backgroundColor: palette.accent,
            color: palette.bg,
          }}
        >
          Download as Image
        </button>
      </section>

    </div>
  );
}
