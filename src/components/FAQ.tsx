'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Why work with a presentation design agency instead of creating your presentation in-house?',
    a: 'A professional presentation goes far beyond visual layout. It requires a clear narrative structure, strong visual consistency, and precise execution.\n\nWorking with a presentation design agency gives you strategic perspective, professional design expertise, and measurable gains in presentation effectiveness. Your teams stay focused on business priorities while specialists handle structure, storytelling, and design.'
  },
  {
    q: 'What types of presentations do you create?',
    a: 'As a presentation design agency, we develop high-impact presentations for all business contexts and audiences:\n\n• Corporate and institutional presentations\n• Sales presentations\n• Investor pitch decks and fundraising presentations\n• Event presentations (conferences, trade shows, webinars)\n• Strategic and financial presentations\n• Tender response\n• Internal presentations (reporting, onboarding, executive committees)\n• Custom presentation templates'
  },
  {
    q: 'Do you only handle design, or do you also support content?',
    a: 'We support the full presentation lifecycle:\n\n• Strategic framing and objective alignment\n• Content creation or restructuring (key messages, structure, tone)\n• Corporate storytelling and visual storytelling\n• Art direction and graphic design\n• Slide animation and technical integration\n\nThis integrated approach ensures stronger audience engagement and effective communication.'
  },
  {
    q: 'What are your production timelines?',
    a: 'Timelines adapt to your needs.\n\nMost projects are delivered within 1 to 4 weeks.\n\nExpress production (under 48 hours) is available when required. A detailed timeline is confirmed at the beginning of each engagement.'
  },
  {
    q: 'What are the key stages of collaboration?',
    a: 'We begin with a kickoff session to understand your business challenges and objectives.\n\nYou are assigned a dedicated project manager throughout the project.\n\nWe then deliver a first version of your presentation, refine it through structured feedback, and finalize a ready-to-use, high-impact presentation in your preferred software.'
  },
  {
    q: 'Why choose a presentation design agency instead of a freelancer?',
    a: 'A presentation design agency combines multiple areas of expertise - storytelling, design, data visualization, animation - coordinated through structured processes.\n\nThis ensures consistent quality, secure workflows (NDA, compliance, version control), and reliable timelines, especially for high-stakes presentations.'
  },
  {
    q: 'How much does a professional presentation cost?',
    a: 'Pricing depends on:\n\n• Number of slides\n• Complexity (content creation, data integration, animations)\n• Delivery timeline\n• Additional services (translation, training, template development)\n\nA typical project includes 20–30 slides and requires 1–2 weeks of collaboration, with an estimated budget between $3,000 and $6,000 (excl. VAT).\n\nA personalized quote is provided after an initial discussion.'
  },
  {
    q: 'Do you offer custom presentation templates?',
    a: 'Yes. We design fully customized templates aligned with your brand guidelines:\n\n• 150+ slide layouts\n• Integration of fonts, colors, icons, and visuals\n• Custom animations and transitions\n• Internal user guide\n\nThese templates ensure branding consistency and long-term presentation effectiveness.'
  },
  {
    q: 'Can you support tender responses?',
    a: 'Yes. We structure and design persuasive tender presentations, from document organization to visual execution.\n\nOur express production capability allows us to meet tight deadlines while maintaining high design standards.'
  },
  {
    q: 'Do you offer training programs?',
    a: 'Yes. We provide professional training sessions, remotely or in person:\n\n• Tool mastery (PowerPoint, Google Slides, Keynote)\n• Presentation design best practices\n• Message structuring and visual storytelling\n• Personalized coaching on real business cases\n\nThese programs help teams improve autonomy and long-term presentation effectiveness.'
  },
  {
    q: 'Where can I see examples of your work?',
    a: 'Our portfolio includes projects across finance, luxury, technology, real estate, and industry.\n\nDue to confidentiality agreements, some projects are shared upon request.'
  },
  {
    q: 'Do you only work with PowerPoint?',
    a: 'As a presentation design agency, we design and deliver presentations on PowerPoint, Google Slides, and Keynote, ensuring seamless integration with your existing tools and processes.'
  },
  {
    q: 'Is my data handled confidentially?',
    a: 'Confidentiality is contractually guaranteed. All materials are securely stored and processed.\n\nAn NDA can be signed prior to any document exchange.'
  },
  {
    q: 'Do I own the final presentation?',
    a: 'Yes. Upon full payment, all deliverables become your property.\n\nEditable source files are provided, with full rights for modification and unlimited use.'
  },
  {
    q: 'Do you work internationally and in multiple languages?',
    a: 'Yes. As a global presentation design agency, we support clients worldwide across Europe, North America, and beyond.\n\nWe work in multiple languages and adapt each presentation to your cultural context, audience expectations, and business environment to ensure effective communication and strong audience engagement.'
  }
];

const AccordionItem: React.FC<{ q: string, a: string, isOpen: boolean, onClick: () => void }> = ({ q, a, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/10">
      <button 
        onClick={onClick}
        className="w-full py-6 flex justify-between items-start text-left group"
      >
        <span className="text-white font-sans font-medium text-[15px] leading-[1.4] pr-8">
          {q}
        </span>
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 text-white mt-1"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="text-[#a1a1aa] text-[14px] leading-[1.6] pb-6 whitespace-pre-wrap">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Split FAQs into 3 columns for desktop
  const col1 = faqs.slice(0, 5);
  const col2 = faqs.slice(5, 10);
  const col3 = faqs.slice(10, 15);

  return (
    <section className="bg-[#050814] py-32 px-[clamp(24px,5vw,80px)]">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-white font-sans font-bold text-[clamp(40px,6vw,80px)] uppercase m-0">FAQS</h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-0">
          {/* Column 1 */}
          <div className="flex flex-col">
            {col1.map((faq, i) => (
              <AccordionItem 
                key={`col1-${i}`}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
          
          {/* Column 2 */}
          <div className="flex flex-col">
            {col2.map((faq, i) => {
              const globalIndex = i + 5;
              return (
                <AccordionItem 
                  key={`col2-${i}`}
                  q={faq.q}
                  a={faq.a}
                  isOpen={openIndex === globalIndex}
                  onClick={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                />
              );
            })}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col">
            {col3.map((faq, i) => {
              const globalIndex = i + 10;
              return (
                <AccordionItem 
                  key={`col3-${i}`}
                  q={faq.q}
                  a={faq.a}
                  isOpen={openIndex === globalIndex}
                  onClick={() => setOpenIndex(openIndex === globalIndex ? null : globalIndex)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
