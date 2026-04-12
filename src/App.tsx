/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, MessageCircle, Check, ArrowRight, 
  Smartphone, Zap, Search, Globe, Palette, 
  FileText, Stethoscope, Scissors, GraduationCap, 
  Utensils, PartyPopper, Store, ShieldCheck,
  ChevronUp, Phone, Mail, MapPin, ExternalLink
} from 'lucide-react';

// --- Constants ---
const WHATSAPP_NUMBER = "919074865029"; // REPLACE: your WhatsApp number
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const NAV_LINKS = [
  { name: 'Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'Process', href: '#process' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full h-16 z-[1000] transition-all duration-300 border-b ${scrolled ? 'bg-cream/92 backdrop-blur-md border-border' : 'bg-transparent border-transparent'}`}>
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        <a href="#" className="font-fraunces font-bold text-xl text-ink">EldhoWeb</a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-muted hover:text-ink transition-colors">
              {link.name}
            </a>
          ))}
          <div className="w-px h-4 bg-border" />
          <a 
            href={WHATSAPP_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-accent text-white px-5 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <MessageCircle size={16} />
            WhatsApp Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-ink" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 w-full bg-white border-b border-border p-6 flex flex-col gap-4 md:hidden"
          >
            {NAV_LINKS.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-ink py-2"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-accent text-white px-6 py-3 rounded-md text-center font-medium mt-2"
            >
              WhatsApp Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="min-h-screen bg-cream flex items-center pt-16 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto w-full py-20">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-accent-light border border-accent/20 rounded-full px-4 py-1.5 mb-8"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-success pulse-green" />
          <span className="text-xs font-medium text-accent">Based in Kazhakkoottam, Trivandrum · Available now</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-fraunces font-black text-ink leading-[1.05] tracking-tight mb-8"
          style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}
        >
          Websites that make your <br />
          local business <br />
          look <span className="text-accent">world-class.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-muted leading-relaxed max-w-xl mb-10"
        >
          I build premium websites for dental clinics, salons, and local businesses across Thiruvananthapuram. Starting ₹20,000. Pay only when you're completely satisfied.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="inline-flex items-center gap-4 bg-white border border-[#BBF7D0] rounded-lg p-4 mb-12 pulse-once"
        >
          <div className="w-6 h-6 rounded-full bg-success text-white flex items-center justify-center text-[10px] font-bold">
            <Check size={12} strokeWidth={4} />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Zero risk guarantee</p>
            <p className="text-xs text-muted">You pay only after you're 100% satisfied</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap gap-4 mb-16"
        >
          <a href="#work" className="bg-ink text-white px-8 py-3.5 rounded-md font-semibold hover:opacity-85 transition-opacity flex items-center gap-2">
            See My Work <ArrowRight size={18} />
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="border-1.5 border-border text-ink px-8 py-3.5 rounded-md font-medium hover:border-ink transition-colors flex items-center gap-2">
            📱 WhatsApp Me
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="pt-8 border-t border-border flex flex-wrap gap-10"
        >
          <div className="flex flex-col">
            <span className="font-fraunces font-bold text-2xl text-ink">₹20,000</span>
            <span className="text-xs text-muted">Starting price</span>
          </div>
          <div className="flex flex-col">
            <span className="font-fraunces font-bold text-2xl text-ink">48hrs</span>
            <span className="text-xs text-muted">Typical delivery</span>
          </div>
          <div className="flex flex-col">
            <span className="font-fraunces font-bold text-2xl text-ink">100%</span>
            <span className="text-xs text-muted">Satisfaction guarantee</span>
          </div>
          <div className="flex flex-col">
            <span className="font-fraunces font-bold text-2xl text-success">0₹</span>
            <span className="text-xs text-muted">Advance payment</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      tag: "Dental Clinic",
      name: "Dr Manu Gireesan's Healthy-Dent Dental Clinic",
      location: "Kazhakkoottam, Trivandrum",
      desc: "Complete multispeciality dental clinic website with 14 service cards, WhatsApp booking integration, patient reviews, FAQ section, and Google Maps — built in the clinic's brand colors.",
      link: "https://healthydentblissfulsmiles.pages.dev",
      tags: ["PWA", "WhatsApp Booking", "Mobile First", "SEO Optimised", "14 Services"]
    },
    {
      tag: "Dental Clinic",
      name: "Dr. Vita Multispeciality Dental Clinic & Implant Centre",
      location: "Kazhakkoottam, Trivandrum",
      desc: "Modern energetic website for an implant specialist clinic. Features 10 service cards with individual WhatsApp enquiry per service, geometric design system, and announcement bar.",
      link: "https://drvita.pages.dev",
      tags: ["PWA", "WhatsApp Booking", "Mobile First", "SEO Optimised", "10 Services"]
    }
  ];

  return (
    <section id="work" className="py-32 bg-cream border-t border-border px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase mb-4 block">Selected Work</span>
          <h2 className="font-fraunces font-bold text-ink leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Websites I've built <br /> for local businesses.
          </h2>
          <p className="text-muted max-w-lg">
            Real businesses. Real results. Every site built from scratch, customised to each client.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-border rounded-xl p-8 hover:border-accent transition-colors group"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="bg-accent-light text-accent text-[10px] font-bold px-2.5 py-1 rounded uppercase">{project.tag}</span>
                <span className="bg-[#F0FDF4] text-success border border-[#BBF7D0] text-[10px] font-bold px-2.5 py-1 rounded flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" /> Live
                </span>
              </div>
              
              <h3 className="font-fraunces font-bold text-2xl text-ink mb-2 leading-tight">{project.name}</h3>
              <p className="text-xs text-muted mb-4">{project.location}</p>
              <p className="text-sm text-muted leading-relaxed mb-6">{project.desc}</p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="bg-cream border border-border text-[10px] text-muted px-2.5 py-1 rounded">{tag}</span>
                ))}
              </div>

              <div className="pt-6 border-t border-border flex justify-between items-center">
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-accent text-sm font-semibold flex items-center gap-1 hover:opacity-70 transition-opacity"
                >
                  View Live Site <ArrowRight size={14} />
                </a>
                <span className="text-[10px] text-muted">Built in 48 hours</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-muted">More work coming soon. Currently taking new clients in Trivandrum.</p>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      num: "01",
      title: "Mobile-First Design",
      desc: "Your website works perfectly on every phone, tablet, and desktop. 70% of your customers will visit on mobile — it's built for them first."
    },
    {
      num: "02",
      title: "WhatsApp Booking Integration",
      desc: "Every page has a WhatsApp button that opens a pre-filled message. Customers can book in one tap — no forms, no friction."
    },
    {
      num: "03",
      title: "Google SEO Foundation",
      desc: "Proper meta tags, site structure, and local keywords so your business shows up when people search for your services nearby."
    },
    {
      num: "04",
      title: "Progressive Web App (PWA)",
      desc: "Customers can install your website on their phone like a native app — no App Store needed. Works even without internet."
    },
    {
      num: "05",
      title: "Your Brand, Not a Template",
      desc: "Built using your actual colors, logo, services, and real customer reviews. Every site is designed specifically for your business."
    },
    {
      num: "06",
      title: "Complete Handover",
      desc: "You own everything — domain, files, hosting. Full documentation included. Any developer can maintain it after me."
    }
  ];

  return (
    <section id="services" className="py-32 bg-ink px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-20">
          <div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-white/40 uppercase mb-4 block">What I Build</span>
            <h2 className="font-fraunces font-bold text-white leading-tight mb-8" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Everything your business <br /> needs online.
            </h2>
            <p className="text-white/60 leading-relaxed mb-10">
              A complete, mobile-first website designed specifically for your business — not a template, not a page builder. Built from scratch using your brand colors, your services, and your story.
            </p>
            
            <div className="mt-12">
              <p className="font-fraunces font-bold text-accent text-3xl mb-1">Starting from ₹20,000</p>
              <p className="text-sm text-white/50">Pay only after you're satisfied</p>
            </div>
          </div>

          <div className="flex flex-col">
            {services.map((service, idx) => (
              <div key={idx} className="py-6 border-b border-white/10 flex gap-6 group">
                <span className="font-fraunces font-light italic text-accent text-xl min-w-[32px]">{service.num}</span>
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">{service.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed font-light">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      num: "1",
      title: "I Research Your Business",
      desc: "I look at your Google listing, Instagram, existing site, and competitors. I build a complete picture of your business before writing a single line of code."
    },
    {
      num: "2",
      title: "You See a Demo First",
      desc: "I build a working demo website using your actual information and brand. You see the complete site before any commitment or payment."
    },
    {
      num: "3",
      title: "We Refine Together",
      desc: "Tell me what you'd like changed — content, colors, sections, anything. Two rounds of revisions included. We keep going until you love it."
    },
    {
      num: "4",
      title: "Pay. Go Live. Done.",
      desc: "Only after you're 100% satisfied do you pay. Then I connect your domain and hand over everything — files, documentation, full ownership."
    }
  ];

  return (
    <section id="process" className="py-32 bg-cream border-t border-border px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase mb-4 block">The Process</span>
          <h2 className="font-fraunces font-bold text-ink leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            From first message <br /> to live website.
          </h2>
          <p className="text-muted">Simple, transparent, zero risk. Here is exactly what happens.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-12 relative mb-20">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <span className="absolute -top-6 -left-4 font-fraunces font-black text-6xl text-accent opacity-15 select-none">{step.num}</span>
              <div className="relative z-10 pt-4">
                <h3 className="font-semibold text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 w-12 border-t border-dashed border-border" />
              )}
            </div>
          ))}
        </div>

        <div className="bg-accent-light border border-accent/15 rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
            <ShieldCheck size={40} />
          </div>
          <div>
            <h3 className="font-fraunces font-bold text-xl text-ink mb-2">Zero advance. Zero risk. Ever.</h3>
            <p className="text-sm text-muted leading-relaxed">
              I don't ask for a single rupee before your website is live and you're completely happy. If you're not satisfied, you don't pay. That's my promise.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Niches = () => {
  const niches = [
    { icon: <Stethoscope size={28} />, title: "Dental Clinics", desc: "Your patients search Google before booking. A professional website builds trust before they walk in." },
    { icon: <Scissors size={28} />, title: "Salons & Spas", desc: "Show your work, list your services, let customers book via WhatsApp in one tap." },
    { icon: <GraduationCap size={28} />, title: "Tuition Centers", desc: "Parents search online for the best coaching near them. Be the one they find and trust." },
    { icon: <Utensils size={28} />, title: "Restaurants & Cafes", desc: "Share your menu, location, and hours. Let customers find you before they find your competitor." },
    { icon: <PartyPopper size={28} />, title: "Event Venues", desc: "High-ticket bookings start with online research. A premium website converts browsers into bookings." },
    { icon: <Store size={28} />, title: "Any Local Business", desc: "If your customers are in Thiruvananthapuram and you don't have a website — we need to talk." }
  ];

  return (
    <section className="py-32 bg-cream border-t border-border px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase mb-4 block">Who I Work With</span>
          <h2 className="font-fraunces font-bold text-ink leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Built for local businesses <br /> that mean business.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {niches.map((niche, idx) => (
            <div key={idx} className="bg-white border border-border rounded-xl p-8 hover:border-accent transition-all duration-300">
              <div className="text-accent mb-4">{niche.icon}</div>
              <h3 className="font-semibold text-ink mb-2">{niche.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{niche.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-ink px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-20">
          <div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-white/40 uppercase mb-4 block">About Eldho</span>
            <h2 className="font-fraunces font-bold text-white leading-tight mb-10" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)' }}>
              A developer who <br /> actually cares about <br /> your business.
            </h2>
            
            <div className="space-y-6 text-white/65 leading-relaxed text-sm md:text-base">
              <p>
                I'm Eldho — a full stack developer based in Kazhakkoottam, Thiruvananthapuram. By day I build enterprise software for US clients. By evenings I build websites for local Kerala businesses that deserve better than what they've had.
              </p>
              <p>
                I started EldhoWeb because I kept seeing great local businesses — clinics with 400 five-star reviews, salons packed every weekend — with dead websites or no websites at all. Good businesses losing customers to worse competitors with better online presence.
              </p>
              <p>
                I use modern AI-assisted workflows to build premium sites faster and cheaper than any agency. But every site is custom — designed around your specific business, your brand, your customers.
              </p>
            </div>

            <div className="mt-10 pl-6 border-l-4 border-accent">
              <p className="font-fraunces font-light italic text-white/80 text-lg leading-relaxed">
                "I'm not a faceless agency. I'm your neighbor in Kazhakkoottam. You can WhatsApp me directly. That's how I work."
              </p>
            </div>

            <a 
              href="https://eldhomathewgeorge.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent font-medium mt-10 hover:opacity-70 transition-opacity"
            >
              See my developer portfolio <ArrowRight size={16} />
            </a>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-10 flex flex-col">
            <div className="font-fraunces font-black text-accent text-8xl opacity-80 leading-none mb-4">E</div>
            <h3 className="text-white font-semibold text-xl mb-1">Eldho Mathew George</h3>
            <p className="text-white/50 text-sm mb-1">Full Stack Developer</p>
            <p className="text-white/50 text-xs">📍 Kazhakkoottam, Kerala</p>
            
            <div className="h-px bg-white/10 my-8" />
            
            <div className="flex flex-wrap gap-2 mb-8">
              {["React & Tailwind", "3+ Years Experience", "Enterprise .NET Dev", "Kazhakkoottam Based"].map(tag => (
                <span key={tag} className="bg-accent/20 border border-accent/30 text-white/80 text-[10px] px-3 py-1 rounded">{tag}</span>
              ))}
            </div>

            <div className="h-px bg-white/10 mb-8" />

            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-accent text-white text-center py-3 rounded-md font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Let's build your website
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const inclusions = [
    "Complete custom website (no templates)",
    "Mobile-first responsive design",
    "WhatsApp booking integration",
    "Google SEO setup",
    "PWA — installable on phone",
    "2 rounds of revisions included",
    "Full handover with documentation",
    "You own everything — forever"
  ];

  return (
    <section id="pricing" className="py-32 bg-cream border-t border-border px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase mb-4 block">Pricing</span>
          <h2 className="font-fraunces font-bold text-ink leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Honest pricing. <br /> No surprises.
          </h2>
          <p className="text-muted">One clear price. Everything included. Pay only when you're satisfied.</p>
        </div>

        <div className="max-w-xl mx-auto bg-white border-2 border-accent rounded-2xl p-10 md:p-12 shadow-xl shadow-accent/5">
          <div className="inline-block bg-accent text-white text-[10px] font-bold px-4 py-1 rounded-full mb-6 uppercase tracking-wider">Most Popular</div>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="font-fraunces font-black text-ink text-6xl md:text-7xl">₹20,000</span>
          </div>
          <p className="text-sm text-muted mb-8">per website · one-time</p>
          
          <div className="h-px bg-border mb-8" />
          
          <h4 className="font-semibold text-ink text-sm mb-6">Everything included:</h4>
          <div className="space-y-4 mb-10">
            {inclusions.map((item, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-[#F0FDF4] text-success flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  <Check size={12} strokeWidth={4} />
                </div>
                <span className="text-sm text-muted leading-tight">{item}</span>
              </div>
            ))}
          </div>

          <div className="h-px bg-border mb-8" />

          <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg p-5 mb-8">
            <p className="text-success font-semibold text-sm flex items-center gap-2">
              <Check size={16} strokeWidth={3} /> Pay only after 100% satisfaction.
            </p>
            <p className="text-success/70 text-[10px] ml-6">Not a single rupee before.</p>
          </div>

          <a 
            href={WHATSAPP_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-ink text-white w-full py-4 rounded-lg font-bold text-center block hover:opacity-85 transition-opacity"
          >
            Get Your Website →
          </a>
          
          <p className="text-center text-[10px] text-muted mt-4">
            Domain name (~₹700/year) purchased separately by you.
          </p>
        </div>

        <div className="max-w-xl mx-auto mt-16">
          <h4 className="font-semibold text-ink text-center mb-6">Need something extra?</h4>
          <div className="space-y-3">
            {[
              { label: "Additional page", price: "₹1,500" },
              { label: "Photo gallery section", price: "₹1,000" },
              { label: "Post-delivery changes", price: "₹200–500" }
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between py-3 border-b border-border text-sm">
                <span className="text-muted">{item.label}</span>
                <span className="font-semibold text-ink">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', biz: '', phone: '', msg: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    const text = encodeURIComponent(
      `Hi Eldho! I'm interested in a website.\n\nName: ${formData.name}\nBusiness: ${formData.biz || "Not mentioned"}\nPhone: ${formData.phone}\nMessage: ${formData.msg || "No message"}\n\n— Via eldhoweb.com`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-32 bg-ink px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-white/40 uppercase mb-4 block">Get In Touch</span>
            <h2 className="font-fraunces font-bold text-white leading-tight mb-8" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
              Let's talk about <br /> your website.
            </h2>
            <p className="text-white/60 leading-relaxed mb-12">
              WhatsApp is the fastest way to reach me. I respond same day, usually within a few hours.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Phone size={18} />, label: "WhatsApp", value: `+${WHATSAPP_NUMBER}`, href: WHATSAPP_URL },
                { icon: <Mail size={18} />, label: "Email", value: "eldhoweb@gmail.com", href: "mailto:eldhoweb@gmail.com" },
                { icon: <MapPin size={18} />, label: "Location", value: "Kazhakkoottam, Thiruvananthapuram" },
                { icon: <Globe size={18} />, label: "Portfolio", value: "eldhomathewgeorge.com", href: "https://eldhomathewgeorge.com" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] text-white/40 uppercase tracking-wider font-medium">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target={item.label === "Portfolio" ? "_blank" : undefined} className="text-white font-medium text-sm hover:text-accent transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 inline-flex items-center gap-3 bg-success/10 border border-success/30 rounded-lg px-5 py-3">
              <div className="w-2 h-2 rounded-full bg-success pulse-green" />
              <div>
                <p className="text-white font-semibold text-sm">Currently available</p>
                <p className="text-white/50 text-xs">Taking new clients in Trivandrum</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-8 md:p-10">
            <h3 className="text-white font-semibold mb-8">Send me a message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" placeholder="Your name" required
                className="w-full bg-white/5 border border-white/15 rounded-md px-4 py-3 text-white text-sm focus:border-accent outline-none placeholder:text-white/30"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="text" placeholder="Your business name"
                className="w-full bg-white/5 border border-white/15 rounded-md px-4 py-3 text-white text-sm focus:border-accent outline-none placeholder:text-white/30"
                value={formData.biz} onChange={e => setFormData({...formData, biz: e.target.value})}
              />
              <input 
                type="tel" placeholder="Your phone number" required
                className="w-full bg-white/5 border border-white/15 rounded-md px-4 py-3 text-white text-sm focus:border-accent outline-none placeholder:text-white/30"
                value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
              />
              <textarea 
                placeholder="Tell me about your business and what you need..." rows={3}
                className="w-full bg-white/5 border border-white/15 rounded-md px-4 py-3 text-white text-sm focus:border-accent outline-none placeholder:text-white/30 resize-none"
                value={formData.msg} onChange={e => setFormData({...formData, msg: e.target.value})}
              />
              <button type="submit" className="w-full bg-accent text-white py-4 rounded-md font-bold text-sm hover:opacity-90 transition-opacity">
                Send via WhatsApp →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    { q: "Do I really pay nothing upfront?", a: "Correct — not a single rupee. I build your website, show it to you, refine it based on your feedback, and only after you say you're 100% happy do I ask for payment. If you're not satisfied, you don't pay. That's my promise and I've never broken it." },
    { q: "How long does it take?", a: "Typically 24–48 hours from our first conversation to a working demo. After your feedback and revisions, the final site is usually live within a week. I won't drag it out." },
    { q: "What do I need to provide?", a: "Almost nothing upfront. I research your business using public information — Google listing, Instagram, existing site. Once you see the demo and like it, you share photos and any specific content you want added." },
    { q: "Do I need to buy hosting?", a: "No — hosting is completely free on my end. You only purchase your domain name (like yourclinic.in) which costs around ₹700–900 per year. I guide you through the whole process." },
    { q: "What if I want changes later?", a: "Minor changes like updating phone numbers or text are ₹200–500. Adding new sections is ₹1,000–1,500. I'll always tell you the cost before doing anything. You also receive all your website files — any developer can make changes." },
    { q: "Will my website show on Google?", a: "Every site I build includes proper SEO setup — title tags, descriptions, local keywords, and site structure. You won't rank overnight, but you'll have a solid foundation. Most clients see Google indexing within 2–4 weeks." },
    { q: "I'm not in Kazhakkoottam — can you still help?", a: "Yes — I work with businesses across Thiruvananthapuram and Kerala. Everything is handled over WhatsApp. You don't need to meet me in person. But if you're nearby, I'm happy to meet for a coffee too." }
  ];

  return (
    <section className="py-32 bg-cream border-t border-border px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <span className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase mb-4 block">FAQ</span>
          <h2 className="font-fraunces font-bold text-ink leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Questions people ask.
          </h2>
        </div>

        <div className="space-y-0">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-border">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full py-6 flex justify-between items-center text-left group"
              >
                <span className="font-semibold text-ink group-hover:text-accent transition-colors">{faq.q}</span>
                <div className={`text-accent transition-transform duration-300 ${openIdx === idx ? 'rotate-45' : ''}`}>
                  <X size={20} />
                </div>
              </button>
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-muted text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ink border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-16 mb-16">
          <div>
            <h2 className="font-fraunces font-bold text-white text-2xl mb-4">EldhoWeb</h2>
            <p className="text-white/40 text-sm font-light mb-4">Premium websites for local businesses in Kerala.</p>
            <p className="text-white/30 text-xs">Kazhakkoottam, Thiruvananthapuram</p>
          </div>

          <div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-white/30 uppercase mb-6 block">Pages</span>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map(link => (
                <a key={link.name} href={link.href} className="text-white/50 text-sm hover:text-white transition-colors">{link.name}</a>
              ))}
              <a href="#pricing" className="text-white/50 text-sm hover:text-white transition-colors">Pricing</a>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-medium tracking-[0.2em] text-white/30 uppercase mb-6 block">Contact</span>
            <div className="flex flex-col gap-3">
              <a href={WHATSAPP_URL} className="text-white/50 text-sm hover:text-white transition-colors">WhatsApp: +{WHATSAPP_NUMBER}</a>
              <a href="mailto:eldhoweb@gmail.com" className="text-white/50 text-sm hover:text-white transition-colors">Email: eldhoweb@gmail.com</a>
              <a href="https://eldhomathewgeorge.com" target="_blank" className="text-white/50 text-sm hover:text-white transition-colors">Portfolio: eldhomathewgeorge.com</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">© 2025 EldhoWeb · Eldho Mathew George</p>
          <p className="text-white/25 text-xs">Built with EldhoWeb</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
          .then(reg => console.log('SW registered:', reg))
          .catch(err => console.log('SW reg error:', err));
      });
    }
  }, []);

  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <Portfolio />
      <Services />
      <Process />
      <Niches />
      <About />
      <Pricing />
      <Contact />
      <FAQ />
      <Footer />

      {/* Floating Elements */}
      <a 
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#25D366]/35 z-50 hover:scale-110 transition-transform group"
      >
        <MessageCircle size={28} />
        <span className="absolute right-16 bg-ink text-white text-xs py-1.5 px-3 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with Eldho
        </span>
      </a>

      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 left-6 w-11 h-11 bg-accent rounded-full flex items-center justify-center text-white shadow-lg z-50 hover:scale-110 transition-transform"
      >
        <ChevronUp size={20} />
      </button>
    </div>
  );
}
