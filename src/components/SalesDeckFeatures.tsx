import React from 'react';
import { Link } from 'react-router-dom';

export default function SalesDeckFeatures() {
  return (
    <section className="bg-[#050814] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16 md:mb-24">
          <div>
            <div className="text-white/60 text-[11px] font-bold uppercase tracking-widest mb-6">
              Our services
            </div>
            <h2 className="text-white font-barlow font-extrabold text-[clamp(40px,5vw,64px)] leading-[1.05] tracking-[-0.02em] uppercase max-w-[600px]">
              The recipe for a high-performing sales deck
            </h2>
          </div>
          <div className="flex flex-col justify-end lg:pb-4">
            <p className="text-white/80 font-sans text-[18px] md:text-[20px] leading-[1.6] mb-8 max-w-[500px]">
              A strong sales deck blends clear messaging, structured storytelling, and refined design—built to engage your audience and guide them toward a decision.
            </p>
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-4 text-white hover:text-white/80 transition-colors group w-fit"
            >
              <span className="font-sans font-bold text-[13px] uppercase tracking-[0.05em]">
                See how it works
              </span>
              <div className="w-10 h-10 bg-[#1e212b] rounded-full flex items-center justify-center text-white group-hover:bg-[#2a2d39] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="m11.293 17.293l1.414 1.414L19.414 12l-6.707-6.707l-1.414 1.414L15.586 11H6v2h9.586z"></path>
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          
          {/* Box 1: Image (Spans 2 columns on lg) */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden relative aspect-[4/3] md:aspect-auto md:h-full min-h-[400px]">
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66ddb4b267c5af65012952d4_mprez_lea_viktor.webp" 
              alt="Team working" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Box 2: Simple, clear... */}
          <div className="bg-[#13151f] rounded-2xl p-8 md:p-12 flex flex-col">
            <div className="w-48 mb-12">
              <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d87902d74468971ff423f9_mprez_storytelling.svg" alt="" className="w-full h-auto" />
            </div>
            <h3 className="text-white font-sans text-[28px] md:text-[32px] font-medium leading-[1.2] mb-6">
              Simple, clear, and built for your team
            </h3>
            <p className="text-white/70 font-sans text-[16px] leading-[1.6] mb-12 flex-grow">
              Give your sales team a presentation that’s easy to understand, effortless to use, and designed to help them perform at their best—every time they present.
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <Link 
                to="/contact" 
                className="bg-[#5c3cff] text-white px-6 py-3 rounded-full font-sans font-bold text-[13px] uppercase tracking-[0.05em] hover:bg-[#6b4dff] transition-colors"
              >
                Contact us
              </Link>
              <Link 
                to="/contact" 
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#5c3cff] hover:scale-105 transition-transform"
              >
                <svg viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                  <path d="M1.67949 14L0.5 12.8205L11.6153 1.69429H1.51008V0H14.5V12.9899H12.8057V2.88465L1.67949 14Z" fill="currentColor"></path>
                </svg>
              </Link>
            </div>
          </div>

          {/* Box 3: One presentation... (Spans 2 columns) */}
          <div className="lg:col-span-2 bg-[#13151f] rounded-2xl overflow-hidden flex flex-col md:flex-row">
            {/* Left side: Image Grid */}
            <div className="w-full md:w-1/2 relative overflow-hidden bg-[#0a0c14] min-h-[300px] md:min-h-0">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-3 w-[150%] transform -rotate-[12deg] scale-[1.1]">
                  {/* Row 1 */}
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83f280c0b317d765a4_mprez_la-nuit-de-l-inde.webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83953fdef30ccd7bde_mp_adidad_fff%20(1).webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83cdd81df0d634a8b1_mprez_KFC%20(4).webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                  {/* Row 2 */}
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d8474bb3fbc363f083a_mprez_Dotemu%20(1).webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d8394d1a6952ee6115f_mprez_adidas_Sasha%20Zhoya.webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d831fbfd9150ce6648b_mp_PUMA%20(7).webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                  {/* Row 3 */}
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d84769668f07fe66a7c_mprez_Tommy%20(2).webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d84b3cb4e328d331d82_mprez_Dotemu%20(4).webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d8380be4b1539be86ba_mprez_lego%20(1).webp" alt="" className="w-full rounded-lg aspect-video object-cover" />
                </div>
              </div>
            </div>
            {/* Right side: Text */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-white font-sans text-[28px] md:text-[32px] font-medium leading-[1.2] mb-6">
                One presentation, built for every scenario
              </h3>
              <p className="text-white/70 font-sans text-[16px] leading-[1.6]">
                Designed to perform both in live pitches and as a standalone document, your sales deck stays clear, persuasive, and effective—before, during, and after every meeting.
              </p>
            </div>
          </div>

          {/* Box 4: Built around... (Spans 2 rows) */}
          <div className="lg:col-span-1 lg:row-span-2 bg-[#13151f] rounded-2xl p-8 md:p-12 flex flex-col">
            <h3 className="text-white font-sans text-[28px] md:text-[32px] font-medium leading-[1.2] mb-6">
              Built around your business challenges
            </h3>
            <p className="text-white/70 font-sans text-[16px] leading-[1.6] mb-12">
              We understand the nuances of commercial storytelling and align every presentation with your business goals—so your message is not just seen, but truly understood.
            </p>
            
            <div className="mt-auto space-y-3">
              <div className="flex items-center gap-4 bg-transparent rounded-full px-4 py-2 border border-white/20 w-fit">
                <div className="w-5 h-5 flex-shrink-0">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d86e47d9085db62585bf47_fa1436e53aafa9ca19597424c24935bf_Microsoft-PowerPoint.svg" alt="" className="w-full h-full object-contain" />
                </div>
                <span className="text-white/90 text-[11px] font-bold uppercase tracking-wider">Interactive presentations</span>
              </div>
              <div className="flex items-center gap-4 bg-transparent rounded-full px-4 py-2 border border-white/20 w-fit">
                <div className="w-5 h-5 flex-shrink-0">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d896647e1f37d37beb067a_pdf.svg" alt="" className="w-full h-full object-contain" />
                </div>
                <span className="text-white/90 text-[11px] font-bold uppercase tracking-wider">PDF documents</span>
              </div>
              <div className="flex items-center gap-4 bg-transparent rounded-full px-4 py-2 border border-white/20 w-fit">
                <div className="w-5 h-5 flex-shrink-0">
                  <img src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d89604eadc534d5924efb2_print.webp" alt="" className="w-full h-full object-contain" />
                </div>
                <span className="text-white/90 text-[11px] font-bold uppercase tracking-wider">Print-ready support</span>
              </div>
            </div>
          </div>

          {/* Box 5: By your side... */}
          <div className="bg-[#5c3cff] rounded-2xl p-8 md:p-12 flex flex-col justify-center">
            <h3 className="text-white font-sans text-[28px] md:text-[32px] font-medium leading-[1.2] mb-6">
              By your side for your next tender
            </h3>
            <p className="text-white/90 font-sans text-[16px] leading-[1.6]">
              We design compelling commercial proposals that strengthen your positioning, clarify your offer, and help you stand out in competitive bids.
            </p>
          </div>

          {/* Box 6: Interactive */}
          <div className="bg-[#c5f135] rounded-2xl p-8 md:p-12 flex flex-col justify-center">
            <h3 className="text-[#050814] font-sans text-[28px] md:text-[32px] font-medium leading-[1.2] mb-6">
              Interactive
            </h3>
            <p className="text-[#050814]/80 font-sans text-[16px] leading-[1.6]">
              Let your audience navigate your presentation like a website—moving seamlessly between sections with clarity and control, all in a format that’s easy to share and accessible offline.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
