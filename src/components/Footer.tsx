'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0d14] pt-32 pb-12 px-[clamp(24px,5vw,80px)] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-24">
          {/* Logo & Info */}
          <div className="col-span-2 lg:col-span-1">
            <div className="text-white font-inter font-black text-[28px] tracking-tighter mb-8">
              deckky<span className="text-[#c5f135]">.</span>
            </div>
            <div className="text-white/40 text-[14px] leading-relaxed space-y-2">
              <p>+33 1 88 27 35 88</p>
              <p>contact@deckky.fr</p>
              <p>4 Impasse Margaux, <br />33300 Bordeaux</p>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-white font-inter font-bold text-[14px] uppercase tracking-widest mb-8">The presentation</h4>
            <ul className="space-y-4 text-white/40 text-[14px]">
              <li><a href="#" className="hover:text-white transition-colors">Commercial</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Internal communication</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Template</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Strategy and finance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Investors</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Event</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-white font-inter font-bold text-[14px] uppercase tracking-widest mb-8">Complementary services</h4>
            <ul className="space-y-4 text-white/40 text-[14px]">
              <li><a href="#" className="hover:text-white transition-colors">Editorial board</a></li>
              <li><a href="#" className="hover:text-white transition-colors">PowerPoint training</a></li>
            </ul>
          </div>

          {/* Links 3 */}
          <div>
            <h4 className="text-white font-inter font-bold text-[14px] uppercase tracking-widest mb-8">PowerPoint agency</h4>
            <ul className="space-y-4 text-white/40 text-[14px]">
              <li><a href="#" className="hover:text-white transition-colors">Lyon</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lille</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bordeaux</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Who are we?</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Join us</a></li>
            </ul>
          </div>

          {/* Language */}
          <div>
            <h4 className="text-white font-inter font-bold text-[14px] uppercase tracking-widest mb-8">Language</h4>
            <ul className="space-y-4 text-white/40 text-[14px]">
              <li><a href="#" className="hover:text-white transition-colors">Français</a></li>
              <li><a href="#" className="hover:text-white transition-colors font-bold text-white">English</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter & Bottom */}
        <div className="border-t border-white/5 pt-12">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 mb-12">
            <div className="max-w-md">
              <h4 className="text-white font-inter font-bold text-[18px] uppercase mb-4">Sign up for our newsletter</h4>
              <p className="text-white/40 text-[14px]">To receive professional advice to improve your PowerPoint and much more.</p>
            </div>
            <div className="flex w-full lg:w-auto gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white focus:outline-none focus:border-[#c5f135] flex-grow lg:w-[300px]"
              />
              <button className="bg-[#4f46e5] text-white px-8 py-3 rounded-full font-inter font-bold text-[12px] uppercase tracking-widest hover:bg-[#4338ca] transition-colors">
                Sign up now!
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-white/20 text-[12px] uppercase tracking-widest">
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Legal information</a>
              <a href="#" className="hover:text-white transition-colors">Confidentiality policy</a>
              <a href="#" className="hover:text-white transition-colors">Your privacy choices</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
            <div>© 2026 Deckky. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
