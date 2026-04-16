import React from 'react';
import SalesDeckHero from '../components/SalesDeckHero';
import SalesDeckTailored from '../components/SalesDeckTailored';
import SalesDeckFeatures from '../components/SalesDeckFeatures';
import LogoMarquee from '../components/LogoMarquee';

export default function SalesDeck() {
  return (
    <main className="bg-[#050814] min-h-screen">
      <SalesDeckHero />
      <div className="bg-[#c5f135]">
        <LogoMarquee />
      </div>
      <SalesDeckTailored />
      <SalesDeckFeatures />
    </main>
  );
}
