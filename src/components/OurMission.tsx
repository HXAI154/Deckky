import React from 'react';

export default function OurMission() {
  return (
    <section className="w-full bg-[#050814] pt-32 pb-24 px-6 md:px-12 lg:px-24 flex flex-col items-center">
      <div className="w-full max-w-[1400px]">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-24 gap-12 lg:gap-24">
          <h2 className="text-white font-barlow font-black text-6xl md:text-7xl lg:text-[80px] uppercase tracking-tight w-full lg:w-5/12 leading-none">
            OUR MISSION
          </h2>
          <div className="w-full lg:w-7/12 flex flex-col gap-8 text-[#e4e4e7] font-sans text-lg md:text-[22px] leading-[1.6] font-light">
            <p>
              Diluted messaging, lack of creativity, or formatting inconsistencies? These common challenges can significantly reduce the impact of your PowerPoint presentations.
            </p>
            <p>
              With more than 2,500 clients supported worldwide, we help brands strengthen audience engagement, deliver effective communication, captivate investors, and close strategic deals with confidence.
            </p>
          </div>
        </div>
        
        <div className="w-full rounded-[40px] overflow-hidden shadow-2xl">
          <video 
            src="/c72e97ee-05c171c5.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    </section>
  );
}
