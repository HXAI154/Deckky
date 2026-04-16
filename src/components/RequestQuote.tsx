'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function RequestQuote() {
  return (
    <section className="bg-[#0a1f22] py-32 md:py-48 px-[clamp(24px,5vw,80px)] relative overflow-hidden flex flex-col items-center justify-center">
      <div className="max-w-[1400px] mx-auto w-full flex flex-col items-center relative z-10">
        
        <div className="flex flex-col items-start font-sans font-bold uppercase leading-[0.9] tracking-tight text-[clamp(50px,9vw,160px)] w-fit mx-auto">
          <div className="flex items-center relative pl-[15%] md:pl-[25%]">
            <motion.div 
              initial={{ opacity: 0, rotate: -10, scale: 0.8 }}
              whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute right-[85%] md:right-[80%] w-[120px] md:w-[180px] lg:w-[240px] -top-10 md:-top-16 z-20"
            >
              <img 
                src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d86c7064a4c463f71840f8_mprez_devis.svg" 
                alt="Quote sticker" 
                className="w-full h-auto"
              />
            </motion.div>
            <div className="text-white">REQUEST</div>
          </div>
          
          <div className="text-[#c5f135] flex items-center gap-4 md:gap-8 my-2 md:my-4">
            <div className="w-[clamp(40px,6vw,100px)] flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 152 142" className="w-full h-auto">
                <polygon fill="currentColor" points="151.5 69.4 78.9 0 64.6 15 113.2 61.5 .5 61.5 .5 78.5 114.1 78.5 67.2 127.1 82 141.4 137.1 84.3 137.2 84.4 151.5 69.4"></polygon>
              </svg>
            </div>
            YOUR QUOTE
          </div>
          
          <div className="text-white pl-[5%] md:pl-[12%]">
            TODAY
          </div>
        </div>

        <div className="mt-20 md:mt-32">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#5b32f6] text-white pl-8 pr-2 py-2 rounded-full font-sans font-medium text-[14px] uppercase tracking-wider flex items-center gap-6 transition-colors hover:bg-[#4a28c7]"
          >
            CONTACT US
            <div className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center text-[#5b32f6]">
              <ArrowUpRight size={20} />
            </div>
          </motion.button>
        </div>

      </div>
    </section>
  );
}
