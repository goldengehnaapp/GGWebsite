import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Gem, Handshake, Eye, Sparkles } from 'lucide-react';

const MARBLE_BG = 'https://static.prod-images.emergentagent.com/jobs/40ce7729-8a54-425f-ba4c-66bd40e1dec3/images/d1ccdade5218522c92ad6d3c955529ec91400e2cef307f8fc46ffffee164e028.png';

const values = [
  {
    icon: Gem,
    title: 'Heritage Craft',
    desc: 'Preserving centuries-old goldsmithing traditions through a modern digital platform.',
    color: '#d4af37',
  },
  {
    icon: Eye,
    title: 'Transparency',
    desc: 'Complete price breakdowns, verified artisan profiles, and live order tracking.',
    color: '#13549d',
  },
  {
    icon: Handshake,
    title: 'Trust',
    desc: 'Every artisan is verified. Every gram is accounted for. Every promise is kept.',
    color: '#14ac84',
  },
  {
    icon: Sparkles,
    title: 'Innovation',
    desc: 'Bridging traditional craftsmanship with cutting-edge technology for seamless experiences.',
    color: '#13549d',
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-20 md:py-32 overflow-hidden"
    >
      {/* Marble background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <img src={MARBLE_BG} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-white/80 z-0" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm uppercase tracking-[0.2em] font-semibold text-[#14ac84] mb-4 block">
              About Golden Gehna
            </span>
            <h2
              data-testid="about-heading"
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1128] leading-tight mb-6"
            >
              Where Tradition
              <br />
              <span className="gg-gradient-text">Meets Technology</span>
            </h2>
            <p className="text-base md:text-lg text-[#475569] leading-relaxed mb-6">
              Golden Gehna is India's premier digital marketplace for gold jewellery, connecting 
              discerning consumers with master artisans across the country. Our platform celebrates 
              the timeless beauty of handcrafted gold jewellery while embracing modern convenience.
            </p>
            <p className="text-base text-[#475569] leading-relaxed mb-8">
              We believe every piece of gold jewellery tells a story — of tradition, of celebration, 
              of love. Our mission is to deliver authentic, beautifully crafted gold jewellery 
              celebrating emotion through transparency, trust, and technology.
            </p>

            {/* Vision & Mission */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-[#13549d]/10 flex items-center justify-center mb-3">
                  <Eye className="w-4 h-4 text-[#13549d]" />
                </div>
                <h4 className="font-serif font-bold text-[#0a1128] text-sm mb-1">Our Vision</h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  To be the most trusted digital gold jewellery brand, balancing heritage craftsmanship and modern convenience.
                </p>
              </div>
              <div className="flex-1 bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
                <div className="w-8 h-8 rounded-lg bg-[#14ac84]/10 flex items-center justify-center mb-3">
                  <Gem className="w-4 h-4 text-[#14ac84]" />
                </div>
                <h4 className="font-serif font-bold text-[#0a1128] text-sm mb-1">Our Mission</h4>
                <p className="text-xs text-[#475569] leading-relaxed">
                  To deliver authentic, beautifully crafted gold jewellery celebrating emotion through trust and technology.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {values.map((val, i) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                data-testid={`value-card-${val.title.toLowerCase().replace(/\s/g, '-')}`}
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${val.color}10` }}
                >
                  <val.icon className="w-5 h-5" style={{ color: val.color }} />
                </div>
                <h3 className="font-serif font-bold text-[#0a1128] text-base mb-2">{val.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{val.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
