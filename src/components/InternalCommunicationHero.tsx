import React from 'react';
import { Link } from 'react-router-dom';

export default function InternalCommunicationHero() {
  return (
    <section className="relative min-h-screen bg-[#050814] pt-32 pb-24 overflow-hidden flex flex-col justify-end">
      {/* Background Images Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Gradient Overlays for text readability - matching the HTML structure */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050814] via-[#050814]/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-[#050814]/20 z-10" />
        
        {/* 5-Column Grid matching the HTML exactly */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4 md:gap-6 p-8 transform -rotate-[12deg] scale-[2] md:scale-[1.8] origin-center translate-y-[-10%] translate-x-[10%] md:translate-x-[5%]">
          
          {/* Column 1 */}
          <div className="space-y-4 md:space-y-6 flex flex-col">
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f43_mp_stonal.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f191367667c52e99027a45_mprez_dior_03.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f18d6b70cff81f0dd0d3ca_mprez_uriage_02.webp" alt="" className="w-full rounded-xl object-cover aspect-[4/3] shadow-2xl" />
          </div>
          
          {/* Column 2 */}
          <div className="space-y-4 md:space-y-6 flex flex-col mt-12 md:mt-16">
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025b8d_mp_adidas%20(2).webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <div className="w-full rounded-xl overflow-hidden aspect-video shadow-2xl relative">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="absolute inset-0 w-full h-full object-cover"
                poster="https://cdn.prod.website-files.com/63e25a841667410039e2909d/642ea61bb248cc0678754b94_mp_hermes_2-poster-00001.jpg"
              >
                <source src="https://cdn.prod.website-files.com/63e25a841667410039e2909d/642ea61bb248cc0678754b94_mp_hermes_2-transcode.mp4" type="video/mp4" />
                <source src="https://cdn.prod.website-files.com/63e25a841667410039e2909d/642ea61bb248cc0678754b94_mp_hermes_2-transcode.webm" type="video/webm" />
              </video>
            </div>
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f193786b1d72868e00a0d4_mprez_bubblefly_03.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f18d6bf055af0a9b6eeb80_mprez_pluxee.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
          </div>
          
          {/* Column 3 */}
          <div className="space-y-4 md:space-y-6 flex flex-col mt-24 md:mt-32">
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025ea8_mp_Step_Diapositive3.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a67_mp_safran.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a7b_mp_havas.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/68907842f2478160995fe1e9_mprez_orange.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
          </div>
          
          {/* Column 4 */}
          <div className="space-y-4 md:space-y-6 flex flex-col mt-36 md:mt-48 hidden md:flex">
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025977_MP_SWILE_3.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f19378f6758f1565bcce5c_mprez_.monument.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025b52_mp_klepierre.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/677eba3f4ea0511faf90d822_mprez_bluestone%20(15).webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
          </div>

          {/* Column 5 */}
          <div className="space-y-4 md:space-y-6 flex flex-col mt-48 md:mt-64 hidden md:flex">
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025d37_microsoft03.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a1f_MP_TOYOTA_3.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025b70_mp_idemia_2.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
            <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c702596b_MP_TOYOTA_5.webp" alt="" className="w-full rounded-xl object-cover aspect-video shadow-2xl" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 w-full mt-auto mb-12 md:mb-24">
        <div className="max-w-[900px]">
          {/* Breadcrumbs / Tags */}
          <div className="hidden md:flex items-center gap-3 mb-8">
            <Link to="/powerpoint-presentations" className="px-5 py-2 rounded-full border border-white/20 text-white/80 text-[11px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors bg-transparent backdrop-blur-sm">
              powerpoint presentation
            </Link>
            <div className="text-white/40 w-4 h-4 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="m11.293 17.293l1.414 1.414L19.414 12l-6.707-6.707l-1.414 1.414L15.586 11H6v2h9.586z"></path>
              </svg>
            </div>
            <span className="px-5 py-2 rounded-full border border-white/20 text-white/80 text-[11px] font-bold uppercase tracking-widest bg-transparent backdrop-blur-sm">
              Internal communication
            </span>
          </div>

          {/* Typography */}
          <h1 className="text-white font-barlow font-extrabold text-[clamp(42px,7vw,84px)] leading-[1.05] tracking-[-0.02em] uppercase mb-6 md:mb-8">
            an inspiring internal presentation <span className="block">to engage your employees</span>
          </h1>
          
          <p className="text-white/80 font-sans text-[18px] md:text-[22px] leading-[1.6] mb-10 md:mb-12 max-w-3xl">
            Whether you need to communicate important updates, share business goals, or train your employees, our team is available to help you reach your communication goals. Because your internal speeches require as much attention as your external communications.
          </p>

          {/* CTA */}
          <Link 
            to="/contact" 
            className="inline-flex items-center gap-4 bg-[#5c3cff] text-white pl-6 pr-2 py-2 rounded-full hover:bg-[#6b4dff] transition-colors group w-fit"
          >
            <span className="font-sans font-bold text-[13px] uppercase tracking-[0.05em] ml-2">start a project</span>
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5c3cff] group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                <path d="M1.67949 14L0.5 12.8205L11.6153 1.69429H1.51008V0H14.5V12.9899H12.8057V2.88465L1.67949 14Z" fill="currentColor"></path>
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
