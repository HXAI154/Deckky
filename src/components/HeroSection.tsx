import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

const COLUMN_1_IMAGES = [
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e79790e31cc53a523e58a9_mprez_MJM%20(1).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e7976dce6dca1d5974aa4d_mprez_ADIDAS-ZHOYA%20(1).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e797594bf7d103b3ec570d_mprez_Plein-sport%20(18).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e784ce2f0acbb43b9f48a9_mprez_ALPINE%20(3).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025e5d_mp_Bader_Diapositive2.webp"
];

const COLUMN_2_IMAGES = [
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e784a2719951b561879675_mprez_acme%20(1).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e784b9c67d5d59353e2243_mprez_ADIDAS_OL%20(8).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e784ceb24a8192f585769f_mprez_ALPINE%20(1).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e784fbd02ee08179094bc7_mprez_CHANEL%20(4).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e78557496cc1e5dd9448d7_mprez_Chopard%20(65).avif"
];

const COLUMN_3_IMAGES = [
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e785699547293c0721d761_mprez_GALA%20(1).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e785869819dc71e594b248_mp_GENTLEMATES%20(1).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e785a1deadefdac57142e5_mprez_Hando%20(6).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e785c218f0de62f91a0bfa_mprez_Lithosquare%20(4).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e785d031dab0af0cb1ec47_mp_TOYOTA%20(1).avif"
];

const COLUMN_4_IMAGES = [
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e788616e020f4caa6f2b49_mprez_Plein-sport%20(26).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e785a0149e88974c022802_mprez_Hando%20(1).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e785e21460b352b013b260_mprez_VOITURESURMESURE%20(6).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e7855794a9a8cd6843dfca_mprez_Chopard%20(20).avif",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68e784fbf9e7c7ab4a630645_mprez_CHANEL%20(10).avif"
];

const ImageColumn = ({ images, direction, duration, offset }: { images: string[], direction: 'up' | 'down', duration: string, offset: string }) => {
  const duplicatedImages = [...images, ...images, ...images];
  
  return (
    <div className="flex flex-col gap-4 w-[25vw] min-w-[300px] max-w-[450px]" style={{ marginTop: offset }}>
      <motion.div 
        className="flex flex-col gap-4"
        animate={{ 
          y: direction === 'up' ? ['0%', '-33.33%'] : ['-33.33%', '0%'] 
        }}
        transition={{ 
          duration: parseInt(duration), 
          ease: "linear", 
          repeat: Infinity 
        }}
      >
        {duplicatedImages.map((src, idx) => (
          <div key={idx} className="w-full aspect-video rounded-xl overflow-hidden shadow-2xl">
            <img src={src} alt="Presentation slide" className="w-full h-full object-cover" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function HeroSection() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', hasChevron: true },
    { name: 'Customer cases', hasChevron: false },
    { name: 'Agency', hasChevron: false },
    { name: 'Resources', hasChevron: true }
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#050814] font-sans">
      {/* Background Scrolling Images */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex justify-center items-center">
        <div 
          className="flex gap-4 w-[120vw] h-[200vh] justify-center items-center"
          style={{ transform: 'rotate(-15deg) scale(1.1)' }}
        >
          <ImageColumn images={COLUMN_1_IMAGES} direction="up" duration="40" offset="0px" />
          <ImageColumn images={COLUMN_2_IMAGES} direction="down" duration="45" offset="-200px" />
          <ImageColumn images={COLUMN_3_IMAGES} direction="up" duration="35" offset="100px" />
          <ImageColumn images={COLUMN_4_IMAGES} direction="down" duration="50" offset="-150px" />
        </div>
        
        {/* Overlay Gradients */}
        <div className="absolute inset-0 z-[2] bg-black/30" />
        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-black/50 via-transparent to-black/50" />
        <div className="absolute inset-0 z-[4] bg-gradient-to-r from-black/50 via-transparent to-black/50" />
      </div>

      {/* Foreground Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-barlow font-black text-white leading-[0.9] tracking-[-0.02em] uppercase flex flex-col items-center drop-shadow-2xl" style={{ fontSize: 'clamp(48px, 8vw, 120px)', textShadow: '0 4px 40px rgba(0,0,0,0.8)' }}>
            <span>PRESENTATION DESIGN AGENCY</span>
            <span>FOR INSPIRING BRANDS</span>
          </h1>

          <p className="mt-8 text-white text-[16px] md:text-[18px] max-w-[800px] font-sans leading-[1.6] font-light drop-shadow-xl" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}>
            Since 2016, mprez has supported leading companies worldwide with creative, high-impact presentations, always tailored to their audience. As a global presentation design agency, we help brands transform their ideas into compelling visual storytelling that drives real engagement.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <button className="bg-[#5c3cff] text-white px-8 py-4 rounded-full text-[14px] font-bold tracking-wider hover:brightness-110 transition-all duration-200">
              START A PROJECT
            </button>
            <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-all duration-200">
              <ArrowUpRight size={24} strokeWidth={2} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
