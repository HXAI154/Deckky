import React from 'react';

const LOGOS = [
  {
    name: 'Accor',
    element: (
      <div className="flex items-center gap-2">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 22h4l6-12 6 12h4L12 2zm0 5.5l-3.5 7h7L12 7.5z" />
        </svg>
        <div className="flex flex-col leading-[1.1] text-[9px] font-bold tracking-[0.2em]">
          <span>ACCOR</span>
          <span>LIVE</span>
          <span>LIMITLESS</span>
        </div>
      </div>
    )
  },
  {
    name: 'pwc',
    element: (
      <div className="flex items-end">
        <span className="font-serif font-bold text-4xl lowercase tracking-tighter leading-none">pwc</span>
        <div className="flex items-end gap-[1px] ml-1 h-8">
          <div className="w-2 h-4 bg-black"></div>
          <div className="w-2 h-6 bg-black"></div>
          <div className="w-2 h-8 bg-black"></div>
          <div className="w-2 h-5 bg-black"></div>
        </div>
      </div>
    )
  },
  {
    name: 'dyson',
    element: <span className="font-sans font-medium text-4xl lowercase tracking-tight">dyson</span>
  },
  {
    name: 'ALPINE',
    element: <span className="font-sans font-bold text-3xl uppercase tracking-[0.3em]">ALPINE</span>
  },
  {
    name: 'sanofi',
    element: (
      <div className="flex items-center gap-1">
        <div className="flex gap-1 mb-4">
          <div className="w-2 h-2 rounded-full bg-black"></div>
          <div className="w-2 h-2 rounded-full bg-black"></div>
        </div>
        <span className="font-sans font-bold text-4xl lowercase tracking-tight">sanofi</span>
      </div>
    )
  },
  {
    name: 'Red Bull',
    element: <span className="font-sans font-black text-4xl tracking-tighter">Red Bull</span>
  },
  {
    name: 'CHANEL',
    element: <span className="font-sans font-bold text-3xl uppercase tracking-widest">CHANEL</span>
  }
];

export default function LogoMarquee() {
  const duplicatedLogos = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <section className="w-full h-[80px] md:h-[100px] bg-[#e3fc9b] overflow-hidden relative z-20 flex items-center border-y border-[#d4f08c]">
      <div className="marquee-container w-full group">
        <div className="marquee-track flex items-center gap-[60px] md:gap-[120px] w-max animate-marquee-left group-hover:[animation-play-state:paused]">
          {duplicatedLogos.map((logo, i) => (
            <div 
              key={i} 
              className="text-[#000000] hover:opacity-70 transition-opacity duration-200 cursor-default whitespace-nowrap flex items-center justify-center"
            >
              {logo.element}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
