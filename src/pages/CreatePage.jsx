import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import { FONTS, PALETTES } from '../constants/theme';
import BuilderPanel from '../components/BuilderPanel';
import InvitationView from '../components/InvitationView';
import './CreatePage.css';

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
        x: 0,
        y: 0,
        scrollX: 0,
        scrollY: 0,
        onclone: (document) => {
          const target = document.getElementById('invitation-capture');
          if (target) {
            target.style.width = '750px';
            target.style.height = '1050px';
            target.style.minHeight = '1050px';
            target.style.overflow = 'hidden';
            target.style.position = 'fixed';
            target.style.left = '0px';
            target.style.top = '0px';
            target.style.margin = '0px';
            target.style.transform = 'none';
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
    <div className={`create-page-container ${isMobile ? 'mobile' : 'desktop'}`}>
      {isMobile && (
        <div className="create-mobile-tabs">
          <button 
            className={`create-tab-btn ${activeTab === 'builder' ? 'active' : ''}`}
            onClick={() => setActiveTab('builder')}
            style={{ 
              borderBottomColor: activeTab === 'builder' ? palette.accent : 'transparent',
              color: activeTab === 'builder' ? palette.accent : 'inherit'
            }}
          >
            Builder
          </button>
          <button 
            className={`create-tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
            onClick={() => setActiveTab('preview')}
            style={{ 
              borderBottomColor: activeTab === 'preview' ? palette.accent : 'transparent',
              color: activeTab === 'preview' ? palette.accent : 'inherit'
            }}
          >
            Preview
          </button>
        </div>
      )}

      {(!isMobile || activeTab === 'builder') && (
        <div className={`create-sidebar-container ${!isMobile ? 'desktop' : ''}`}>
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
