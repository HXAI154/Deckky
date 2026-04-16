import React from 'react';
import { Link } from 'react-router-dom';

export default function StrategyAndFinanceMedia() {
  return (
    <section className="bg-[#050814] py-16 md:py-24 lg:py-32 px-[clamp(24px,5vw,80px)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-24 mb-16 md:mb-24 items-start">
          <div>
            <h2 className="text-white font-barlow font-black text-[clamp(36px,5vw,72px)] leading-[1] uppercase tracking-[-0.01em] max-w-[800px]">
              Business Presentation Design Agency for Clear Decision-Making
            </h2>
          </div>
          <div className="flex flex-col lg:pt-3">
            <p className="text-white/70 font-sans text-[18px] md:text-[20px] leading-[1.6] max-w-[600px] mb-8 lg:mb-10">
              Figures, tables, and diagrams can quickly become overwhelming. We focus on clear and visually engaging data presentation that builds trust and helps decision-makers take confident, data-driven actions.
            </p>
            
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-4 group w-fit"
            >
              <span className="text-white font-sans font-medium text-[13px] md:text-[14px] uppercase tracking-widest group-hover:text-[#c5f135] transition-colors">
                I transform my presentations!
              </span>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white group-hover:bg-[#c5f135] group-hover:text-black group-hover:border-[#c5f135] transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="m11.293 17.293l1.414 1.414L19.414 12l-6.707-6.707l-1.414 1.414L15.586 11H6v2h9.586z"></path>
                </svg>
              </div>
            </Link>
          </div>
        </div>
        
        {/* Media Container */}
        <div className="w-full aspect-video rounded-[16px] md:rounded-[32px] overflow-hidden bg-black/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="https://cdn.prod.website-files.com/63e25a841667410039e2909d/64300fb36cf8eb462cb8c727_mp_swissquote_2-poster-00001.jpg"
          >
             <source src="https://cdn.prod.website-files.com/63e25a841667410039e2909d/64300fb36cf8eb462cb8c727_mp_swissquote_2-transcode.mp4" type="video/mp4" />
             <source src="https://cdn.prod.website-files.com/63e25a841667410039e2909d/64300fb36cf8eb462cb8c727_mp_swissquote_2-transcode.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
}
