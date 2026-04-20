export const FONTS = [
  { id: 'cormorant', label: 'Cormorant', display: '"Cormorant Garamond", serif', sample: 'E' },
  { id: 'cinzel', label: 'Cinzel', display: '"Cinzel Decorative", serif', sample: 'R' },
  { id: 'vibes', label: 'Vibes', display: '"Great Vibes", cursive', sample: 'R' },
  { id: 'bodoni', label: 'Bodoni', display: '"Bodoni Moda", serif', sample: 'C' },
  { id: 'playfair', label: 'Playfair', display: '"Playfair Display", serif', sample: 'E' }
];

export const PALETTES = [
  { id: 'ivory', label: 'Ivory', bg: '#faf6f0', accent: '#b8895a', text: '#2c1a0e', soft: '#e8d9c5' },
  { id: 'blush', label: 'Blush', bg: '#fdf0f3', accent: '#c4687a', text: '#2d0f18', soft: '#f2c8d0' },
  { id: 'sage', label: 'Sage', bg: '#f0f4f0', accent: '#5a7a5c', text: '#0f2011', soft: '#c8d8c9' },
  { id: 'midnight', label: 'Midnight', bg: '#0d1117', accent: '#c9a96e', text: '#f0e8d8', soft: '#2a2218' },
  { id: 'mauve', label: 'Mauve', bg: '#f5f0f8', accent: '#7c5c9e', text: '#1a0d2e', soft: '#ddd0ec' },
  { id: 'slate', label: 'Slate', bg: '#f0f2f5', accent: '#3d5a80', text: '#0d1b2a', soft: '#c5d0df' }
];

export const BACKGROUNDS = [
  { id: 'petals', label: 'Petals', size: '80px', desc: 'Five-petal flower outline with a filled centre dot' },
  { id: 'lattice', label: 'Lattice', size: '60px', desc: 'Two intersecting sine-wave curves with dot nodes' },
  { id: 'damask', label: 'Damask', size: '100px', desc: 'Four-lobed ornamental motif with circles at tips' },
  { id: 'stars', label: 'Stars', size: '70px', desc: 'One central star polygon plus scattered small dots' },
  { id: 'vines', label: 'Vines', size: '90px', desc: 'Flowing S-curve vine with two leaf ellipses' },
  { id: 'minimal', label: 'Minimal', size: '40px', desc: 'Single tiny dot per tile' }
];

export function getBgStyle(bgId, palette) {
  const color = encodeURIComponent(palette.accent);
  const opacityColor = encodeURIComponent(palette.accent + '40'); // ~25% opacity
  let svg = '';
  
  if (bgId === 'petals') {
    svg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><path d="M40 20 C45 10, 55 10, 60 20 C65 30, 50 40, 40 40 C30 40, 15 30, 20 20 C25 10, 35 10, 40 20 Z" stroke="${color}" fill="none"/><circle cx="40" cy="40" r="3" fill="${color}"/></svg>`;
  } else if (bgId === 'lattice') {
    svg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><path d="M0 30 Q15 0 30 30 T60 30" stroke="${opacityColor}" fill="none"/><path d="M0 30 Q15 60 30 30 T60 30" stroke="${opacityColor}" fill="none"/><circle cx="30" cy="30" r="2" fill="${color}"/></svg>`;
  } else if (bgId === 'damask') {
    svg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><path d="M50 10 C60 30, 70 30, 90 50 C70 70, 60 70, 50 90 C40 70, 30 70, 10 50 C30 30, 40 30, 50 10 Z" stroke="${opacityColor}" fill="none"/><circle cx="50" cy="10" r="2" fill="${color}"/><circle cx="90" cy="50" r="2" fill="${color}"/><circle cx="50" cy="90" r="2" fill="${color}"/><circle cx="10" cy="50" r="2" fill="${color}"/></svg>`;
  } else if (bgId === 'stars') {
    svg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 70 70"><polygon points="35,15 40,30 55,35 40,40 35,55 30,40 15,35 30,30" fill="none" stroke="${opacityColor}"/><circle cx="15" cy="15" r="1.5" fill="${color}"/><circle cx="55" cy="55" r="1.5" fill="${color}"/></svg>`;
  } else if (bgId === 'vines') {
    svg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" viewBox="0 0 90 90"><path d="M10 90 Q45 45 90 0" stroke="${opacityColor}" fill="none"/><ellipse cx="30" cy="50" rx="6" ry="3" transform="rotate(-45 30 50)" fill="none" stroke="${color}"/><ellipse cx="60" cy="40" rx="6" ry="3" transform="rotate(-45 60 40)" fill="none" stroke="${color}"/></svg>`;
  } else if (bgId === 'minimal') {
    svg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><circle cx="20" cy="20" r="1" fill="${color}"/></svg>`;
  }
  
  const size = BACKGROUNDS.find(b => b.id === bgId)?.size || '80px';
  return { backgroundImage: `url('${svg}')`, backgroundSize: size };
}
