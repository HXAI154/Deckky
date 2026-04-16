'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: 'Commercial',
    desc: 'Turn your business opportunities into revenue. Our presentations are designed to grab attention, highlight the benefits of your products or services, and move prospects down the sales funnel. An essential tool for your sales team.',
    icon: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d86049b1723a5e81d71306_mprez_commercial.svg',
    link: '#'
  },
  {
    title: 'Internal communication',
    desc: 'Rally your teams around a clear, inspiring message aligned with your strategy. Whether you\'re sharing goals, announcing major changes, or guiding a transformation, we help you design engaging, educational materials that reflect your identity. A powerful tool to strengthen company culture and boost alignment.',
    icon: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d860586a207bf466fe592a_mprez_com-interne.svg',
    link: '#'
  },
  {
    title: 'Template',
    desc: 'To help your teams save time, we create custom templates that are easy to use and tailored to your needs. Brand integration, typography choices, slide layouts, custom icons — your teams get a ready-to-use tool, fully aligned with your visual identity, to boost efficiency.',
    icon: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d85d1aa4e2315d1ece78be_mprez_template.svg',
    link: '#'
  },
  {
    title: 'Strategy and finance',
    desc: 'Because numbers alone aren\'t enough to convince, we turn them into clear, visual stories. Whether it\'s for executive committees, activity reports, or financial reporting, we make your data easier to understand with clear hierarchy, relevant infographics, and impactful layouts.',
    icon: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d860398578f69e2042fadf_mprez_strategie.svg',
    link: '#'
  },
  {
    title: 'Investors',
    desc: 'From a PowerPoint deck to a successful fundraising round, it\'s just one step — and we help you take it with slides designed to convince. From seed to Series A, B, or C, every slide is crafted to showcase your story, highlight your business\'s scalability, and build investor confidence. Perfect for roadshows, fundraising rounds, and due diligence sessions.',
    icon: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d86050170574aa12bf9071_mprez_investisseur.svg',
    link: '#'
  },
  {
    title: 'Event',
    desc: 'Webinars, keynotes, conferences, trade shows... We craft spectacular, high-energy decks tailored for public speaking. Every slide is designed to support your message without overwhelming it — helping you stand out from the crowd.',
    icon: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d86041c339c3d140f5cffb_mprez_event.svg',
    link: '#'
  },
  {
    title: 'Corporate',
    desc: 'Showcase your company\'s DNA with professional, cohesive, and impactful presentations. We highlight your expertise, achievements, and ambitions — all while staying true to your brand guidelines. Perfect for leadership meetings, strategic committees, annual reviews, or onboarding presentations.',
    icon: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d8602ec3a7279ebdf7700b_mprez_corporate.svg',
    link: '#'
  },
  {
    title: 'Call for tenders',
    desc: 'In competitive contexts, every detail matters. We help you clarify your argument structure, highlight your unique strengths, and meet all formal requirements — even under tight deadlines. The result: a more professional, clearer, and more persuasive proposal.',
    icon: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d8605f17069b7fe1dc70b9_mprez_ao.svg',
    link: '#'
  }
];

export default function AudienceGrid() {
  return (
    <section className="bg-[#050814] py-24 px-[clamp(24px,5vw,80px)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 mb-24">
          <div>
            <span className="text-[#a1a1aa] font-sans text-[12px] uppercase tracking-wider block mb-6">
              OUR SERVICES
            </span>
            <h2 className="text-white font-sans font-bold text-[clamp(40px,5vw,64px)] leading-[1] uppercase">
              A PRESENTATION FOR <br /> EVERY AUDIENCE
            </h2>
          </div>
          <div className="lg:pt-[44px]">
            <p className="text-[#a1a1aa] text-[18px] font-sans leading-[1.6] max-w-[600px]">
              Our presentation design agency brings together experts in storytelling and design who translate your strategic challenges into high impact presentations tailored to each audience.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {services.map((service, i) => (
            <div 
              key={i} 
              className="flex flex-col group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-8 relative">
                <div className="w-[80px] h-[80px] md:w-[100px] md:h-[100px]">
                  <img 
                    src={service.icon} 
                    alt={service.title} 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="w-[40px] h-[40px] rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-white/5 transition-colors">
                  <ArrowUpRight size={18} />
                </div>
              </div>
              <h3 className="text-white font-sans text-[24px] mb-4">
                {service.title}
              </h3>
              <p className="text-[#a1a1aa] text-[15px] font-sans leading-[1.6]">
                {service.desc}
              </p>
            </div>
          ))}
          
          {/* CTA Card */}
          <div className="bg-[#6b46c1] p-10 flex flex-col justify-between relative overflow-hidden group rounded-[20px] cursor-pointer">
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="w-[80px] h-[80px] md:w-[100px] md:h-[100px]">
                <img 
                  src="https://cdn.prod.website-files.com/66d5824d6e5a3df8c702588e/67fe75568d4c93fab9c2c0cf_mprez_love_msg.svg" 
                  alt="Contact" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-[40px] h-[40px] rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white/10 transition-colors">
                <ArrowUpRight size={18} />
              </div>
            </div>
            <div className="relative z-10">
              <h3 className="text-white font-sans font-bold text-[24px] mb-4">
                We shape it, <br /> you make it happen!
              </h3>
              <p className="text-white/90 text-[15px] font-sans leading-[1.6]">
                Tell us more about your PowerPoint project by filling out our contact form!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
