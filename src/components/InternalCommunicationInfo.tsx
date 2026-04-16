import React from 'react';
import { Link } from 'react-router-dom';

export default function InternalCommunicationInfo() {
  return (
    <section className="bg-[#050814] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Top Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16 md:mb-24">
          {/* Left: Headline */}
          <div>
            <h2 className="text-white font-barlow font-extrabold text-[clamp(40px,5vw,64px)] leading-[1.1] tracking-[-0.02em] uppercase max-w-[600px]">
              Internal presentations that inform and align teams
            </h2>
          </div>
          
          {/* Right: Sub-headline & CTA */}
          <div className="flex flex-col justify-center">
            <p className="text-white/80 font-sans text-[18px] md:text-[20px] leading-[1.6] mb-10 max-w-2xl">
              Internal communication presentations play a key role in keeping employees informed, engaged, and aligned with business objectives. Used daily, they help deliver important messages clearly and support collaboration across teams. Strengthen your employer brand with presentations that stand out and communicate effectively.
            </p>
            
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-4 text-white group w-fit"
            >
              <span className="font-sans font-bold text-[13px] uppercase tracking-[0.05em]">start a project</span>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                <svg viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white">
                  <path d="M1.67949 14L0.5 12.8205L11.6153 1.69429H1.51008V0H14.5V12.9899H12.8057V2.88465L1.67949 14Z" fill="currentColor"></path>
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="w-full relative rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Row 1 */}
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a6a_mp_interparfum%20(8).webp" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a83_mp_interparfum%20(7).webp" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a75_mp_interparfum%20(9).webp" alt="" className="w-full h-full object-cover" />
            </div>
            
            {/* Row 2 */}
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a95_mp_interparfum%20(5).webp" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a75_mp_interparfum%20(9).webp" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a6a_mp_interparfum%20(8).webp" alt="" className="w-full h-full object-cover" />
            </div>
            
            {/* Row 3 */}
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a83_mp_interparfum%20(7).webp" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a6a_mp_interparfum%20(8).webp" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025a75_mp_interparfum%20(9).webp" alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
