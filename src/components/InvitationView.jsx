import React from 'react';
import { getBgStyle } from '../constants/theme';
import Ornament from './Ornament';
import './InvitationView.css';

export default function InvitationView({ form, font, palette, bgId, viewRef }) {
  // Format dates
  const dateObj = new Date(`${form.date}T${form.time || '00:00'}:00`);
  const formattedDate = !isNaN(dateObj) ? dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : '';
  const formattedTime = !isNaN(dateObj) ? dateObj.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : '';

  const bgStyle = getBgStyle(bgId, palette);

  return (
    <div id="invitation-capture" className="invitation-container" ref={viewRef} style={{
      backgroundColor: palette.bg,
      color: palette.text
    }}>
      <div className="invitation-bg-pattern" style={{ ...bgStyle }} />
      <div className="invitation-bg-gradient" style={{
        background: `linear-gradient(180deg, ${palette.bg}CC 0%, ${palette.bg}EE 100%)`
      }} />

      <div className="invitation-content">



        {form.quote && (
          <div className="animate-fadeUp invitation-quote" style={{ animationDelay: '0s', fontFamily: font.display }}>
            "{form.quote}"
          </div>
        )}

        {form.groom && form.bride && (
          <div className="animate-fadeUp invitation-initials" style={{ animationDelay: '0.1s', fontFamily: font.display, color: palette.accent, textShadow: `0 0 20px ${palette.accent}40` }}>
            {form.groom.charAt(0)}&nbsp;{form.bride.charAt(0)}
          </div>
        )}

        <Ornament palette={palette} delay="0.2s" />

        <div className="animate-fadeUp invitation-subtitle" style={{ animationDelay: '0.3s' }}>
          Together with their families
        </div>

        <div className="animate-fadeUp invitation-name" style={{ animationDelay: '0.4s', fontFamily: font.display }}>
          {form.groom}
        </div>

        <div className="animate-fadeUp invitation-ampersand" style={{ animationDelay: '0.45s', color: palette.accent }}>
          &
        </div>

        <div className="animate-fadeUp invitation-name" style={{ animationDelay: '0.5s', fontFamily: font.display }}>
          {form.bride}
        </div>

        <Ornament palette={palette} delay="0.5s" />

        <div className="animate-fadeUp invitation-request" style={{ animationDelay: '0.6s', fontFamily: font.display }}>
          Request the honour of your presence<br />at the celebration of their marriage
        </div>

        <div className="animate-fadeUp invitation-details-card" style={{
          animationDelay: '0.7s',
          backgroundColor: palette.soft,
          border: `1px solid ${palette.accent}40`,
          boxShadow: `0 16px 40px ${palette.accent}15`
        }}>
          <div className="invitation-details-date" style={{ fontFamily: font.display }}>
            {formattedDate}
          </div>
          <div className="invitation-details-time" style={{ marginBottom: form.religiousDate ? '8px' : '24px' }}>
            {formattedTime}
          </div>
          {form.religiousDate && (
            <div className="invitation-details-religious">
              {form.religiousDate}
            </div>
          )}

          <div className="invitation-details-divider" style={{ backgroundColor: palette.accent }} />

          <div className="invitation-details-venue" style={{ fontFamily: font.display }}>
            {form.venue}
          </div>
          <div className="invitation-details-address">
            {form.address}
          </div>
        </div>
        <div className="animate-fadeUp invitation-closing" style={{ animationDelay: '1.0s', fontFamily: font.display }}>
          With love & joy
        </div>
        <Ornament palette={palette} delay="1.0s" />

      </div>
    </div>
  );
}
