import React from 'react';
import { Link } from 'react-router-dom';

export default function SalesDeckTailored() {
  return (
    <section className="bg-[#050814] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16 md:mb-24">
          {/* Left Column - Headline */}
          <div>
            <h2 className="text-white font-barlow font-extrabold text-[clamp(40px,5vw,64px)] leading-[1.05] tracking-[-0.02em] uppercase max-w-[600px]">
              Tailored presentations for teams that perform
            </h2>
          </div>

          {/* Right Column - Sub-headline & CTA */}
          <div className="flex flex-col justify-start pt-2 lg:pt-4">
            <p className="text-white/80 font-sans text-[18px] md:text-[20px] leading-[1.6] mb-10 max-w-[600px]">
              Equip your teams with structured, high-impact presentations that elevate every interaction—bringing clarity to your message and confidence to every pitch.
            </p>

            <Link 
              to="/contact" 
              className="inline-flex items-center gap-4 text-white hover:text-white/80 transition-colors group w-fit"
            >
              <span className="font-sans font-bold text-[13px] uppercase tracking-[0.05em]">
                Transform my presentation
              </span>
              <div className="w-10 h-10 bg-[#1e212b] rounded-full flex items-center justify-center text-white group-hover:bg-[#2a2d39] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="m11.293 17.293l1.414 1.414L19.414 12l-6.707-6.707l-1.414 1.414L15.586 11H6v2h9.586z"></path>
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* Video Container */}
        <div className="w-full rounded-2xl overflow-hidden aspect-video relative">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover"
            poster="https://cdn.prod.website-files.com/63e25a841667410039e2909d/642a935af1fcfc10b765c06b_MP_EVIAN-poster-00001.jpg"
          >
            <source src="https://cdn.prod.website-files.com/63e25a841667410039e2909d/642a935af1fcfc10b765c06b_MP_EVIAN-transcode.mp4" type="video/mp4" />
            <source src="https://cdn.prod.website-files.com/63e25a841667410039e2909d/642a935af1fcfc10b765c06b_MP_EVIAN-transcode.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
}
