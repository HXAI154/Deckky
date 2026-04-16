import React from 'react';
import { motion } from 'motion/react';

export default function AgencyCore() {
  return (
    <section className="w-full bg-[#050814] py-24 md:py-32">
      <div className="max-w-[1400px] mx-auto px-[clamp(24px,5vw,80px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16 md:gap-y-32 items-center">
          
          {/* Row 1 */}
          <div className="flex flex-col justify-center order-1">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-white font-barlow font-black text-[clamp(40px,4.5vw,64px)] uppercase leading-[1.05] tracking-[-0.01em] max-w-[600px]"
            >
              At the core of Deckky: presentations built to win deals and decisions
            </motion.h2>
          </div>
          <div className="flex justify-end order-2">
            <motion.img 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d8996e36faf87a5ac9b989_431d24170632fa1155c475536a10382b_mprez_lorie_viktor.avif" 
              alt="Team member working" 
              className="w-full max-w-[380px] rounded-[32px] object-cover aspect-[3/4]" 
            />
          </div>

          {/* Row 2 */}
          <div className="flex justify-start order-4 md:order-3">
            <motion.img 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66f180c021daa0f8b3bd35a6_bd69d2145a8d462e7637ae088e9f31ea_mprez_viktor_lea.avif" 
              alt="Team collaborating" 
              className="w-full max-w-[480px] rounded-[32px] object-cover aspect-[4/5]" 
            />
          </div>
          <div className="flex flex-col justify-center order-3 md:order-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-[420px]"
            >
              <h3 className="text-white font-sans text-[28px] md:text-[32px] font-medium mb-6 leading-[1.2]">
                Design without strategy is decoration
              </h3>
              <p className="text-[#a1a1aa] font-sans text-base md:text-[18px] leading-[1.6]">
                Most presentations look good but fail to communicate.
                <br /><br />
                We fix the structure, sharpen the message, and design slides that actually support decisions—not distract from them.
              </p>
            </motion.div>
          </div>

          {/* Row 3 */}
          <div className="flex flex-col justify-center order-5 md:pl-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-[420px]"
            >
              <h3 className="text-white font-sans text-[28px] md:text-[32px] font-medium mb-6 leading-[1.2]">
                Collaboration that moves fast
              </h3>
              <p className="text-[#a1a1aa] font-sans text-base md:text-[18px] leading-[1.6]">
                You don’t need endless revisions—you need clarity.
                <br /><br />
                We work closely with you to get to the point quickly, refine what matters, and deliver a deck that’s ready to perform.
              </p>
            </motion.div>
          </div>
          <div className="flex justify-end order-6">
            <motion.img 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/66d5824d6e5a3df8c7025c96_ff5ecf86e55787881cebfa7e17bc70f9_teambuilding.avif" 
              alt="Team meeting" 
              className="w-full max-w-[520px] rounded-[32px] object-cover aspect-[4/5]" 
            />
          </div>

        </div>
      </div>
    </section>
  );
}
