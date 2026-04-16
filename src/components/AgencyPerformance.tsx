import React from 'react';
import { motion } from 'motion/react';

export default function AgencyPerformance() {
  return (
    <section className="w-full bg-[#050814] py-24">
      <div className="max-w-[1400px] mx-auto px-[clamp(24px,5vw,80px)]">
        {/* Heading */}
        <div className="text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white font-barlow font-black text-[clamp(32px,4vw,48px)] uppercase leading-[1.1] tracking-[-0.01em]"
          >
            PRESENTATIONS THAT PERFORM <br className="hidden md:block" />
            IN REAL SITUATIONS
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-fr">
          
          {/* Block 1: Tall Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-4 md:row-span-2 bg-[#12141d] rounded-[32px] p-8 md:p-12 flex flex-col items-center justify-center text-center min-h-[400px] md:min-h-[600px]"
          >
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d862aef9173ec60416a9b5_mprez_powerpoint_outil.svg" 
              alt="PowerPoint Muscle" 
              className="w-48 md:w-56 mb-8 md:mb-12"
            />
            <div className="text-white font-barlow font-bold text-[clamp(48px,5vw,72px)] leading-none mb-2 tracking-tight">
              5000+
            </div>
            <div className="text-white font-sans text-xl md:text-2xl font-medium mb-4">
              decks delivered
            </div>
            <div className="text-[#a1a1aa] font-sans text-sm md:text-base max-w-[240px]">
              Not templates—custom-built for real business use
            </div>
          </motion.div>

          {/* Block 2: Purple Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-4 bg-[#5b32f6] rounded-[32px] p-8 md:p-10 flex flex-col items-center justify-center text-center min-h-[280px]"
          >
            <div className="text-white font-barlow font-bold text-3xl md:text-4xl leading-[1.1] mb-4 tracking-tight">
              Outcome-driven <br /> approach
            </div>
            <div className="text-white/90 font-sans text-sm md:text-base max-w-[260px]">
              Every slide designed to persuade, not decorate
            </div>
          </motion.div>

          {/* Block 3: Dark Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-4 bg-[#12141d] rounded-[32px] p-8 md:p-10 flex flex-col items-center justify-center text-center min-h-[280px]"
          >
            <div className="text-white font-barlow font-bold text-3xl md:text-4xl leading-[1.1] mb-4 tracking-tight">
              Trusted by <br /> growing teams
            </div>
            <div className="text-[#a1a1aa] font-sans text-sm md:text-base max-w-[260px]">
              Startups, agencies, and professionals worldwide
            </div>
          </motion.div>

          {/* Block 4: Image Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-5 rounded-[32px] overflow-hidden min-h-[280px] relative group"
          >
            <img 
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d985d514609191eb4308cb_585e4d7f9a1a37c16a38da7c8fa1618e_team_mprez.avif" 
              alt="Deckky Team Working" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Block 5: Lime Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="md:col-span-3 bg-[#e3fc9b] rounded-[32px] p-8 md:p-10 flex flex-col items-center justify-center text-center min-h-[280px]"
          >
            <div className="text-black font-barlow font-bold text-3xl md:text-4xl leading-[1.1] mb-4 tracking-tight">
              Speed without <br /> chaos
            </div>
            <div className="text-black/80 font-sans text-sm md:text-base max-w-[220px]">
              Tight timelines, structured process, zero confusion
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
