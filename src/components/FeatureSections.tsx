'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const ROW_1_IMAGES = [
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f62_mp_UMGB%20(1).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d8388f256762cf07234_mprez_KFC%20(6).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f78_mp_UMGB%20(36).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f76_mp_UMGB%20(33).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f5b_mp_UMGB%20(12).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f77_mp_UMGB%20(27).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d8474bb3fbc363f0868_mp_adidad_fff%20(2).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d8474bb3fbc363f083a_mprez_Dotemu%20(1).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d8394d1a6952ee6115f_mprez_adidas_Sasha%20Zhoya.webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d831fbfd9150ce6648b_mp_PUMA%20(7).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f71_mp_UMGB%20(31).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025eda_mp_tinge%20(10).webp"
];

const ROW_2_IMAGES = [
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83d95e5daec30c8e91_mprez_lego%20(26).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83f280c0b317d765a4_mprez_la-nuit-de-l-inde.webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83953fdef30ccd7bde_mp_adidad_fff%20(1).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83cdd81df0d634a8b1_mprez_KFC%20(4).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f4e_mp_UMGB%20(3).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f79_mp_UMGB%20(34).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d84a25f6d9f59cc5045_mp_PUMA%20(8).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d83f83de857174735df_mprez_Tommy%20(1).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d84b3cb4e328d331d82_mprez_Dotemu%20(4).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d70d8380be4b1539be86ba_mprez_lego%20(1).webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025e5d_mp_Bader_Diapositive2.webp",
  "https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025f63_mp_UMGB%20(22).webp"
];

