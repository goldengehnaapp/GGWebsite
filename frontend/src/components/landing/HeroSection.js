import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Play, ArrowDown, Star, Users, Shield } from 'lucide-react';

const HERO_JEWELRY = 'https://images.unsplash.com/photo-1601121141499-17ae80afc03a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwyfHxpbmRpYW4lMjBnb2xkJTIwbmVja2xhY2UlMjBqZXdlbHJ5JTIwYXJ0aXNhbiUyMGNyYWZ0c21hbnNoaXAlMjBlbGVnYW50fGVufDB8fHx8MTc3NjE2MjkwM3ww&ixlib=rb-4.1.0&q=85';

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
      {/* Professional designed background */}
      <div className="absolute inset-0 z-0">
        {/* Base: soft warm ivory */}
        <div className="absolute inset-0 bg-[#fdfaf5]" />

        {/* Large decorative gold arc — top right */}
        <div
          className="absolute -top-[200px] -right-[200px] w-[800px] h-[800px] rounded-full opacity-[0.07]"
          style={{ border: '80px solid #d4af37' }}
        />

        {/* Smaller accent circle — left */}
        <div
          className="absolute top-[60%] -left-[100px] w-[400px] h-[400px] rounded-full opacity-[0.05]"
          style={{ border: '50px solid #13549d' }}
        />

        {/* Thin gold diagonal line */}
        <div
          className="absolute top-0 left-[30%] w-px h-full opacity-[0.08]"
          style={{ background: 'linear-gradient(to bottom, transparent, #d4af37 30%, #d4af37 70%, transparent)' }}
        />

        {/* Another thin line */}
        <div
          className="absolute top-0 left-[32%] w-px h-full opacity-[0.04]"
          style={{ background: 'linear-gradient(to bottom, transparent, #d4af37 40%, #d4af37 60%, transparent)' }}
        />

        {/* Soft radial glow behind jewelry image area */}
        <div className="absolute top-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-[#d4af37]/[0.04] blur-[80px]" />

        {/* Subtle dot pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, #d4af37 0.8px, transparent 0.8px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Bottom fade to white for smooth section transition */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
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
            <p className="text-base md:text-lg text-[#475569] leading-relaxed mb-6 max-w-md">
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
                className="group flex items-center gap-3 bg-white border-2 border-[#13549d]/15 hover:border-[#13549d] text-[#0a1128] rounded-xl px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#13549d]/10"
              >
                <Apple className="w-7 h-7 text-[#13549d]" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-[#475569] leading-tight">Download on the</span>
                  <span className="text-sm font-bold leading-tight text-[#0a1128]">App Store</span>
                </div>
              </a>
              <a
                href="#"
                data-testid="hero-playstore-btn"
                className="group flex items-center gap-3 bg-white border-2 border-[#14ac84]/15 hover:border-[#14ac84] text-[#0a1128] rounded-xl px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#14ac84]/10"
              >
                <Play className="w-7 h-7 text-[#14ac84]" fill="#14ac84" />
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-[#475569] leading-tight">Get it on</span>
                  <span className="text-sm font-bold leading-tight text-[#0a1128]">Google Play</span>
                </div>
              </a>
            </div>

            {/* Stats Row - hidden until real data available */}
            {/* <div data-testid="hero-stats" className="flex items-center gap-6 md:gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-white border border-slate-100 shadow-sm flex items-center justify-center">
                    <stat.icon className="w-4 h-4 text-[#13549d]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0a1128] leading-tight">{stat.value}</p>
                    <p className="text-[11px] text-[#475569]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div> */}
          </motion.div>

          {/* Right - Gold Jewelry Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative ring behind image */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full opacity-[0.08]"
                style={{ border: '2px solid #d4af37' }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[370px] h-[370px] md:w-[500px] md:h-[500px] rounded-full opacity-[0.05]"
                style={{ border: '1px solid #d4af37' }}
              />

              {/* Main jewelry image */}
              <div className="relative z-10 w-[300px] md:w-[380px] lg:w-[440px] h-[340px] md:h-[420px] lg:h-[480px] rounded-3xl overflow-hidden shadow-2xl shadow-[#0a1128]/10 gg-float">
                <img
                  data-testid="hero-jewelry-image"
                  src={HERO_JEWELRY}
                  alt="Exquisite Gold Jewellery"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128]/25 via-transparent to-transparent" />
                <div className="absolute inset-0 rounded-3xl border border-[#d4af37]/15" />
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute top-4 -left-6 md:-left-14 bg-white rounded-2xl shadow-xl shadow-slate-200/60 px-4 py-3 flex items-center gap-2 z-20 border border-slate-100"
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
                className="absolute bottom-8 -right-4 md:-right-10 bg-white rounded-2xl shadow-xl shadow-slate-200/60 px-4 py-3 flex items-center gap-2 z-20 border border-slate-100"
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
