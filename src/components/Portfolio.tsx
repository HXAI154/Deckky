'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'Lithosquare',
    desc: 'Design a pitch deck that allows everyone, expert or not, to understand the value of a technology at the crossroads of AI and geology.',
    image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/695e44870b6d1e9d6b356594_Thumbnail_Lithosquare.avif'
  },
  {
    title: 'Columbia',
    desc: 'When PowerPoint presentation design meets business strategy',
    image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/695be4e96cf0b508f6e4f93b_thumbnail_columbia.webp'
  },
  {
    title: 'Dyson',
    desc: 'Variation of slides within a template that meets Dyson\'s presentation needs',
    image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/695bff7af974178c77a6fbac_thumbnail_dyson.avif'
  }
];

export default function Portfolio() {
  return (
    <section className="bg-[#050814] py-32 px-[clamp(24px,5vw,80px)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
          <div>
            <span className="text-[#a1a1aa] font-sans text-[12px] uppercase tracking-wider block mb-6">
              PORTFOLIO
            </span>
            <h2 className="text-white font-sans font-bold text-[clamp(40px,5vw,64px)] leading-[1] uppercase">
              DISCOVER OUR WORK
            </h2>
          </div>
          <p className="text-[#a1a1aa] text-[18px] font-sans leading-[1.6] max-w-[500px] lg:pb-2">
            Those that hit the mark, those that rained, those that sold, those that convinced, those that may inspire you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group cursor-pointer flex flex-col bg-[#0f111a] rounded-[20px] overflow-hidden transition-all"
            >
              <div className="relative aspect-[4/3] md:aspect-[5/4] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col relative">
                <div className="absolute top-8 right-8 w-[40px] h-[40px] rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-white/5 transition-colors">
                  <ArrowUpRight size={18} />
                </div>
                <h3 className="text-white font-sans text-[24px] mb-4 pr-12">
                  {project.title}
                </h3>
                <p className="text-[#a1a1aa] text-[15px] font-sans leading-[1.6]">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-4 text-white font-sans font-medium text-[14px] uppercase tracking-wider group"
          >
            SEE ALL
            <div className="w-[40px] h-[40px] rounded-full bg-[#1a1d2d] flex items-center justify-center text-white group-hover:bg-[#2a2d3d] transition-colors">
              <ArrowRight size={18} />
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
