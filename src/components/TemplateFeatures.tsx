import React from 'react';
import { Link } from 'react-router-dom';

export default function TemplateFeatures() {
  return (
    <section className="bg-[#050814] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16 md:mb-24">
          <div>
            <div className="text-white/50 text-[11px] font-bold uppercase tracking-widest mb-6">
              OUR SERVICES
            </div>
            <h2 className="text-white font-barlow font-extrabold text-[clamp(40px,5vw,64px)] leading-[1.05] tracking-[-0.02em] uppercase max-w-[600px]">
              Crafting High-Impact, Fully Usable Presentation Templates
            </h2>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-white/80 font-sans text-[18px] md:text-[20px] leading-[1.6]">
              Our presentation design agency builds structured, easy-to-use templates designed to simplify slide creation while maintaining strong brand consistency. As a ppt design agency, ppt design company, and ppt expert team, we focus on turning complex communication needs into clean, practical template systems for everyday use and high-stakes business presentations.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          
          {/* Box 1: Left Tall */}
          <div className="bg-[#101115] rounded-3xl p-8 md:p-12 flex flex-col md:row-span-2">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d9b3324241ed935aa992e0_mprez_collaborateurs.svg" 
              alt="Team illustration" 
              className="w-48 mb-8"
            />
            <h3 className="text-white font-sans text-[28px] md:text-[32px] leading-[1.2] mb-6">
              Presentation Design Company for Consistent Brand Identity
            </h3>
            <p className="text-white/70 font-sans text-[16px] leading-[1.6] mb-10 flex-grow">
              We make sure every presentation stays true to your brand identity by working closely with your guidelines, ensuring all templates remain consistent and professional across communications.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-4 bg-[#5c3cff] text-white pl-6 pr-2 py-2 rounded-full hover:bg-[#6b4dff] transition-colors group w-fit mt-auto"
            >
              <span className="font-sans font-bold text-[13px] uppercase tracking-[0.05em] ml-2">CONTACT US</span>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5c3cff] group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                  <path d="M1.67949 14L0.5 12.8205L11.6153 1.69429H1.51008V0H14.5V12.9899H12.8057V2.88465L1.67949 14Z" fill="currentColor"></path>
                </svg>
              </div>
            </Link>
          </div>

          {/* Box 2: Top Middle */}
          <div className="bg-[#101115] rounded-3xl p-8 md:p-10 flex flex-col justify-center">
            <h3 className="text-white font-sans text-[28px] leading-[1.2] mb-4">
              Integrated User Guide for Easy Template Use
            </h3>
            <p className="text-white/70 font-sans text-[16px] leading-[1.6]">
              Each template includes a simple guide that helps teams quickly understand and use the design system, making adoption smooth and hassle-free for all users.
            </p>
          </div>

          {/* Box 3: Right Tall Image */}
          <div className="rounded-3xl overflow-hidden md:row-span-2 relative min-h-[300px] md:min-h-full">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d985d514609191eb4308cb_585e4d7f9a1a37c16a38da7c8fa1618e_team_mprez.avif" 
              alt="Team working together" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Box 4: Bottom Middle */}
          <div className="bg-[#101115] rounded-3xl p-8 md:p-10 flex flex-col justify-center">
            <h3 className="text-white font-sans text-[28px] leading-[1.2] mb-4">
              Lightweight Presentation Templates for Better Performance
            </h3>
            <p className="text-white/70 font-sans text-[16px] leading-[1.6]">
              Our templates are optimized to balance strong visual quality with light file size, ensuring smooth performance without delays or technical issues.
            </p>
          </div>

          {/* Box 6: Bottom Left (Lime Green) */}
          <div className="bg-[#c5f135] rounded-3xl p-8 md:p-10 lg:p-12 flex flex-col justify-center">
            <h3 className="text-[#050814] font-sans text-[28px] md:text-[32px] leading-[1.2] mb-4">
              Smart Automated Presentation Templates
            </h3>
            <p className="text-[#050814]/80 font-sans text-[16px] leading-[1.6]">
              Every template comes with pre-set colors, font combinations, and smart placeholders, enabling users to build clean, consistent presentations quickly and easily.
            </p>
          </div>

          {/* Box 5: Bottom Center+Right (Wide) */}
          <div className="bg-[#101115] rounded-3xl overflow-hidden md:col-span-2 flex flex-col md:flex-row">
            {/* Image Grid Left */}
            <div className="w-full md:w-5/12 bg-black relative flex items-center justify-center overflow-hidden min-h-[300px] md:min-h-full">
              <div className="absolute flex gap-3 md:gap-4 -rotate-[15deg] scale-[1.2] opacity-90 pointer-events-none w-[150%] max-w-[600px]">
                {/* Col 1 */}
                <div className="flex flex-col gap-3 md:gap-4 flex-1 translate-y-8">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83f280c0b317d765a4_mprez_la-nuit-de-l-inde.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f19379275e251bee106edb_mprez_bubblefly_02.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f193790550261216482304_mprez_intersport.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                </div>
                {/* Col 2 */}
                <div className="flex flex-col gap-3 md:gap-4 flex-1 -mt-8">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f19378f6758f1565bcce5c_mprez_.monument.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f19378552b313475673014_mprez_pubstack.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d831fbfd9150ce6648b_mp_PUMA%20(7).webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                </div>
                {/* Col 3 */}
                <div className="flex flex-col gap-3 md:gap-4 flex-1 -mt-24">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d84769668f07fe66a7c_mprez_Tommy%20(2).webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f193782eae480c9b575f3a_mprez_monument_03.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f193785c312aa3d2d0c290_mprez_monument_02.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                </div>
              </div>
            </div>
            {/* Text Right */}
            <div className="w-full md:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <h3 className="text-white font-sans text-[28px] md:text-[32px] leading-[1.2] mb-6 max-w-[400px]">
                A Complete Toolbox for Future Presentations
              </h3>
              <p className="text-white/70 font-sans text-[16px] leading-[1.6]">
                We design templates as long-term resources, providing ready-made layouts, visual assets, and structured tools that can be reused across all types of presentations.
              </p>
            </div>
          </div>
          
        </div>

      </div>
    </section>
  );
}
