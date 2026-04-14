import React from 'react';
import { motion } from 'framer-motion';
import { Apple, Play, ArrowRight } from 'lucide-react';

export default function DownloadCTA() {
  return (
    <section
      id="download"
      data-testid="download-cta-section"
      className="py-20 md:py-28 relative overflow-hidden"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#13549d] via-[#13549d] to-[#14ac84]" />

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#14ac84]/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#d4af37]/10 rounded-full blur-[100px]" />

      {/* Grain overlay */}
      <div className="absolute inset-0 gg-grain" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Overline */}
          <span className="inline-block text-sm uppercase tracking-[0.2em] font-semibold text-white/60 mb-4">
            Start Your Journey
          </span>

          {/* Heading */}
          <h2
            data-testid="download-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6"
          >
            Ready to Discover
            <br />
            <span className="gg-gold-shimmer">Exquisite Gold Jewellery?</span>
          </h2>

          {/* Description */}
          <p className="text-base md:text-lg text-white/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Download Golden Gehna today and connect with India's finest gold artisans. 
            Your perfect piece of jewellery is just a tap away.
          </p>

          {/* App Store Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="#"
              data-testid="download-appstore-btn"
              className="group flex items-center gap-3 bg-white text-[#0a1128] rounded-xl px-6 py-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 border border-white/80"
            >
              <Apple className="w-7 h-7 text-[#13549d]" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase tracking-wider text-[#475569] leading-tight">Download on the</span>
                <span className="text-sm font-bold leading-tight">App Store</span>
              </div>
              <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </a>
            <a
              href="#"
              data-testid="download-playstore-btn"
              className="group flex items-center gap-3 bg-white text-[#0a1128] rounded-xl px-6 py-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 border border-white/80"
            >
              <Play className="w-7 h-7 text-[#14ac84]" fill="#14ac84" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase tracking-wider text-[#475569] leading-tight">Get it on</span>
                <span className="text-sm font-bold leading-tight">Google Play</span>
              </div>
              <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </a>
          </div>

          {/* Trust note */}
          <p className="text-xs text-white/50 font-medium tracking-wider uppercase">
            Free to Download &middot; Trusted by 50,000+ Users &middot; 4.8 Stars
          </p>
        </motion.div>
      </div>
    </section>
  );
}
