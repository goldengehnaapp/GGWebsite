import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, UserCheck, Settings, Package } from 'lucide-react';

const steps = [
  {
    icon: Search,
    num: '01',
    title: 'Browse & Discover',
    desc: 'Explore thousands of gold jewellery designs. Filter by category, purity, price range, and artisan rating.',
    color: '#d4af37',
  },
  {
    icon: UserCheck,
    num: '02',
    title: 'Choose Your Artisan',
    desc: 'View verified artisan profiles with portfolios, ratings, and specializations. Pick the master craftsman you trust.',
    color: '#13549d',
  },
  {
    icon: Settings,
    num: '03',
    title: 'Customize & Order',
    desc: 'Personalize every detail — gold purity, weight, design. Upload references and get live price calculations instantly.',
    color: '#14ac84',
  },
  {
    icon: Package,
    num: '04',
    title: 'Track & Receive',
    desc: 'Follow your order from crafting to delivery with real-time timeline updates. Chat directly with your artisan.',
    color: '#d4af37',
  },
];

export default function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      className="py-20 md:py-32 bg-white relative overflow-hidden"
    >
      {/* Subtle decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#13549d]/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#14ac84]/3 rounded-full blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-sm uppercase tracking-[0.2em] font-semibold text-[#14ac84] mb-4 block">
            How It Works
          </span>
          <h2
            data-testid="how-it-works-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-[#0a1128] mb-4"
          >
            Your Journey to
            <br className="hidden sm:block" />
            <span className="gg-gradient-text"> Exquisite Gold Jewellery</span>
          </h2>
          <p className="text-base md:text-lg text-[#475569] max-w-xl mx-auto">
            Four simple steps to discover, customize, and receive handcrafted gold jewellery from master artisans.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              data-testid={`step-${step.num}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
              className="relative group"
            >
              {/* Connector line (not on last item) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-slate-200 to-transparent z-0" />
              )}

              <div className="relative z-10 bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-2 h-full">
                {/* Step Number */}
                <span
                  className="font-serif text-5xl font-bold opacity-10 absolute top-4 right-6"
                  style={{ color: step.color }}
                >
                  {step.num}
                </span>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ backgroundColor: `${step.color}12` }}
                >
                  <step.icon className="w-6 h-6" style={{ color: step.color }} />
                </div>

                <h3 className="font-serif font-bold text-[#0a1128] text-lg mb-3">{step.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{step.desc}</p>

                {/* Bottom accent */}
                <div className="mt-5 flex items-center gap-1.5">
                  {[...Array(3)].map((_, j) => (
                    <div
                      key={j}
                      className="h-1 rounded-full transition-all duration-300"
                      style={{
                        width: j === 0 ? '24px' : '8px',
                        backgroundColor: j === 0 ? step.color : `${step.color}30`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
