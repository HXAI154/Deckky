import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Globe, 
  Shield, 
  BarChart3, 
  Link as LinkIcon, 
  CheckCircle2, 
  Users, 
  Lightbulb, 
  Target, 
  ArrowRight,
  Star
} from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number; key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.45, 0.32, 0.9] }}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ subtitle, title }: { subtitle: string; title: string }) => (
  <div className="mb-16">
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-[#6c47ff] font-barlow font-bold text-[14px] uppercase tracking-[0.2em] block mb-4"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-white font-barlow font-black text-[42px] lg:text-[56px] leading-[1.1] uppercase max-w-2xl"
    >
      {title}
    </motion.h2>
  </div>
);

export default function MainContent() {
  return (
    <div className="bg-[#050814] text-white">
      {/* About Section */}
      <section className="py-32 px-[clamp(24px,5vw,60px)] border-t border-white/5">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative rounded-2xl overflow-hidden aspect-video group">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop" 
                alt="Our Team" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-transparent to-transparent opacity-60" />
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="max-w-xl">
              <h3 className="text-white font-barlow font-black text-[32px] uppercase mb-6">
                Who is Deckky?
              </h3>
              <p className="text-white/70 text-[18px] leading-relaxed mb-8">
                Deckky is a presentation design agency that specializes in helping businesses improve their visual communication. Our team of experts has years of experience in high-impact decks, brand identity, and visual storytelling.
              </p>
              <p className="text-white/70 text-[18px] leading-relaxed">
                We are passionate about helping our clients succeed and we take pride in delivering high-quality work that drives real business growth.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 px-[clamp(24px,5vw,60px)] bg-[#080a16]">
        <SectionTitle subtitle="OUR SERVICES" title="What we offer for your business" />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <LinkIcon />, title: "Link Building & Outreach", desc: "We optimize your website's content & structure to make more search engine friendly." },
            { icon: <Shield />, title: "Network Security", desc: "Ensuring your digital assets are protected while maintaining optimal performance." },
            { icon: <BarChart3 />, title: "SEO Audits & Strategy", desc: "In-depth analysis and data-driven roadmaps to dominate search rankings." },
            { icon: <Search />, title: "On-page SEO Optimization", desc: "Fine-tuning every element of your site for maximum visibility and relevance." }
          ].map((service, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-[#6c47ff]/30 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#6c47ff]/10 flex items-center justify-center text-[#6c47ff] mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h4 className="text-white font-barlow font-bold text-[20px] uppercase mb-4">{service.title}</h4>
                <p className="text-white/50 text-[14px] leading-relaxed">{service.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-[clamp(24px,5vw,60px)]">
        <div className="grid lg:grid-cols-2 gap-24">
          <FadeIn>
            <SectionTitle subtitle="WHY CHOOSE US" title="We provide better services for your business" />
            <div className="space-y-12">
              {[
                { title: "Experience and Expertise", desc: "We have years of experience and experts in SEO services who are dedicated to providing you with top-notch service." },
                { title: "Customized Solutions", desc: "We understand that every client is unique, which is why we offer customized solutions tailored to your specific needs." },
                { title: "Trust and Reliability", desc: "We take pride in being a trusted and reliable partner for our clients. You can count on us to deliver on our promises." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6c47ff] flex items-center justify-center mt-1">
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                  <div>
                    <h5 className="text-white font-barlow font-bold text-[20px] uppercase mb-2">{item.title}</h5>
                    <p className="text-white/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Users />, title: "Collaboration", desc: "Working closely with clients to understand their needs." },
                { icon: <Target />, title: "Results-Driven", desc: "Focused on delivering results and helping goals." },
                { icon: <Lightbulb />, title: "Innovation", desc: "Staying up-to-date with latest trends and tech." },
                { icon: <Globe />, title: "Transparency", desc: "Clear communication and honest reporting." }
              ].map((value, i) => (
                <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/5">
                  <div className="text-[#6c47ff] mb-4">{value.icon}</div>
                  <h6 className="text-white font-barlow font-bold text-[16px] uppercase mb-2">{value.title}</h6>
                  <p className="text-white/40 text-[12px] leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-[clamp(24px,5vw,60px)] bg-[#6c47ff]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { val: "100%", label: "Client Satisfaction" },
            { val: "200+", label: "SEO Campaigns" },
            { val: "50%", label: "Organic Traffic" },
            { val: "24/7", label: "Customer Support" }
          ].map((stat, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center">
                <div className="text-white font-barlow font-black text-[48px] lg:text-[64px] leading-none mb-2">
                  {stat.val}
                </div>
                <div className="text-white/70 font-barlow font-bold text-[14px] uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Work Process */}
      <section className="py-32 px-[clamp(24px,5vw,60px)] bg-[#080a16]">
        <div className="text-center mb-20">
          <SectionTitle subtitle="WORK PROCESS" title="How to Get Started" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2 z-0" />
          {[
            { step: "01", title: "Strategy", desc: "Based on insights, we develop a comprehensive SEO strategy tailored to your business." },
            { step: "02", title: "Implementation", desc: "Our team executes the plan, leveraging the latest technology and tools." },
            { step: "03", title: "Analysis", desc: "We conduct in-depth analysis & track every key performance indicator." },
            { step: "04", title: "Reporting", desc: "We provide regular, transparent reports detailing the results achieved." }
          ].map((process, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-full bg-[#6c47ff] text-white font-barlow font-black text-[24px] flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(108,71,255,0.3)]">
                  {process.step}
                </div>
                <h4 className="text-white font-barlow font-bold text-[22px] uppercase mb-4">{process.title}</h4>
                <p className="text-white/50 text-[14px] leading-relaxed max-w-[240px] mx-auto">{process.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-32 px-[clamp(24px,5vw,60px)]">
        <SectionTitle subtitle="FEATURED PROJECTS" title="Our Case Studies" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { id: "19", client: "Verona Style", service: "Search Engine Optimization" },
            { id: "20", client: "Cover Blossom Field", service: "PPC Advertising" },
            { id: "22", client: "Candy Accessories", service: "Social Media Marketing" },
            { id: "18", client: "Drip Street Fashion", service: "Network Security" },
            { id: "1", client: "Streamline Solutions", service: "SEO Audits" },
            { id: "2", client: "Bold Ventures Inc.", service: "Local SEO" }
          ].map((project, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="group cursor-pointer">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={`https://picsum.photos/seed/project${project.id}/800/600`} 
                    alt={project.client} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white text-[#6c47ff] flex items-center justify-center">
                      <ArrowRight size={24} />
                    </div>
                  </div>
                </div>
                <div className="text-white/40 text-[12px] uppercase tracking-widest mb-2">Client: {project.client}</div>
                <h4 className="text-white font-barlow font-bold text-[20px] uppercase group-hover:text-[#6c47ff] transition-colors">
                  {project.service}
                </h4>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Work Skills */}
      <section className="py-32 px-[clamp(24px,5vw,60px)] bg-[#080a16]">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <FadeIn>
            <SectionTitle subtitle="WORK SKILLS" title="Pay for Qualified Traffic" />
            <div className="space-y-10">
              {[
                { label: "On-page optimization", val: 90, desc: "Optimizing content, meta tags, and images for search engines." },
                { label: "Technical SEO", val: 85, desc: "Fixing technical issues that hinder search engine crawlers." },
                { label: "SEO Analysis", val: 79, desc: "Tracking traffic and engagement metrics to guide strategies." }
              ].map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between items-end mb-3">
                    <span className="text-white font-barlow font-bold text-[18px] uppercase">{skill.label}</span>
                    <span className="text-[#6c47ff] font-barlow font-black text-[24px]">{skill.val}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden mb-3">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.val}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-[#6c47ff]"
                    />
                  </div>
                  <p className="text-white/40 text-[13px] leading-relaxed">{skill.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="relative rounded-2xl overflow-hidden aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop" 
                alt="Data Analysis" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#6c47ff]/20 mix-blend-overlay" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-[clamp(24px,5vw,60px)]">
        <div className="text-center mb-20">
          <SectionTitle subtitle="TESTIMONIALS" title="What Our Clients Say" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Johannes Times", role: "CEO of REx Company", text: "Deckky helped us improve our presentation impact and we saw a significant increase in audience engagement. They are great to work with and I highly recommend their services." },
            { name: "Mike Johnson", role: "Owner of DEF Corp.", text: "Deckky has been an invaluable partner for our business. Their design expertise and personalized approach have helped us achieve our goals and reach new heights." },
            { name: "Jenna Waterloo", role: "Marketing Director at Serra Inc.", text: "Deckky has been instrumental in helping us improve our brand image and drive more leads to our website. Their team is knowledgeable and responsive." }
          ].map((testimonial, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="p-10 rounded-2xl bg-white/5 border border-white/5 relative">
                <div className="flex gap-1 text-[#fbbf24] mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-white/80 text-[16px] leading-relaxed italic mb-8">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${testimonial.name}`} alt={testimonial.name} />
                  </div>
                  <div>
                    <div className="text-white font-barlow font-bold text-[16px] uppercase">{testimonial.name}</div>
                    <div className="text-white/40 text-[12px]">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-[clamp(24px,5vw,60px)] bg-[#080a16]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <SectionTitle subtitle="GET IN TOUCH" title="Fill the form to contact us" />
          </div>
          <FadeIn>
            <form className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-white/60 text-[12px] uppercase tracking-widest ml-4">Name</label>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#6c47ff] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-white/60 text-[12px] uppercase tracking-widest ml-4">Email</label>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#6c47ff] transition-colors"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-white/60 text-[12px] uppercase tracking-widest ml-4">Message</label>
                <textarea 
                  rows={6} 
                  placeholder="Your Message" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#6c47ff] transition-colors resize-none"
                ></textarea>
              </div>
              <div className="md:col-span-2">
                <button className="w-full bg-[#6c47ff] text-white py-5 rounded-2xl font-barlow font-black text-[18px] uppercase tracking-widest hover:brightness-110 transition-all">
                  Submit Message
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-[clamp(24px,5vw,60px)] border-t border-white/5 text-center">
        <div className="text-white/30 text-[12px] uppercase tracking-[0.3em]">
          © 2024 Deckky Agency. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
