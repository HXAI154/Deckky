import React from 'react';
import { Link } from 'react-router-dom';

export default function InternalCommunicationFeatures() {
  return (
    <section className="bg-[#050814] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 md:mb-24">
          <div className="lg:col-span-3">
            <span className="text-white/60 text-[11px] font-bold uppercase tracking-[0.1em]">
              Our services
            </span>
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-white font-barlow font-extrabold text-[clamp(32px,4vw,48px)] leading-[1.1] tracking-[-0.02em] uppercase">
              What makes internal communication effective
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-white/80 font-sans text-[16px] md:text-[18px] leading-[1.6]">
              We build internal presentations that support clear communication across your organization—whether it’s strategic updates, employer branding, process rollouts, training, or team engagement initiatives.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            {/* Reliable Process Box */}
            <div className="bg-[#c5f135] rounded-2xl p-8 md:p-12 flex flex-col justify-center min-h-[320px]">
              <h3 className="text-[#050814] font-barlow font-medium text-[32px] leading-[1.1] mb-6">
                A reliable process, <br className="hidden md:block" />built around your deadlines
              </h3>
              <p className="text-[#050814]/80 font-sans text-[16px] leading-[1.5]">
                Internal communication often runs on fixed timelines. Our workflow is designed to stay aligned with your schedule, with structured reviews and iterations to ensure everything is delivered on time and ready to use.
              </p>
            </div>
            
            {/* Flexible Box */}
            <div className="bg-[#11131e] rounded-2xl p-8 md:p-12 flex flex-col justify-center min-h-[320px]">
              <h3 className="text-white font-barlow font-medium text-[32px] leading-[1.1] mb-6">
                Flexible, editable, and multi-format
              </h3>
              <p className="text-white/80 font-sans text-[16px] leading-[1.5] mb-8">
                Your presentations are delivered fully editable and optimized for multiple formats, allowing you to share consistent messages across different channels.
              </p>
              
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-4 bg-white/5 rounded-full px-5 py-3 w-fit border border-white/10">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d86e47d9085db62585bf47_fa1436e53aafa9ca19597424c24935bf_Microsoft-PowerPoint.svg" className="w-5 h-5" alt=""/>
                  <span className="text-white text-[11px] font-bold uppercase tracking-widest">Interactive presentations</span>
                </div>
                <div className="flex items-center gap-4 bg-white/5 rounded-full px-5 py-3 w-fit border border-white/10">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d896647e1f37d37beb067a_pdf.svg" className="w-5 h-5" alt=""/>
                  <span className="text-white text-[11px] font-bold uppercase tracking-widest">PDF documents</span>
                </div>
                <div className="flex items-center gap-4 bg-white/5 rounded-full px-5 py-3 w-fit border border-white/10">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d89604eadc534d5924efb2_print.webp" className="w-5 h-5" alt=""/>
                  <span className="text-white text-[11px] font-bold uppercase tracking-widest">Print-ready materials</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="rounded-2xl overflow-hidden h-full min-h-[400px] md:min-h-0">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d88158c6ae90e94a6bac9f_mprez_mathieu.webp" 
              className="w-full h-full object-cover" 
              alt="Team member working"
            />
          </div>

          {/* Column 3 */}
          <div className="bg-[#11131e] rounded-2xl p-8 md:p-12 flex flex-col h-full min-h-[400px]">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f17c96a3357d7f22c1c700_mprez_communication.svg" 
              className="w-48 mb-12" 
              alt="Communication illustration"
            />
            <h3 className="text-white font-barlow font-medium text-[32px] leading-[1.1] mb-6">
              The right tone for every message
            </h3>
            <p className="text-white/80 font-sans text-[16px] leading-[1.5] mb-12">
              Every communication requires the right voice. From engaging and dynamic formats to more structured and formal messaging, we adapt the tone to suit your audience and objective.
            </p>
            
            <div className="mt-auto">
              <Link 
                to="/contact" 
                className="inline-flex items-center gap-4 bg-[#5c3cff] text-white pl-6 pr-2 py-2 rounded-full hover:bg-[#6b4dff] transition-colors group w-fit"
              >
                <span className="font-sans font-bold text-[13px] uppercase tracking-[0.05em] ml-2">Contact us</span>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#5c3cff] group-hover:scale-105 transition-transform">
                  <svg viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                    <path d="M1.67949 14L0.5 12.8205L11.6153 1.69429H1.51008V0H14.5V12.9899H12.8057V2.88465L1.67949 14Z" fill="currentColor"></path>
                  </svg>
                </div>
              </Link>
            </div>
          </div>

          {/* Row 2: Col 1 & 2 span */}
          <div className="md:col-span-2 bg-[#11131e] rounded-2xl overflow-hidden flex flex-col md:flex-row min-h-[400px]">
            <div className="w-full md:w-1/2 relative overflow-hidden bg-[#050814] min-h-[300px] md:min-h-0">
              {/* Rotated Image Grid */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4 transform -rotate-12 scale-[1.3] md:scale-150 w-[150%]">
                  {/* Col 1 */}
                  <div className="flex flex-col gap-4">
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83f280c0b317d765a4_mprez_la-nuit-de-l-inde.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f190af6910c86e2cd4efc1_mprez_raise.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d84769668f07fe66a7c_mprez_Tommy%20(2).webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  </div>
                  {/* Col 2 */}
                  <div className="flex flex-col gap-4 -mt-8">
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f190af20e5cbc4ebb954d5_mprez_raise_02.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f190af7b653701211c2fb3_mprez_accord_02.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f190af75cac20d2adbdac9_mprez_adidas_02.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  </div>
                  {/* Col 3 */}
                  <div className="flex flex-col gap-4 -mt-16">
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f190af883f62455433e612_mprez_adidas_03.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d831fbfd9150ce6648b_mp_PUMA%20(7).webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                    <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f190af1d75ddf050446b60_mprez_adidas.webp" className="w-full rounded-xl aspect-video object-cover" alt="" />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center z-10 bg-[#11131e]">
              <h3 className="text-white font-barlow font-medium text-[32px] leading-[1.1] mb-6">
                A Renewed Way to Present Your Brand
              </h3>
              <p className="text-white/80 font-sans text-[16px] leading-[1.5]">
                When new staff join, company structures shift, or large group updates are shared, it becomes a strong moment to rethink how your organization is visually represented. This is the chance to upgrade your design framework with new visual components and revised stylistic rules that reshape how your brand environment is communicated across internal channels.
              </p>
            </div>
          </div>

          {/* Row 2: Col 3 */}
          <div className="bg-[#5c3cff] rounded-2xl p-8 md:p-12 flex flex-col justify-center items-center text-center min-h-[400px]">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d87902a6acc19c78df825c_mprez_confidentialite.svg" 
              className="w-20 mb-8" 
              alt="Security shield"
            />
            <h3 className="text-white font-barlow font-medium text-[32px] leading-[1.1] mb-6">
              Absolute Protection of Your Information
            </h3>
            <p className="text-white/80 font-sans text-[16px] leading-[1.5]">
              We handle every project under tightly controlled privacy agreements, ensuring your data remains fully secured at all times. Access is limited, procedures are strictly regulated, and every stage of work is carried out with complete discretion to prevent any unauthorized exposure of your information.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
