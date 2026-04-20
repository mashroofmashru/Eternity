import React from 'react';
import { FONTS, PALETTES } from '../constants/theme';
import InvitationView from '../components/InvitationView';

export default function ViewerPage({ searchParams }) {
  const form = {
    groom: searchParams.get('groom') || 'Mohammed',
    bride: searchParams.get('bride') || 'Fatima',
    date: searchParams.get('date') || '2025-12-20',
    time: searchParams.get('time') || '18:00',
    venue: searchParams.get('venue') || 'The Grand Palace Hall',
    address: searchParams.get('address') || '123 Rose Garden Blvd, Kannur, Kerala',
    religiousDate: searchParams.get('religiousDate') || '18 Jumada al-Awwal 1447',
    quote: searchParams.get('quote') !== null ? searchParams.get('quote') : 'In the name of Allah, the Most Gracious, the Most Merciful',
    guestName: searchParams.get('name') || ''
  };
  
  const fontId = searchParams.get('fontId') || 'cormorant';
  const paletteId = searchParams.get('paletteId') || 'ivory';
  const bgId = searchParams.get('bgId') || 'petals';
  
  const font = FONTS.find(f => f.id === fontId);
  const palette = PALETTES.find(p => p.id === paletteId);

  return (
    <InvitationView 
      form={form} 
      font={font} 
      palette={palette} 
      bgId={bgId} 
    />
  );
}
