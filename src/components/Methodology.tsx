'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const tabs = [
  {
    title: '01. The Presentation Design Agency That Understands You',
    desc: 'We analyze your ecosystem to fully understand your business challenges and co-create the storyboard of your future presentation.\n\nAs a PowerPoint agency, we combine corporate storytelling, visual storytelling, and content strategy to build high impact presentations aligned with your objectives and audience engagement strategies.',
    image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66ddb1362c177583f859596d_mprez_lagence_qui_vous_comprend.webp'
  },
  {
    title: '02. Storytelling & content',
    desc: 'Work alongside an editorial consultant to structure your pitch, clarify your key messages, and strengthen your overall presentation effectiveness.\n\nThrough strategic corporate storytelling and visual storytelling, we refine your narrative to ensure effective communication, stronger audience engagement, and alignment with your business objectives.',
    image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66ddb136079776ced502d4f9_mprez_storytelling_color.webp'
  },
  {
    title: '03. Art direction',
    desc: 'We develop a strong creative direction through a selection of key slides that define the visual identity of your project.\n\nThis phase establishes the graphic standards, branding in presentations, and visual communication framework that will guide the entire presentation design process.',
    image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66ddb1366fc2046c11227287_mprez_da.webp'
  },
  {
    title: '04. Production',
    desc: 'The selected creative direction is deployed across every slide of your PowerPoint design or Google Slides deck.\n\nFrom text structuring and custom infographics to data visualization, motion graphics, animations, and interactive elements, every detail is crafted to ensure high impact presentations and strong presentation effectiveness.',
    image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66ddb136c5e6c9bbd1665f53_mprez_declinaison_color.webp'
  },
  {
    title: '05. Support & Training',
    desc: 'We ensure a smooth handover of your presentation materials and support your teams through tailored PowerPoint training and deck delivery training sessions.\n\nFrom storytelling workshops to presentation best practices and industry insights for presentations, our training materials are designed to strengthen long-term presentation effectiveness and internal autonomy.',
    image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66ddb1362c177583f8595979_mprez_support.webp'
  }
];

export default function Methodology() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="bg-[#050814] py-16 lg:py-32 px-[clamp(24px,5vw,80px)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-12 lg:mb-24">
          <span className="text-[#a1a1aa] font-sans text-[12px] uppercase tracking-wider block mb-4 lg:mb-6">
            METHODOLOGY
          </span>
          <h2 className="text-white font-sans font-bold text-[clamp(40px,5vw,64px)] leading-[1.1] uppercase max-w-4xl mx-auto">
            A GREAT IDEA IS GOOD. <br />
            A POWERFUL PRESENTATION IS BETTER.
          </h2>
        </div>

        <div className="grid md:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr] gap-12 lg:gap-24 items-start">
          {/* Left Side - Image */}
          <div className="relative w-full aspect-square md:aspect-square lg:aspect-square rounded-[24px] overflow-hidden static md:sticky lg:sticky md:top-32 lg:top-32 bg-[#050814] z-10 hidden md:block">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeTab}
                src={tabs[activeTab].image}
                alt={tabs[activeTab].title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>
          
          {/* Mobile Image (Visible only on small screens, shown above tabs) */}
          <div className="relative w-full aspect-square rounded-[24px] overflow-hidden bg-[#050814] md:hidden mb-4">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeTab}
                src={tabs[activeTab].image}
                alt={tabs[activeTab].title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>
          
          {/* Right Side - Tabs */}
          <div className="flex flex-col gap-2">
            {tabs.map((tab, i) => {
              const isActive = activeTab === i;
              return (
                <div 
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className="relative pl-6 lg:pl-8 py-4 lg:py-6 cursor-pointer group"
                >
                  {/* Vertical Line Indicator */}
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10">
                    {isActive && (
                      <motion.div 
                        layoutId="activeTabIndicator"
                        className="absolute left-0 top-0 bottom-0 w-full bg-[#c5f135]"
                        initial={false}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </div>

                  <h3 className="text-white font-sans text-[20px] md:text-[24px] lg:text-[28px] transition-colors duration-300">
                    {tab.title}
                  </h3>
                  
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="text-[#a1a1aa] text-[15px] lg:text-[16px] font-sans leading-[1.6] space-y-4 lg:space-y-6">
                          {tab.desc.split('\n\n').map((paragraph, pIdx) => (
                            <p key={pIdx}>{paragraph}</p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
