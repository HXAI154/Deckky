import React from 'react';
import { motion } from 'motion/react';

const AnimatedLine = ({ text, color = 'white', delay = 0 }: { text: string; color?: string; delay?: number }) => {
  const words = text.split(' ');
  return (
    <div className="flex flex-wrap">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 60, skewY: 3 }}
          whileInView={{ opacity: 1, y: 0, skewY: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
            delay: delay + (i * 0.08)
          }}
          className="inline-block mr-[0.25em] whitespace-nowrap"
          style={{ color }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

export default function ImpactSection() {
  return (
    <section 
      className="w-full min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0f2929]"
      style={{
        padding: '120px clamp(20px, 5vw, 60px)'
      }}
    >
      <div className="relative w-full max-w-[1400px] flex justify-center">
        {/* Relative container for text and mascot to ensure precise positioning */}
        <div className="relative inline-block">
          {/* Main Text Block */}
          <div 
            className="relative z-10 font-barlow font-black leading-[0.85] tracking-[-0.02em] uppercase flex flex-col items-start"
            style={{ fontSize: 'clamp(40px, 8vw, 140px)' }}
          >
            <div className="pl-0">
              <AnimatedLine text="BRINGING BACK" color="white" delay={0} />
            </div>
            <div className="pl-[1.2em]">
              <AnimatedLine text="IMPACT → TO YOUR" color="#d2f372" delay={0.2} />
            </div>
            <div className="pl-[3.5em]">
              <AnimatedLine text="PRESENTATIONS" color="white" delay={0.4} />
            </div>
          </div>

          {/* Mascot positioned relative to the entire text block */}
          <div className="absolute left-[0.2em] bottom-[-2.5em] w-[10em] hidden sm:block z-20 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            >
              <img 
                src="/Gemini_Generated_Image_2aqpqp2aqpqp2aqp-removebg-preview.png" 
                alt="Deckky mascot" 
                className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>

        {/* Mobile Mascot */}
        <div className="sm:hidden mt-16 w-[250px] absolute bottom-10">
          <img 
            src="/Gemini_Generated_Image_2aqpqp2aqpqp2aqp-removebg-preview.png" 
            alt="Deckky mascot" 
            className="w-full h-auto"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
