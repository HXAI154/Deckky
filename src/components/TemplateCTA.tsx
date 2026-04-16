'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function TemplateCTA() {
  return (
    <section className="relative bg-[#0a1f22] py-24 md:py-32 px-[clamp(24px,5vw,80px)] overflow-hidden">
      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-[auto_1fr] gap-x-8 gap-y-4 items-end mb-16">
          <h2 className="text-white font-sans font-bold text-[clamp(60px,8vw,120px)] leading-[0.9] uppercase m-0">
            NEED A FREE <br />
            <span className="text-[#c5f135]">POWERPOINT</span> <br />
            TEMPLATE ?
          </h2>
          <div className="max-w-[400px] pb-4">
            <p className="text-[#a1a1aa] text-[15px] font-sans leading-[1.6]">
              Our presentation design experts offer a free, ready-to-use professional presentation template built on presentation best practices to help you create high impact presentations with confidence.
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-4 group"
          >
            <div className="bg-[#5b32f6] text-white px-8 py-4 rounded-full font-sans font-medium text-[14px] uppercase tracking-wider">
              DOWNLOAD THE TEMPLATE
            </div>
            <div className="w-[50px] h-[50px] rounded-full bg-white flex items-center justify-center text-[#5b32f6] group-hover:bg-gray-100 transition-colors">
              <ArrowUpRight size={24} />
            </div>
          </motion.button>
        </div>

        {/* Sticker Image */}
        <div className="absolute bottom-[-40px] left-[-20px] md:left-10 w-[200px] md:w-[300px] pointer-events-none hidden md:block">
          <img 
            src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d734fd4eeced951cbf1af4_mprez.template.svg" 
            alt="Template Sticker" 
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}
