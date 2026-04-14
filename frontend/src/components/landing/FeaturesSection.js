import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, Users, Palette, Truck, MessageCircle, ShieldCheck } from 'lucide-react';

const JEWELRY_1 = 'https://images.unsplash.com/photo-1758995115475-7b7d6eb060ba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzJ8MHwxfHNlYXJjaHwzfHxnb2xkJTIwamV3ZWxyeSUyMGFydGlzYW58ZW58MHx8fHwxNzc2MTYxMjA5fDA&ixlib=rb-4.1.0&q=85';
const JEWELRY_2 = 'https://images.pexels.com/photos/30276932/pexels-photo-30276932.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940';
const JEWELRY_3 = 'https://images.unsplash.com/photo-1758995115857-2de1eb6283d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwaW5kaWFuJTIwZ29sZCUyMGpld2Vscnl8ZW58MHx8fHwxNzc2MTYxMjA5fDA&ixlib=rb-4.1.0&q=85';

const features = [
  {
    icon: Search,
    title: 'Browse Designs',
    desc: 'Explore thousands of exquisite gold jewellery designs from artisans across India. Filter by category, purity, price, and more.',
    color: '#d4af37',
    image: JEWELRY_1,
    span: 'lg:col-span-2 lg:row-span-1',
  },
  {
    icon: Users,
    title: 'Find Workers',
    desc: 'Connect with verified master artisans. View their portfolios, ratings, and craft specializations.',
    color: '#13549d',
    image: null,
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    icon: Palette,
    title: 'Custom Orders',
    desc: 'Customize every detail — gold purity, weight, design modifications. Upload reference photos and get live price calculations.',
    color: '#14ac84',
    image: JEWELRY_3,
    span: 'lg:col-span-1 lg:row-span-2',
  },
  {
    icon: Truck,
    title: 'Order Tracking',
    desc: 'Real-time timeline tracking from crafting to delivery. Know exactly where your jewellery is at every step.',
    color: '#13549d',
    image: null,
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    icon: MessageCircle,
    title: 'Chat with Artisans',
    desc: 'Direct real-time messaging with your artisan. Share ideas, get updates, and build a personal connection.',
    color: '#d4af37',
    image: null,
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assured',
    desc: 'Every artisan is verified. Every gram is weighed. Complete price transparency with detailed breakdowns.',
    color: '#14ac84',
    image: JEWELRY_2,
    span: 'lg:col-span-1 lg:row-span-1',
  },
];

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="features"
      data-testid="features-section"
      className="py-20 md:py-32 bg-[#f8fafc]"
    >
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.2em] font-semibold text-[#14ac84] mb-4 block">
            App Features
          </span>
          <h2
            data-testid="features-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-[#0a1128] mb-4"
          >
            Everything You Need for
            <br className="hidden sm:block" />
            <span className="gg-gradient-text"> Perfect Gold Jewellery</span>
          </h2>
          <p className="text-base md:text-lg text-[#475569] max-w-2xl mx-auto">
            From discovery to delivery, Golden Gehna provides a seamless experience 
            for finding and ordering custom gold jewellery.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              data-testid={`feature-card-${feat.title.toLowerCase().replace(/\s/g, '-')}`}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className={`group relative bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1 ${feat.span}`}
            >
              {feat.image ? (
                /* Card with image */
                <div className="relative h-full min-h-[280px]">
                  <img
                    src={feat.image}
                    alt={feat.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128]/90 via-[#0a1128]/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${feat.color}20` }}
                    >
                      <feat.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-serif font-bold text-white text-lg mb-2">{feat.title}</h3>
                    <p className="text-sm text-white/80 leading-relaxed">{feat.desc}</p>
                  </div>
                </div>
              ) : (
                /* Card without image */
                <div className="p-6 md:p-8 h-full flex flex-col">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${feat.color}10` }}
                  >
                    <feat.icon className="w-5 h-5" style={{ color: feat.color }} />
                  </div>
                  <h3 className="font-serif font-bold text-[#0a1128] text-lg mb-2">{feat.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed flex-1">{feat.desc}</p>
                  <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-[#13549d] to-[#14ac84] group-hover:w-full transition-all duration-500 rounded-full" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
