import React from 'react';
import { motion } from 'motion/react';

const POINTS = [
  {
    title: "Built for outcomes, not just design",
    description: "Every presentation is structured to help you close deals, raise funding, or drive decisions."
  },
  {
    title: "Fast turnaround without chaos",
    description: "Tight timelines, clear communication, and zero unnecessary back-and-forth."
  },
  {
    title: "Clarity-first approach",
    description: "We fix your message and structure before designing—so your deck actually makes sense."
  },
  {
    title: "End-to-end execution",
    description: "From raw ideas to final slides—everything handled in one place."
  }
];

export default function AgencyWhyChoose() {
  return (
    <section className="w-full bg-[#050814] py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-[clamp(24px,5vw,80px)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full"
          >
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/6797be35f78ad1e5b44daef1_5435e976d8ea87eb50ef8ca6b1c0565e_livreblanc-experts.avif" 
              alt="Deckky Team Experts" 
              className="w-full h-auto rounded-[32px] object-cover shadow-2xl"
            />
          </motion.div>

          {/* Right Column: Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col"
          >
            <h2 className="font-barlow font-black text-[clamp(36px,4.5vw,56px)] uppercase leading-[1.05] tracking-[-0.01em] mb-6">
              <span className="text-[#e3fc9b]">Why teams choose</span>
              <br />
              <span className="text-white">Deckky</span>
            </h2>
            
            <p className="text-[#a1a1aa] font-sans text-base md:text-[18px] leading-[1.6] mb-10 max-w-[540px]">
              We don’t just design presentations—we build decks that are clear, persuasive, and built for real business outcomes.
            </p>

            <div className="flex flex-col">
              {POINTS.map((point, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                  className="flex items-start gap-4 py-5 border-b border-white/10 last:border-b-0"
                >
                  <svg 
                    viewBox="0 0 40.7 40.7" 
                    className="w-[22px] h-[22px] md:w-[26px] md:h-[26px] text-[#5b32f6] shrink-0 mt-[2px]"
                  >
                    <circle fill="currentColor" cx="20.5" cy="20.4" r="20"></circle>
                    <path fill="white" d="M29.4,19.8l-6.1-6.1c-0.3-0.3-0.8-0.3-1.1,0s-0.3,0.8,0,1.1l4.8,4.8H11.9c-0.4,0-0.8,0.3-0.8,0.8 s0.3,0.8,0.8,0.8h15.2l-4.8,4.8c-0.3,0.3-0.3,0.8,0,1.1c0.1,0.1,0.3,0.2,0.5,0.2s0.4-0.1,0.5-0.2l6.1-6.1c0.1-0.1,0.2-0.3,0.2-0.5 S29.5,20,29.4,19.8z"></path>
                  </svg>
                  <div className="text-white/90 font-sans text-[15px] md:text-[16px] leading-[1.5]">
                    <span className="font-semibold text-white">{point.title}:</span> <span className="text-white/70">{point.description}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