const Row = ({ 
  images, 
  direction = 'left', 
  progress, 
  speed = 1 
}: { 
  images: string[], 
  direction?: 'left' | 'right', 
  progress: any,
  speed?: number
}) => {
  const x = useTransform(
    progress, 
    [0, 1], 
    direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%']
  );

  const duplicatedImages = [...images, ...images];

  return (
    <div className="flex gap-[16px] w-max">
      <motion.div style={{ x }} className="flex gap-[16px]">
        {duplicatedImages.map((src, i) => (
          <div 
            key={i}
            className="w-[280px] md:w-[340px] aspect-video rounded-[12px] overflow-hidden flex-shrink-0"
          >
            <img 
              src={src} 
              alt="Slide" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function FeatureSections() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const panelsY = useTransform(scrollYProgress, [0, 1], ['0vh', '-300vh']);

  const panel0Opacity = useTransform(scrollYProgress, [0, 0.25, 0.4], [1, 1, 0.3]);
  const panel1Opacity = useTransform(scrollYProgress, [0.15, 0.25, 0.45, 0.55], [0.3, 1, 1, 0.3]);
  const panel2Opacity = useTransform(scrollYProgress, [0.4, 0.5, 0.75, 0.85], [0.3, 1, 1, 0.3]);
  const panel3Opacity = useTransform(scrollYProgress, [0.7, 0.8, 1], [0.3, 1, 1]);

  const panelOpacities = [panel0Opacity, panel1Opacity, panel2Opacity, panel3Opacity];

  const panels = [
    {
      heading: 'Choose an Engaging Presentation',
      p1: 'As a PowerPoint and presentation design agency, we create B2B visual communication designed to drive audience engagement and deliver high impact presentations. We transform complex messages into effective communication tools - far from text-heavy, uninspiring slides.',
      p2: 'By combining content strategy, presentation best practices, and creative design solutions, we help you strengthen presentation effectiveness and achieve your business goals.',
      cta: 'Capture attention'
    },
    {
      heading: 'Elevate Your Brand Image',
      p1: 'Standing out is essential. As a presentation design agency, mprez creates original, high impact presentations that reflect your brand’s personality and unique values.',
      p2: 'Through creative design solutions and constant monitoring of design trends, we craft effective communication materials that leave a lasting impression and strengthen audience engagement.',
      cta: 'Stand out'
    },
    {
      heading: 'Save Time',
      p1: 'Stop spending hours trying to build the perfect deck. As a PowerPoint agency, mprez turns your ideas into professional, polished, high impact presentations aligned with presentation best practices.',
      p2: 'Our team combines content strategy and creative design solutions to enhance presentation effectiveness, so you can focus on what you do best while we handle the rest.',
      cta: 'How Much Is PowerPoint Really Costing You?'
    },
    {
      heading: 'Be Confident During Your Presentations',
      p1: 'Make high-stakes presentations a moment of clarity and impact - not stress. As a presentation design agency, we support you with expert guidance to ensure effective communication and strong audience engagement on the big day.',
      p2: 'Our art directors, editorial consultants, and project managers deliver functional, high impact presentations built on presentation best practices. And if you want to go further, our PowerPoint training programs help your teams strengthen presentation effectiveness and master strategic visual storytelling.',
      cta: 'Discover PowerPoint training'
    }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative bg-[#050814] h-auto md:h-[400vh]"
    >
      {/* DESKTOP VIEW */}
      <div className="hidden md:flex sticky top-0 h-screen w-full flex-row items-stretch overflow-hidden px-[clamp(40px,5vw,80px)]">
        
        {/* LEFT COLUMN - IMAGE MOSAIC */}
        <div className="w-1/2 h-full relative overflow-hidden rounded-[20px] my-auto self-center bg-black">
          <div 
            className="absolute inset-[-60%_-30%] w-[160%] h-[220%] flex flex-col gap-[16px] justify-center"
            style={{ transform: 'rotate(-12deg)' }}
          >
            <Row images={ROW_1_IMAGES} progress={scrollYProgress} direction="left" />
            <Row images={ROW_2_IMAGES} progress={scrollYProgress} direction="right" />
            <Row images={ROW_1_IMAGES} progress={scrollYProgress} direction="left" />
          </div>
        </div>

        {/* CENTER PROGRESS LINE */}
        <div className="flex w-[2px] self-stretch mx-12 my-[80px] bg-[#1a1d2d] relative flex-shrink-0">
          <motion.div 
            style={{ height: lineProgress }}
            className="absolute top-0 left-0 w-full bg-[#00d4aa]"
          />
        </div>

        {/* RIGHT COLUMN - SLIDING TEXT PANELS */}
        <div className="w-1/2 h-screen overflow-hidden relative">
          <motion.div 
            style={{ y: panelsY, willChange: 'transform' }}
            className="flex flex-col"
          >
            {panels.map((panel, i) => (
              <motion.div 
                key={i} 
                style={{ opacity: panelOpacities[i] }}
                className="h-screen flex flex-col justify-center pl-10 pr-5"
              >
                <h3 className="text-white font-sans font-medium text-[36px] leading-[1.2] mb-6">
                  {panel.heading}
                </h3>
                <p className="text-[#a1a1aa] text-[16px] font-sans leading-[1.6] mb-4 max-w-[500px]">
                  {panel.p1}
                </p>
                <p className="text-[#a1a1aa] text-[16px] font-sans leading-[1.6] max-w-[500px]">
                  {panel.p2}
                </p>
                <div className="mt-8 flex items-center gap-4 group cursor-pointer w-fit">
                  <span className="text-white font-sans font-medium text-[14px] uppercase tracking-wider">
                    {panel.cta}
                  </span>
                  <div className="w-[40px] h-[40px] rounded-full bg-[#1a1d2d] flex items-center justify-center text-white group-hover:bg-[#2a2d3d] transition-colors">
                    <ArrowRight size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="flex flex-col md:hidden w-full px-6 py-20 gap-16">
        
        {/* MOBILE IMAGE MOSAIC */}
        <div className="w-full h-[320px] relative overflow-hidden rounded-[20px] bg-black flex-shrink-0">
          <div 
            className="absolute inset-[-60%_-30%] w-[160%] h-[220%] flex flex-col gap-[12px] justify-center"
            style={{ transform: 'rotate(-12deg)' }}
          >
            <Row images={ROW_1_IMAGES} progress={scrollYProgress} direction="left" />
            <Row images={ROW_2_IMAGES} progress={scrollYProgress} direction="right" />
            <Row images={ROW_1_IMAGES} progress={scrollYProgress} direction="left" />
          </div>
        </div>

        {/* MOBILE TEXT PANELS (NO SLIDING OR STICKY) */}
        <div className="flex flex-col gap-16">
          {panels.map((panel, i) => (
            <div key={i} className="flex flex-col">
              <h3 className="text-white font-sans font-medium text-[28px] leading-[1.2] mb-5">
                {panel.heading}
              </h3>
              <p className="text-[#a1a1aa] text-[16px] font-sans leading-[1.6] mb-4">
                {panel.p1}
              </p>
              <p className="text-[#a1a1aa] text-[16px] font-sans leading-[1.6]">
                {panel.p2}
              </p>
              <div className="mt-8 flex items-center gap-4 group cursor-pointer w-fit">
                <span className="text-white font-sans font-medium text-[14px] uppercase tracking-wider">
                  {panel.cta}
                </span>
                <div className="w-[40px] h-[40px] rounded-full bg-[#1a1d2d] flex items-center justify-center text-white transition-colors">
                  <ArrowRight size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
