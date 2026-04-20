import React from 'react';
import { getBgStyle } from '../constants/theme';
import Ornament from './Ornament';

export default function InvitationView({ form, font, palette, bgId, viewRef }) {
  // Format dates
  const dateObj = new Date(`${form.date}T${form.time || '00:00'}:00`);
  const formattedDate = !isNaN(dateObj) ? dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : '';
  const formattedTime = !isNaN(dateObj) ? dateObj.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : '';

  const bgStyle = getBgStyle(bgId, palette);

  return (
    <div id="invitation-capture" ref={viewRef} style={{ 
      flex: 1, 
      minHeight: '100vh',
      backgroundColor: palette.bg, 
      color: palette.text,
      position: 'relative',
      overflowY: 'auto',
      overflowX: 'hidden'
    }}>
      <div style={{ 
        position: 'absolute', inset: 0, 
        ...bgStyle,
        opacity: 0.4,
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(180deg, ${palette.bg}CC 0%, ${palette.bg}EE 100%)`,
        zIndex: 1
      }} />

      <div style={{ 
        position: 'relative', zIndex: 2, 
        maxWidth: '700px', margin: '0 auto', 
        padding: '120px 24px 60px 24px', 
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center'
      }}>
        
        {form.guestName && (
          <div className="animate-fadeUp" style={{ animationDelay: '0s', fontSize: '28px', fontFamily: font.display, marginBottom: '24px', fontStyle: 'italic', color: palette.accent }}>
            Dear {form.guestName},
          </div>
        )}

        {form.quote && (
          <div className="animate-fadeUp" style={{ animationDelay: '0s', fontStyle: 'italic', fontSize: '15px', opacity: 0.7, marginBottom: '24px', fontFamily: font.display }}>
            "{form.quote}"
          </div>
        )}

        {form.groom && form.bride && (
          <div className="animate-fadeUp" style={{ animationDelay: '0.1s', fontSize: '72px', fontFamily: font.display, color: palette.accent, textShadow: `0 0 20px ${palette.accent}40`, marginBottom: '12px' }}>
            {form.groom.charAt(0)}&nbsp;{form.bride.charAt(0)}
          </div>
        )}

        <Ornament palette={palette} delay="0.2s" />

        <div className="animate-fadeUp" style={{ animationDelay: '0.3s', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '32px' }}>
          Together with their families
        </div>

        <div className="animate-fadeUp" style={{ animationDelay: '0.4s', fontSize: 'clamp(36px, 6vw, 58px)', fontFamily: font.display, lineHeight: 1.2 }}>
          {form.groom}
        </div>
        
        <div className="animate-fadeUp" style={{ animationDelay: '0.45s', fontSize: '32px', color: palette.accent, margin: '8px 0' }}>
          &
        </div>

        <div className="animate-fadeUp" style={{ animationDelay: '0.5s', fontSize: 'clamp(36px, 6vw, 58px)', fontFamily: font.display, lineHeight: 1.2 }}>
          {form.bride}
        </div>

        <Ornament palette={palette} delay="0.5s" />

        <div className="animate-fadeUp" style={{ animationDelay: '0.6s', fontStyle: 'italic', fontSize: '18px', fontFamily: font.display, marginBottom: '40px', maxWidth: '400px', lineHeight: 1.5 }}>
          Request the honour of your presence<br />at the celebration of their marriage
        </div>

        <div className="animate-fadeUp" style={{ 
          animationDelay: '0.7s',
          backgroundColor: palette.soft,
          border: `1px solid ${palette.accent}40`,
          padding: '32px',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '500px',
          boxShadow: `0 16px 40px ${palette.accent}15`,
          marginBottom: '48px',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ fontSize: '26px', fontFamily: font.display, marginBottom: '8px' }}>
            {formattedDate}
          </div>
          <div style={{ fontSize: '16px', marginBottom: form.religiousDate ? '8px' : '24px' }}>
            {formattedTime}
          </div>
          {form.religiousDate && (
            <div style={{ fontStyle: 'italic', fontSize: '14px', opacity: 0.8, marginBottom: '24px' }}>
              {form.religiousDate}
            </div>
          )}
          
          <div style={{ height: '1px', width: '100%', backgroundColor: palette.accent, opacity: 0.3, margin: '0 auto 24px' }} />
          
          <div style={{ fontSize: '22px', fontFamily: font.display, marginBottom: '8px' }}>
            {form.venue}
          </div>
          <div style={{ fontSize: '14px', opacity: 0.8, lineHeight: 1.5 }}>
            {form.address}
          </div>
        </div>

        <Ornament palette={palette} delay="1.0s" />
        
        <div className="animate-fadeUp" style={{ animationDelay: '1.0s', fontStyle: 'italic', fontSize: '20px', fontFamily: font.display, marginTop: '24px', opacity: 0.8 }}>
          With love & joy
        </div>
        
      </div>
    </div>
  );
}
