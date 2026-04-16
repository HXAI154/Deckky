import React from 'react';
import { Link } from 'react-router-dom';

export default function StrategyAndFinanceFeatures() {
  return (
    <section className="bg-[#050814] py-16 md:py-24 lg:py-32 px-[clamp(24px,5vw,80px)]">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-24 mb-16 md:mb-24 items-start">
          <div>
            <span className="text-[#a1a1aa] font-sans text-[12px] uppercase tracking-wider block mb-4 lg:mb-6">
              OUR SERVICES
            </span>
            <h2 className="text-white font-barlow font-black text-[clamp(40px,5vw,64px)] leading-[1] uppercase max-w-[800px]">
              Presentation Design Agency for Financial & Strategic Decks
            </h2>
          </div>
          <div className="lg:pt-10">
            <p className="text-white/70 font-sans text-[18px] md:text-[20px] leading-[1.6] max-w-[500px]">
              Here are the key elements that define how our presentation design company approaches financial and strategic presentations, ensuring clarity, structure, and impact for every audience.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto] gap-4 md:gap-6">
          
          {/* Box 1 (Storytelling) */}
          <div className="bg-[#0e121e] rounded-[24px] md:rounded-[32px] p-8 md:p-10 lg:col-span-1 lg:col-start-1 lg:row-span-2 lg:row-start-1 flex flex-col border border-white/5">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d9adbed0564690d1e8bf3a_mprez_storytelling.svg" 
              alt="Storytelling" 
              className="w-[120px] md:w-[150px] mb-8"
            />
            <h3 className="text-white font-sans text-[24px] md:text-[28px] leading-[1.2] mb-6">
              PPT Design Agency for Storytelling, Design & Data Visualization
            </h3>
            <p className="text-[#a1a1aa] text-[15px] leading-[1.6] mb-8">
              Our ppt expert team transforms your content into a clear narrative while building a strong visual story. Graphs and tables become clean, engaging visuals through effective data visualization, with custom infographics designed for presentations, social media, and future communications.
            </p>
            <div className="mt-auto pt-4">
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-4 bg-[#5c3cff] text-white pl-6 pr-2 py-2 rounded-full hover:bg-[#6b4dff] transition-colors group w-fit"
              >
                <span className="font-sans font-bold text-[13px] uppercase tracking-[0.05em] ml-2">CONTACT US</span>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5c3cff] group-hover:scale-105 transition-transform">
                  <svg viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                    <path d="M1.67949 14L0.5 12.8205L11.6153 1.69429H1.51008V0H14.5V12.9899H12.8057V2.88465L1.67949 14Z" fill="currentColor"></path>
                  </svg>
                </div>
              </Link>
            </div>
          </div>

          {/* Box 2 (Balanced) */}
          <div className="bg-[#0e121e] rounded-[24px] md:rounded-[32px] overflow-hidden md:col-span-2 lg:col-span-2 lg:col-start-2 lg:row-span-1 lg:row-start-1 flex flex-col md:flex-row border border-white/5">
            {/* Sliding Image Grid (Left) */}
            <div className="w-full md:w-[45%] h-[250px] md:h-auto relative overflow-hidden bg-[#050814]">
              <div className="absolute inset-0 w-[150%] h-[150%] top-[-25%] left-[-20%] origin-center -rotate-12 grid grid-cols-2 gap-3 p-4 opacity-80">
                <div className="flex flex-col gap-3">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83f280c0b317d765a4_mprez_la-nuit-de-l-inde.webp" alt="" className="rounded-xl w-full object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f18d6bf055af0a9b6eeb80_mprez_pluxee.webp" alt="" className="rounded-xl w-full object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f18d6c5e513359f2e46d45_mprez_pluxee_02.webp" alt="" className="rounded-xl w-full object-cover" />
                </div>
                <div className="flex flex-col gap-3 mt-12">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f18d6bf11f32ead6d99e70_mprez_uriage.webp" alt="" className="rounded-xl w-full object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d831fbfd9150ce6648b_mp_PUMA%20(7).webp" alt="" className="rounded-xl w-full object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f18d6b968b1d35f68c9643_mprez_alpine_02.webp" alt="" className="rounded-xl w-full object-cover" />
                </div>
              </div>
              {/* Fade Overlay connecting to the right */}
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0e121e]/20 via-[#0e121e]/80 to-[#0e121e] pointer-events-none" />
            </div>
            
            {/* Text (Right) */}
            <div className="w-full md:w-[55%] p-8 md:p-10 lg:p-12 flex flex-col justify-center relative z-10">
              <h3 className="text-white font-sans text-[24px] md:text-[32px] leading-[1.2] mb-4">
                Balanced Presentation Design
              </h3>
              <p className="text-[#a1a1aa] text-[15px] leading-[1.6]">
                We strike the right balance between creativity and professionalism, creating presentations that are engaging while staying appropriate for high-level audiences.
              </p>
            </div>
          </div>

          {/* Box 3 (Confidential) */}
          <div className="bg-[#5c3cff] rounded-[24px] md:rounded-[32px] p-8 md:p-10 md:col-span-1 lg:col-span-1 lg:col-start-2 lg:row-span-1 lg:row-start-2 flex flex-col justify-center items-start">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d87902a6acc19c78df825c_mprez_confidentialite.svg" 
              alt="Shield" 
              className="w-[80px] mb-6"
            />
            <h3 className="text-white font-sans text-[24px] md:text-[28px] leading-[1.2] mb-4">
              Confidential & Secure
            </h3>
            <p className="text-white/80 text-[15px] leading-[1.6]">
              We take confidentiality seriously and follow strict agreements to ensure your data and strategic information remain fully protected throughout the project.
            </p>
          </div>

          {/* Box 4 (Mathieu Image) */}
          <div className="rounded-[32px] overflow-hidden hidden lg:block lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-2">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d88158c6ae90e94a6bac9f_mprez_mathieu.webp" 
              alt="Designer working" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Box 5 (Print/Digital) */}
          <div className="bg-[#0e121e] rounded-[24px] md:rounded-[32px] p-8 md:p-10 md:col-span-1 lg:col-span-1 lg:col-start-1 lg:row-span-1 lg:row-start-3 flex flex-col justify-center border border-white/5">
            <h3 className="text-white font-sans text-[24px] md:text-[28px] leading-[1.2] mb-4">
              Print & Digital Ready
            </h3>
            <p className="text-[#a1a1aa] text-[15px] leading-[1.6] mb-8">
              We deliver presentations adapted for every format—interactive PPT, PDF files, and print-ready materials for seamless distribution across all channels.
            </p>
            <div className="flex flex-wrap gap-3 mt-auto">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d86e47d9085db62585bf47_fa1436e53aafa9ca19597424c24935bf_Microsoft-PowerPoint.svg" alt="" className="w-4 h-4 object-contain" />
                <span className="text-white/80 text-[11px] font-bold uppercase tracking-wider">INTERACTIVE PPT</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d86ec02e90d5002f146fee_Google-Slides.svg" alt="" className="w-4 h-4 object-contain" />
                <span className="text-white/80 text-[11px] font-bold uppercase tracking-wider">PDF FILES</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d86ec04e4b44ea1fa06fe7_Keynote.webp" alt="" className="w-4 flex-shrink-0 h-4 object-contain" />
                <span className="text-white/80 text-[11px] font-bold uppercase tracking-wider">PRINT-READY MATERIALS</span>
              </div>
            </div>
          </div>

          {/* Box 6 (Event Day Support) */}
          <div className="bg-[#0e121e] rounded-[24px] md:rounded-[32px] p-8 md:p-10 md:col-span-1 lg:col-span-1 lg:col-start-2 lg:row-span-1 lg:row-start-3 flex flex-col justify-center border border-white/5">
            <h3 className="text-white font-sans text-[24px] md:text-[28px] leading-[1.2] mb-4">
              Event Day Support
            </h3>
            <p className="text-[#a1a1aa] text-[15px] leading-[1.6]">
              We understand the pressure of big moments. Our team is available for last-minute changes, rehearsals, and live adjustments to ensure everything runs smoothly.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
