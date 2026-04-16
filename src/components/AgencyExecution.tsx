import React from 'react';
import { motion } from 'motion/react';

const ROW_1_TAGS = [
  "Storytelling", "Copywriting", "Creative moodboard", "Art direction", 
  "Typography", "UX/UI design", "Data visualization", "Iconography", 
  "Interactivity", "Animations & transitions", "Training & coaching"
];

const ROW_2_TAGS = [
  "Training & coaching", "Animations & transitions", "Data visualization", 
  "UX/UI design", "Typography", "Art direction", "Creative moodboard", 
  "Iconography", "Interactivity", "Copywriting", "Storytelling"
];

export default function AgencyExecution() {
  return (
    <section className="w-full bg-[#050814] py-24 md:py-32 overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-[clamp(24px,5vw,80px)] relative z-10">
        <div className="text-center flex flex-col items-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-barlow font-black text-white text-[clamp(48px,8vw,120px)] uppercase leading-[0.9] tracking-[-0.02em] max-w-[1000px] drop-shadow-2xl"
          >
            BUILT TO TURN IDEAS INTO WINNING PRESENTATIONS
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 md:mt-12 max-w-[680px]"
          >
            <p className="text-[#a1a1aa] font-sans text-base md:text-[18px] leading-[1.6]">
              Most presentations fail not because of bad ideas—but because of poor execution.
              <br /><br />
              Deckky helps you fix that.
              <br /><br />
              We take your ideas, structure your message, and design presentations that are clear, compelling, and ready to perform when it matters.
              <br /><br />
              No fluff. No unnecessary slides. Just presentations that work.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scrolling Pills */}
      <div className="relative w-full flex flex-col gap-4 md:gap-6 mt-10 md:mt-20">
        {/* Gradient Overlays */}
        <div className="absolute inset-y-0 left-0 w-[15%] md:w-[20%] bg-gradient-to-r from-[#050814] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-[15%] md:w-[20%] bg-gradient-to-l from-[#050814] to-transparent z-20 pointer-events-none"></div>

        {/* Row 1 */}
        <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
          {[...ROW_1_TAGS, ...ROW_1_TAGS, ...ROW_1_TAGS].map((tag, i) => (
            <div 
              key={i}
              className="mx-2 md:mx-3 px-6 md:px-8 py-3 md:py-4 rounded-full border border-white/5 bg-[#12141d] text-white/70 font-sans text-sm md:text-base uppercase tracking-wider whitespace-nowrap transition-colors hover:bg-[#1a1d27] hover:text-white cursor-default"
            >
              {tag}
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex w-max animate-marquee-right hover:[animation-play-state:paused]">
          {[...ROW_2_TAGS, ...ROW_2_TAGS, ...ROW_2_TAGS].map((tag, i) => (
            <div 
              key={i}
              className="mx-2 md:mx-3 px-6 md:px-8 py-3 md:py-4 rounded-full border border-white/5 bg-[#12141d] text-white/70 font-sans text-sm md:text-base uppercase tracking-wider whitespace-nowrap transition-colors hover:bg-[#1a1d27] hover:text-white cursor-default"
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
