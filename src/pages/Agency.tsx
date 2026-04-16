import React from 'react';
import AgencyHero from '../components/AgencyHero';
import LogoMarquee from '../components/LogoMarquee';
import AgencyPerformance from '../components/AgencyPerformance';
import AgencyCore from '../components/AgencyCore';
import AgencyWhyChoose from '../components/AgencyWhyChoose';
import AgencyExecution from '../components/AgencyExecution';
import AgencyTeam from '../components/AgencyTeam';

export default function Agency() {
  return (
    <main className="bg-[#050814] min-h-screen">
      <AgencyHero />
      <LogoMarquee />
      <AgencyPerformance />
      <AgencyCore />
      <AgencyWhyChoose />
      <AgencyExecution />
      <AgencyTeam />
    </main>
  );
}
