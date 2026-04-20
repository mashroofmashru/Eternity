import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import { FONTS, PALETTES } from '../constants/theme';
import BuilderPanel from '../components/BuilderPanel';
import InvitationView from '../components/InvitationView';

export default function CreatePage() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 900);
  const [activeTab, setActiveTab] = useState('builder');
  const viewRef = useRef(null);
  
  // Read initial state from URL
  const searchParams = new URLSearchParams(window.location.search);
  
  const [form, setForm] = useState({
    groom: searchParams.get('groom') || 'Mohammed',
    bride: searchParams.get('bride') || 'Fatima',
    date: searchParams.get('date') || '2025-12-20',
    time: searchParams.get('time') || '18:00',
    venue: searchParams.get('venue') || 'The Grand Palace Hall',
    address: searchParams.get('address') || '123 Rose Garden Blvd, Kannur, Kerala',
    religiousDate: searchParams.get('religiousDate') || '18 Jumada al-Awwal 1447',
    quote: searchParams.get('quote') !== null ? searchParams.get('quote') : 'In the name of Allah, the Most Gracious, the Most Merciful',
    guestName: searchParams.get('name') || ''
  });
  
  const [fontId, setFontId] = useState(searchParams.get('fontId') || 'cormorant');
  const [paletteId, setPaletteId] = useState(searchParams.get('paletteId') || 'ivory');
  const [bgId, setBgId] = useState(searchParams.get('bgId') || 'petals');

  // Sync state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(form).forEach(([key, value]) => {
      if (value) params.set(key === 'guestName' ? 'name' : key, value);
    });
    params.set('fontId', fontId);
    params.set('paletteId', paletteId);
    params.set('bgId', bgId);
    
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', newUrl);
  }, [form, fontId, paletteId, bgId]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const font = FONTS.find(f => f.id === fontId);
  const palette = PALETTES.find(p => p.id === paletteId);

  const handleDownload = async () => {
    if (!viewRef.current) return;
    try {
      const canvas = await html2canvas(viewRef.current, { 
        scale: 2, 
        useCORS: true,
        width: 750,
        height: 1050,
        windowWidth: 750,
        windowHeight: 1050,
        onclone: (document) => {
          const target = document.getElementById('invitation-capture');
          if (target) {
            target.style.width = '750px';
            target.style.height = '1050px';
            target.style.minHeight = '1050px';
            target.style.overflow = 'hidden';
            target.style.position = 'relative';
          }
          const animatedElements = document.querySelectorAll('.animate-fadeUp, .animate-fadeIn');
          animatedElements.forEach(el => {
            el.style.opacity = '1';
            el.style.animation = 'none';
            el.style.transform = 'none';
            el.classList.remove('animate-fadeUp', 'animate-fadeIn');
          });
        }
      });
      const link = document.createElement('a');
      link.download = `Invitation_${form.groom}_${form.bride}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error("Failed to generate image", err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', height: '100vh', overflow: 'hidden' }}>
      {isMobile && (
        <div style={{ 
          display: 'flex', 
          position: 'sticky', top: 0, zIndex: 50, 
          backgroundColor: 'var(--color-surface)', boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        }}>
          <button 
            onClick={() => setActiveTab('builder')}
            style={{ 
              flex: 1, padding: '16px', fontSize: '14px', fontWeight: '600',
              borderBottom: activeTab === 'builder' ? `3px solid ${palette.accent}` : '3px solid transparent',
              color: activeTab === 'builder' ? palette.accent : 'inherit', opacity: activeTab === 'builder' ? 1 : 0.6
            }}
          >
            Builder
          </button>
          <button 
            onClick={() => setActiveTab('preview')}
            style={{ 
              flex: 1, padding: '16px', fontSize: '14px', fontWeight: '600',
              borderBottom: activeTab === 'preview' ? `3px solid ${palette.accent}` : '3px solid transparent',
              color: activeTab === 'preview' ? palette.accent : 'inherit', opacity: activeTab === 'preview' ? 1 : 0.6
            }}
          >
            Preview
          </button>
        </div>
      )}

      {(!isMobile || activeTab === 'builder') && (
        <div style={{ flexShrink: 0, maxWidth: isMobile ? '100%' : '400px', width: '100%' }}>
          <BuilderPanel 
            form={form} setForm={setForm}
            fontId={fontId} setFontId={setFontId}
            paletteId={paletteId} setPaletteId={setPaletteId}
            bgId={bgId} setBgId={setBgId}
            handleDownload={handleDownload}
          />
        </div>
      )}

      {(!isMobile || activeTab === 'preview') && (
        <InvitationView 
          form={form} 
          font={font} 
          palette={palette} 
          bgId={bgId}
          viewRef={viewRef} 
        />
      )}
    </div>
  );
}
