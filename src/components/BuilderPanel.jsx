import React from 'react';
import { FONTS, PALETTES, BACKGROUNDS } from '../constants/theme';

export default function BuilderPanel({ form, setForm, fontId, setFontId, paletteId, setPaletteId, bgId, setBgId, handleDownload }) {
  const font = FONTS.find(f => f.id === fontId);
  const palette = PALETTES.find(p => p.id === paletteId);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const InputField = ({ label, name, type = "text", required = false, maxLength, placeholder }) => (
    <div style={{ marginBottom: '16px' }}>
      <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px', color: 'var(--color-text)', opacity: 0.8 }}>
        {label} {required && <span style={{ color: '#c4687a' }}>*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleInputChange}
        required={required}
        maxLength={maxLength}
        placeholder={placeholder}
        style={{
          width: '100%', padding: '12px', borderRadius: '8px',
          border: '1px solid var(--color-border)', fontSize: '14px',
          backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', transition: 'border-color 0.2s',
        }}
        onFocus={(e) => e.target.style.borderColor = palette.accent}
        onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
      />
    </div>
  );

  return (
    <div className="custom-scrollbar" style={{ 
      width: '100%', 
      maxWidth: '400px', 
      height: '100vh', 
      overflowY: 'auto', 
      backgroundColor: 'var(--color-surface)', 
      borderRight: '1px solid var(--color-border)',
      padding: '32px 24px',
      boxShadow: '2px 0 10px rgba(0,0,0,0.05)',
      position: 'relative',
      zIndex: 10
    }}>
      <h1 style={{ fontFamily: font.display, color: palette.accent, fontSize: '28px', marginBottom: '4px' }}>Invitation Builder</h1>
      <p style={{ fontSize: '14px', opacity: 0.7, marginBottom: '32px' }}>Personalise your perfect day in real-time.</p>

      <section style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>Typography</h2>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px' }}>
          {FONTS.map(f => (
            <button
              key={f.id}
              onClick={() => setFontId(f.id)}
              style={{
                flexShrink: 0,
                width: '64px', height: '80px',
                borderRadius: '8px',
                border: `2px solid ${fontId === f.id ? palette.accent : 'transparent'}`,
                backgroundColor: fontId === f.id ? palette.soft : 'var(--color-bg)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ fontFamily: f.display, fontSize: '32px', color: fontId === f.id ? palette.text : 'inherit' }}>{f.sample}</span>
              <span style={{ fontSize: '10px', marginTop: '4px', color: fontId === f.id ? palette.text : 'inherit', opacity: fontId === f.id ? 1 : 0.7 }}>{f.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>Colour Palette</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {PALETTES.map(p => (
            <button
              key={p.id}
              onClick={() => setPaletteId(p.id)}
              title={p.label}
              style={{
                width: '36px', height: '36px',
                borderRadius: '50%',
                backgroundColor: p.bg,
                border: `2px solid ${p.accent}`,
                boxShadow: paletteId === p.id ? `0 0 0 2px var(--color-surface), 0 0 0 4px ${p.accent}` : 'none',
                position: 'relative',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ position: 'absolute', inset: '4px', borderRadius: '50%', backgroundColor: p.accent }} />
            </button>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>Background Pattern</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {BACKGROUNDS.map(b => (
            <button
              key={b.id}
              onClick={() => setBgId(b.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '12px',
                border: `1px solid ${bgId === b.id ? palette.accent : 'var(--color-border)'}`,
                backgroundColor: bgId === b.id ? palette.soft : 'var(--color-bg)',
                color: bgId === b.id ? palette.text : 'inherit',
                transition: 'all 0.2s'
              }}
            >
              {b.label}
            </button>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '14px', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px', marginBottom: '16px' }}>Couple Details</h2>
        <InputField label="Groom's Name" name="groom" required maxLength={50} placeholder="Groom's Name" />
        <InputField label="Bride's Name" name="bride" required maxLength={50} placeholder="Bride's Name" />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '14px', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px', marginBottom: '16px' }}>Event Details</h2>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}><InputField label="Date" name="date" type="date" required /></div>
          <div style={{ flex: 1 }}><InputField label="Time" name="time" type="time" required /></div>
        </div>
        <InputField label="Venue Name" name="venue" required />
        <InputField label="Venue Address" name="address" required />
        <InputField label="Religious Date (Optional)" name="religiousDate" />
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px', opacity: 0.8 }}>Opening Quote / Verse (Optional)</label>
          <textarea
            name="quote"
            value={form.quote}
            onChange={handleInputChange}
            rows={3}
            style={{
              width: '100%', padding: '12px', borderRadius: '8px',
              border: '1px solid var(--color-border)', fontSize: '14px',
              backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', transition: 'border-color 0.2s',
              resize: 'vertical'
            }}
            onFocus={(e) => e.target.style.borderColor = palette.accent}
            onBlur={(e) => e.target.style.borderColor = 'var(--color-border)'}
          />
        </div>
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '14px', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px', marginBottom: '16px' }}>Download Invitation</h2>
        <button
          onClick={handleDownload}
          style={{
            marginTop: '16px',
            width: '100%',
            backgroundColor: palette.accent,
            color: palette.bg,
            padding: '14px',
            borderRadius: '8px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontSize: '14px',
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={e => e.target.style.opacity = 0.9}
          onMouseLeave={e => e.target.style.opacity = 1}
        >
          Download as Image
        </button>
      </section>

    </div>
  );
}
