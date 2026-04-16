import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function AgencyHero() {
  return (
    <section className="relative w-full min-h-[90vh] bg-[#050814] flex flex-col justify-end pt-[45vh] pb-24">
      {/* Background Image with Gradients */}
      <div className="absolute top-0 left-0 w-full h-[75vh]">
        <img 
          src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025c98_aa8fb6c3eeb92c07898c30da7de52bb1_photo_dequipe.avif" 
          alt="Deckky Team" 
          className="w-full h-full object-cover object-top"
        />
        {/* Gradients to fade into the background color */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050814]/60 to-[#050814]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050814]/80 via-transparent to-[#050814]/80 hidden md:block"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[clamp(24px,5vw,80px)]">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white font-sans font-bold text-[clamp(40px,5vw,72px)] uppercase leading-[1.05] mb-12 max-w-[1100px]"
        >
          Presentations that win deals, funding, and decisions
        </motion.h1>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-[#a1a1aa] text-[16px] md:text-[18px] leading-[1.6] max-w-[600px]"
          >
            Deckky designs high-impact pitch decks and business presentations that help you close clients, raise capital, and communicate with clarity—without wasting weeks fixing slides.
          </motion.p>
          
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#5b32f6] text-white pl-8 pr-2 py-2 rounded-full font-sans font-medium text-[14px] uppercase tracking-wider flex items-center gap-6 transition-colors hover:bg-[#4a28c7] shrink-0"
          >
            Get your deck reviewed
            <div className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center text-[#5b32f6]">
              <ArrowUpRight size={20} />
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
