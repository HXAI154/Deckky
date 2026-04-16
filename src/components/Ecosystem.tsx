'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export default function Ecosystem() {
  return (
    <section className="bg-[#050814] py-32 px-[clamp(24px,5vw,80px)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24 items-start">
          <div>
            <span className="text-[#a1a1aa] font-sans text-[12px] uppercase tracking-wider block mb-6">
              OUR COMPLEMENTARY SERVICES
            </span>
            <h2 className="text-white font-sans font-bold text-[clamp(40px,5vw,64px)] leading-[1] uppercase mb-10">
              A COMPLETE PRESENTATION <br /> ECOSYSTEM
            </h2>
            <p className="text-[#a1a1aa] text-[15px] font-sans leading-[1.6] max-w-[500px] mb-6">
              Entrusting us with your presentation design is only the beginning.
            </p>
            <p className="text-[#a1a1aa] text-[15px] font-sans leading-[1.6] max-w-[500px] mb-12">
              Our presentation design agency supports you beyond delivery with training materials and strategic guidance - always with one objective: stronger client engagement and effective communication.
            </p>
            <motion.div 
              whileHover={{ x: 5 }}
              className="flex items-center gap-4 text-white font-sans font-medium text-[14px] uppercase cursor-pointer group w-fit"
            >
              LEARN MORE 
              <div className="w-[40px] h-[40px] rounded-full bg-[#1a1d2d] flex items-center justify-center text-white group-hover:bg-[#2a2d3d] transition-colors">
                <ArrowRight size={18} />
              </div>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-[#0a0d14] rounded-[20px] p-10 flex flex-col md:flex-row gap-8 items-start group cursor-pointer transition-all"
            >
              <div className="w-[80px] h-[80px] flex-shrink-0">
                <img 
                  src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66f1741f112c9099b872dfb9_mprez_formation.svg" 
                  alt="PowerPoint training" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-white font-sans text-[24px]">
                    PowerPoint training
                  </h3>
                  <div className="w-[40px] h-[40px] rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-white/5 transition-colors flex-shrink-0 ml-4">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
                <p className="text-[#a1a1aa] text-[15px] font-sans leading-[1.6]">
                  Training and advice to create more creative visual presentations.
                </p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-[#0a0d14] rounded-[20px] p-10 flex flex-col md:flex-row gap-8 items-start group cursor-pointer transition-all"
            >
              <div className="w-[80px] h-[80px] flex-shrink-0">
                <img 
                  src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66db14216afe9b9729cae023_mprez_conseil_edito.svg" 
                  alt="Editorial board" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-white font-sans text-[24px]">
                    Editorial board
                  </h3>
                  <div className="w-[40px] h-[40px] rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-white/5 transition-colors flex-shrink-0 ml-4">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
                <p className="text-[#a1a1aa] text-[15px] font-sans leading-[1.6]">
                  To make your messages clear, incisive and transparent during your presentations.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
