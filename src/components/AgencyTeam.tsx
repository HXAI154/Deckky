import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const TEAM = [
  { name: "Antoine", role: "Directeur associé", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c10f53ed17c1adfbd9b060_mprez_ANTOINE.avif" },
  { name: "Arnaud", role: "Directeur associé", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c10f50d0a90ac9efc939b8_mprez_ARNAUD.avif" },
  { name: "Iovan", role: "Key Account Manager", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c10f49ffcc49c16676c13b_mprez_IOVAN.avif" },
  { name: "Léa", role: "Head of Design", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c10f1c2ddb6a7bb869c3b6_mprez_LEA.avif" },
  { name: "Viktor", role: "Web Designer", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c10f22ce707ffd38bf0b41_mprez_VIKTOR.avif" },
  { name: "Anne-Laure", role: "Designer", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c10f2aee25a6b97b600f01_mprez_AL.avif" },
  { name: "Isabela", role: "Account Manager", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c10ed27dc6c3507771b69c_ISA.avif" },
  { name: "Matthieu", role: "Designer & IA Expert", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c10f427313ff3a7da932b5_mprez_MATTHIEU.avif" },
  { name: "Lorraiyne", role: "Designer", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c111122b5c0718bbf6f3e3_mprez_LOLY.avif" },
  { name: "Marlon", role: "Designer", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c1112b241e4256721e7ec3_mprez_MARLON.avif" },
  { name: "Romain", role: "New Business Manager", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c1113e2e2bffd9030c1c66_mprez_ROMAIN.avif" },
  { name: "Romulo", role: "Lead Designer", image: "https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/69c1115242137e5609931719_mprez_ROMULO.avif" }
];

export default function AgencyTeam() {
  return (
    <section className="w-full bg-[#050814] py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-[clamp(24px,5vw,80px)]">
        
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-barlow font-black text-white text-[clamp(36px,4.5vw,56px)] uppercase leading-[1.05] tracking-[-0.01em] max-w-[600px]">
              DECKKY IS A COMPLETE DREAM TEAM AT THE SERVICE OF YOUR PRESENTATIONS
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-end"
          >
            <p className="text-[#a1a1aa] font-sans text-base md:text-[18px] leading-[1.6] max-w-[500px]">
              Behind each presentation, a team of consultants and creatives from the best backgrounds, ready to take on your challenges with passion. Discover our team.
            </p>
          </motion.div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {TEAM.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-[#12141d] rounded-[24px] overflow-hidden flex flex-col group"
            >
              <div className="w-full aspect-[4/5] overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col">
                <h3 className="text-white font-sans text-[24px] md:text-[28px] font-medium mb-1">
                  {member.name}
                </h3>
                <p className="text-[#e3fc9b] font-sans text-[14px] md:text-[15px]">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Join Us Card */}
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: TEAM.length * 0.05 }}
            className="bg-[#e3fc9b] rounded-[24px] p-8 md:p-10 flex flex-col justify-between group hover:brightness-105 transition-all cursor-pointer min-h-[300px]"
          >
            <div>
              <img 
                src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/67782c272995b1f6981276c1_mprez_wtj.svg" 
                alt="Welcome to the jungle" 
                className="h-8 mb-12"
              />
              <h3 className="text-black font-barlow font-bold text-[32px] md:text-[40px] leading-[1.1] mb-4">
                Creative talent?
              </h3>
              <p className="text-black/80 font-sans text-[16px] md:text-[18px] leading-[1.4] max-w-[200px]">
                Join a professional adventure that makes sense (and dog).
              </p>
            </div>
            
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white self-end group-hover:scale-110 transition-transform">
              <ArrowUpRight size={20} strokeWidth={2.5} />
            </div>
          </motion.a>

        </div>
      </div>
    </section>
  );
}
