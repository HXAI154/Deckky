import React from 'react';
import TemplateHero from '../components/TemplateHero';
import TemplateInfo from '../components/TemplateInfo';
import TemplateFeatures from '../components/TemplateFeatures';
import LogoMarquee from '../components/LogoMarquee';

export default function Template() {
  return (
    <main className="bg-[#050814] min-h-screen">
      <TemplateHero />
      <div className="bg-[#c5f135]">
        <LogoMarquee />
      </div>
      <TemplateInfo />
      <TemplateFeatures />
    </main>
  );
}
