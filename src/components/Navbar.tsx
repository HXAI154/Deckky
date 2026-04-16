import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const presentationServices = [
  { name: 'Commercial', path: '/powerpoint-presentation/sales-deck', image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d5824d6e5a3df8c7026306_mprez_Dotemu%20(3).webp' },
  { name: 'Internal communication', path: '/powerpoint-presentation/internal-communication', image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/676e863eb047f5c6ba834056_mp_safran.avif' },
  { name: 'Template', path: '/powerpoint-presentation/template', image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/676e854ca1f93eca621e2ad2_mprez_Biotherm.webp' },
  { name: 'Strategy and finance', path: '/powerpoint-presentation/strategy-and-finance', image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/66d5824d6e5a3df8c7026354_mprez_lego%20(16).avif' },
  { name: 'Investors', path: '/powerpoint-presentation/pitch-deck-investors', image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/676e86a0822f9c8308e4259c_mprez_vitality.webp' },
  { name: 'Event', path: '/powerpoint-presentation/conference-presentation', image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/695be2cc987082151a2db90a_mprez_columbia.avif' },
  { name: 'Corporate', path: '/powerpoint-presentation/corporate', image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/674df2d8de597197bb736ad9_Diapositive6.avif' },
  { name: 'Call for tenders', path: '/powerpoint-presentation/tender-presentation', image: 'https://cdn.prod.website-files.com/66d5824d6e5a3df8c7025890/676e85ada3814d746d9d431d_mprez_caecus.webp' }
];

const complementaryServices = [
  { name: 'Editorial board', path: '/services-complementaires/editorial-board' },
  { name: 'PowerPoint training', path: '/services-complementaires/powerpoint-training' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);
  const [servicesMobileOpen, setServicesMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Services', path: '#', hasChevron: true, isDropdown: true },
    { name: 'Customer cases', path: '/#customer-cases', hasChevron: false },
    { name: 'Agency', path: '/agency', hasChevron: false },
    { name: 'Resources', path: '/#resources', hasChevron: true }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      {/* Background Layer */}
      <div 
        className={`absolute inset-0 transition-all duration-300 ease-in-out border-b ${
          scrolled || servicesHovered || mobileMenuOpen
            ? 'bg-[#050814]/90 backdrop-blur-md border-white/10' 
            : 'bg-transparent border-transparent'
        }`}
      />

      {/* Content Layer */}
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 h-[72px] flex items-center justify-between relative z-50">
        {/* Logo */}
        <Link to="/" className="flex items-center text-white font-barlow font-extrabold text-[28px] tracking-[-0.02em] leading-none">
          deckky
          <sup className="ml-0.5 text-[10px] font-normal opacity-60 align-super">®</sup>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2 h-full">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative h-full flex items-center"
              onMouseEnter={() => link.isDropdown && setServicesHovered(true)}
              onMouseLeave={() => link.isDropdown && setServicesHovered(false)}
            >
              <Link
                to={link.path}
                className="flex items-center gap-1.5 text-[15px] font-medium text-white hover:text-white/80 transition-colors"
              >
                {link.name}
                {link.hasChevron && (
                  <motion.div animate={{ rotate: link.isDropdown && servicesHovered ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={14} className="opacity-70" />
                  </motion.div>
                )}
              </Link>

              {/* Desktop Mega Menu */}
              {link.isDropdown && (
                <AnimatePresence>
                  {servicesHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-[72px] left-1/2 -translate-x-[20%] w-[800px] bg-[#050814] border border-white/10 shadow-2xl z-40 hidden lg:flex rounded-2xl overflow-hidden"
                    >
                      <div className="flex w-full min-h-[400px]">
                        {/* Left Column */}
                        <div className="w-[320px] flex-shrink-0 p-8 flex flex-col">
                          <div className="flex items-center gap-4 mb-6">
                            <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-white">Presentation Design</span>
                            <Link to="/powerpoint-presentations" className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                              <ArrowRight size={12} />
                            </Link>
                          </div>
                          <div className="flex flex-col gap-1">
                            {presentationServices.map((service, idx) => (
                              <Link
                                key={service.name}
                                to={service.path}
                                onMouseEnter={() => setActiveServiceIndex(idx)}
                                className={`pl-4 py-1.5 text-[15px] transition-all border-l-2 ${activeServiceIndex === idx ? 'text-white border-[#c5f135]' : 'text-white/60 border-transparent hover:text-white/80'}`}
                              >
                                {service.name}
                              </Link>
                            ))}
                          </div>

                          <div className="text-[11px] font-bold tracking-[0.1em] uppercase text-white/50 mt-8 mb-4">
                            Complementary Services
                          </div>
                          <div className="flex flex-col gap-1">
                            {complementaryServices.map((service) => (
                              <Link
                                key={service.name}
                                to={service.path}
                                className="pl-4 py-1.5 text-[15px] text-white/60 hover:text-white transition-colors border-l-2 border-transparent"
                              >
                                {service.name}
                              </Link>
                            ))}
                          </div>
                        </div>

                        {/* Right Column (Image) */}
                        <div className="flex-grow relative bg-white/5">
                          <AnimatePresence mode="wait">
                            <motion.img
                              key={activeServiceIndex}
                              src={presentationServices[activeServiceIndex].image}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="absolute inset-0 w-full h-full object-cover"
                              alt=""
                            />
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/contact" className="bg-[#5c3cff] text-white px-6 py-2.5 rounded-full text-[13px] font-semibold tracking-[0.05em] hover:bg-[#6b4dff] transition-colors uppercase">
            Contact
          </Link>
          <div className="flex items-center gap-1 cursor-pointer text-white hover:text-white/80 transition-colors text-[15px] font-medium">
            EN
          </div>
        </div>

        {/* Mobile Right Actions */}
        <div className="flex lg:hidden items-center gap-4">
          <Link to="/contact" className="bg-[#5c3cff] text-white px-5 py-2 rounded-full text-[12px] font-semibold tracking-[0.05em] hover:bg-[#6b4dff] transition-colors uppercase">
            Contact
          </Link>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2 -mr-2 flex flex-col justify-center items-center gap-[5px] w-10 h-10 relative z-50"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X size={24} />
            ) : (
              <>
                <div className="h-[2px] w-6 bg-white rounded-full"></div>
                <div className="h-[2px] w-6 bg-white rounded-full"></div>
                <div className="h-[2px] w-6 bg-white rounded-full"></div>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#050814] z-40 transition-all duration-300 ease-in-out lg:hidden overflow-y-auto ${mobileMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-full'}`}>
        <div className="flex flex-col px-6 pt-[100px] pb-12 min-h-screen">
          {navLinks.map((link) => (
            <div key={link.name} className="flex flex-col border-b border-white/10 last:border-none">
              {link.isDropdown ? (
                <>
                  <button
                    onClick={() => setServicesMobileOpen(!servicesMobileOpen)}
                    className="flex items-center justify-between py-6 text-[22px] font-medium text-white"
                  >
                    {link.name}
                    <motion.div animate={{ rotate: servicesMobileOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={24} className="opacity-70" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {servicesMobileOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden flex flex-col pb-6"
                      >
                        <div className="flex items-center gap-4 mb-4 mt-2">
                          <span className="text-[12px] font-bold tracking-widest uppercase text-white">Presentation Design</span>
                          <Link to="/powerpoint-presentations" onClick={() => setMobileMenuOpen(false)} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                        {presentationServices.map((service) => (
                          <Link
                            key={service.name}
                            to={service.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between py-4 border-b border-white/10 text-[16px] text-white/80 hover:text-white"
                          >
                            {service.name}
                            <ArrowRight size={18} className="opacity-50" />
                          </Link>
                        ))}
                        
                        <div className="text-[12px] font-bold tracking-widest uppercase text-white/50 mt-10 mb-4">
                          Complementary Services
                        </div>
                        {complementaryServices.map((service) => (
                          <Link
                            key={service.name}
                            to={service.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center justify-between py-4 border-b border-white/10 text-[16px] text-white/80 hover:text-white"
                          >
                            {service.name}
                            <ArrowRight size={18} className="opacity-50" />
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-6 text-[22px] font-medium text-white hover:text-[#5c3cff] transition-colors"
                >
                  {link.name}
                  {link.hasChevron && <ChevronDown size={24} className="opacity-70" />}
                </Link>
              )}
            </div>
          ))}
          <div className="mt-8 text-[16px] font-medium text-white/70">
            EN
          </div>
        </div>
      </div>
    </nav>
  );
}
