import React from 'react';

const P = {
  code: 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',
  megaphone: 'M3 11v3a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6M18 6a8 8 0 010 12',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 1114 0c0 4.8-7 11-7 11zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  briefcase: 'M3 8h18v11H3zM8 8V5h8v3M3 13h18',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
  play: 'M5 3l14 9-14 9V3z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  ext: 'M14 4h6v6M20 4l-9 9M18 14v5H5V6h5',
  gamepad: 'M6 11h4M8 9v4M15 12h.01M18 10h.01M17.3 5H6.7A4.7 4.7 0 002 9.7V15a3 3 0 005.4 1.8L9 15h6l1.6 1.8A3 3 0 0022 15V9.7A4.7 4.7 0 0017.3 5z',
  database: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 018-2.7A4.5 4.5 0 0120 9c0 6-8 11-8 11zM7 12h3l1.5-3 2 5 1.5-2H17',
  monitor: 'M3 4h18v12H3zM8 20h8M12 16v4',
  users: 'M16 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 20v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8',
  award: 'M12 15a6 6 0 100-12 6 6 0 000 12zM8.2 13.9L7 22l5-3 5 3-1.2-8.1',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  whatsapp: 'M3 21l1.6-5A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1L3 21zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a4.6 4.6 0 01-2.2-2.2l.8-1-1-2L9 8.5z',
  instagram: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 16a4 4 0 100-8 4 4 0 000 8zM17.5 6.5h.01',
  linkedin: 'M4 9h4v11H4zM6 4a2 2 0 110 4 2 2 0 010-4zM10 9h4v1.6C15 9.4 16.4 9 17.6 9 20 9 21 10.6 21 13v7h-4v-6c0-1.3-.5-2-1.7-2S13 12.700 13 14v6h-3z',
  github: 'M9 19c-4.300 1.400-4.300-2.500-6-3m12 5v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 00-1.300-3.200 4.200 4.200 0 00-.1-3.200s-1.100-.3-3.500 1.300a12.300 12.300 0 00-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 00-.1 3.200A4.600 4.600 0 004 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21',
  cap: 'M2 9l10-5 10 5-10 5L2 9zM6 11.5V16c0 1.2 2.7 3 6 3s6-1.800 6-3v-4.500M22 9v6',
  book: 'M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14',
  cloud: 'M7 18a4.500 4.500 0 01-.5-9A6 6 0 0118 10a4 4 0 010 8H7z',
  robot: 'M5 8h14v10H5zM12 4v4M9 13h.01M15 13h.01M3 12v3M21 12v3M9 16h6',
  brush: 'M20 4c-5 1-9 5-10 9l2 2c4-1 8-5 8-11zM9 14c-2 0-3 1.500-3 3s-1 3-3 3c4 0 8-1 8-5',
  rest: 'M3 7h18M3 12h18M3 17h18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18',
  chevron: 'M5 9l7 7 7-7',
};

export default function Icon({ n, size = 22, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[n]} />
    </svg>
  );
}

export function Marca({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 4L36 36H28L20 19 12 36H4L20 4z" stroke="#D8AD78" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M11 29h18" stroke="#D8AD78" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
