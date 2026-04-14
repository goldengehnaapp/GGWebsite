import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Play, ArrowDown, Star, Users, Shield } from 'lucide-react';

const HERO_BG = 'https://static.prod-images.emergentagent.com/jobs/40ce7729-8a54-425f-ba4c-66bd40e1dec3/images/7f9b2e07329bc6d612c082c5ddd0c6e801fa3a63f1c7a419846672cfea6359c2.png';
const APP_MOCKUP = 'https://static.prod-images.emergentagent.com/jobs/40ce7729-8a54-425f-ba4c-66bd40e1dec3/images/4561c0f2aec8eca117ab09193c1f42b2fe6d28dbab6d7a6eff29d8ce5124ec3c.png';

const stats = [
  { icon: Users, value: '50,000+', label: 'Active Users' },
  { icon: Star, value: '10,000+', label: 'Artisans' },
  { icon: Shield, value: '4.8', label: 'App Rating' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl"
          >
            {/* Overline */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 bg-[#14ac84]/10 border border-[#14ac84]/20 rounded-full px-4 py-1.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#14ac84] animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#14ac84]">
                Available on iOS & Android
              </span>
            </motion.div>

            {/* Heading */}
            <h1
              data-testid="hero-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0a1128] leading-[1.08] tracking-tight mb-6"
            >
              Discover{' '}
              <span className="gg-gradient-text">Master</span>
              <br />
              Gold Artisans
            </h1>

            {/* Subheading */}
            <p className="text-base md:text-lg text-[#475569] leading-relaxed mb-8 max-w-md">
              India's premier marketplace connecting you with trusted gold jewellery craftsmen. 
              Browse exquisite designs, customize orders, and track every step.
            </p>

            {/* Tagline */}
            <p className="text-sm font-serif italic text-[#d4af37] mb-8 tracking-wide">
              "Crafted in Gold, Delivered with Trust"
            </p>

            {/* App Store Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#"
                data-testid="hero-appstore-btn"
                className="group flex items-center gap-3 bg-[#0a1128] hover:bg-[#13549d] text-white rounded-xl px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Apple className="w-7 h-7" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider opacity-70 leading-tight">Download on the</span>
                  <span className="text-sm font-semibold leading-tight">App Store</span>
                </div>
              </a>
              <a
                href="#"
                data-testid="hero-playstore-btn"
                className="group flex items-center gap-3 bg-[#0a1128] hover:bg-[#13549d] text-white rounded-xl px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Play className="w-7 h-7" fill="currentColor" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider opacity-70 leading-tight">Get it on</span>
                  <span className="text-sm font-semibold leading-tight">Google Play</span>
                </div>
              </a>
            </div>

            {/* Stats Row */}
            <div data-testid="hero-stats" className="flex items-center gap-6 md:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-[#13549d]/5 flex items-center justify-center">
                    <stat.icon className="w-4 h-4 text-[#13549d]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0a1128] leading-tight">{stat.value}</p>
                    <p className="text-[11px] text-[#475569]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-br from-[#13549d]/20 via-[#14ac84]/15 to-[#d4af37]/10 blur-3xl" />
              
              {/* Phone Image */}
              <img
                data-testid="hero-phone-mockup"
                src={APP_MOCKUP}
                alt="Golden Gehna App"
                className="relative z-10 w-[260px] md:w-[320px] lg:w-[360px] drop-shadow-2xl gg-float"
              />

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute top-8 -left-4 md:-left-12 bg-white rounded-2xl shadow-xl shadow-slate-200/50 px-4 py-3 flex items-center gap-2 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 flex items-center justify-center">
                  <Star className="w-4 h-4 text-[#d4af37]" fill="#d4af37" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0a1128]">Verified Artisans</p>
                  <p className="text-[10px] text-[#475569]">Trusted & Certified</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-16 -right-4 md:-right-8 bg-white rounded-2xl shadow-xl shadow-slate-200/50 px-4 py-3 flex items-center gap-2 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-[#14ac84]/10 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#14ac84]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0a1128]">100% Genuine</p>
                  <p className="text-[10px] text-[#475569]">Quality Assured</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="hidden md:flex justify-center mt-8"
        >
          <a href="#about" className="flex flex-col items-center gap-1 text-[#475569] hover:text-[#13549d] transition-colors">
            <span className="text-xs font-medium tracking-wider uppercase">Explore</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
