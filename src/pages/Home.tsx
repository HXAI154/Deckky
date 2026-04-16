import React from 'react';
import HeroSection from '../components/HeroSection';
import LogoMarquee from '../components/LogoMarquee';
import OurMission from '../components/OurMission';
import ImpactSection from '../components/ImpactSection';
import FeatureSections from '../components/FeatureSections';
import AudienceGrid from '../components/AudienceGrid';
import Methodology from '../components/Methodology';
import TemplateCTA from '../components/TemplateCTA';
import Ecosystem from '../components/Ecosystem';

export default function Home() {
  return (
    <main className="bg-[#0a0d14]">
      <HeroSection />
      <LogoMarquee />
      <ImpactSection />
      <OurMission />
      <FeatureSections />
      <AudienceGrid />
      <Methodology />
      <TemplateCTA />
      <Ecosystem />
    </main>
  );
}
