import React from 'react';
import InternalCommunicationHero from '../components/InternalCommunicationHero';
import InternalCommunicationInfo from '../components/InternalCommunicationInfo';
import InternalCommunicationFeatures from '../components/InternalCommunicationFeatures';
import LogoMarquee from '../components/LogoMarquee';

export default function InternalCommunication() {
  return (
    <main className="bg-[#050814] min-h-screen">
      <InternalCommunicationHero />
      <div className="bg-[#c5f135]">
        <LogoMarquee />
      </div>
      <InternalCommunicationInfo />
      <InternalCommunicationFeatures />
    </main>
  );
}
