import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const screenshots = [
  {
    title: 'Home Screen',
    desc: 'Browse categories, featured designs, and top-rated artisans all in one place.',
    color: '#13549d',
  },
  {
    title: 'Search & Filters',
    desc: 'Advanced search with filters for price, purity, category, rating, and distance.',
    color: '#14ac84',
  },
  {
    title: 'Design Details',
    desc: 'Full gallery view, specifications, price breakdown, and similar designs.',
    color: '#d4af37',
  },
  {
    title: 'Artisan Profile',
    desc: 'Verified badges, portfolio, stats, and direct messaging with artisans.',
    color: '#13549d',
  },
  {
    title: 'Order Tracking',
    desc: 'Real-time timeline from crafting to delivery with live status updates.',
    color: '#14ac84',
  },
  {
    title: 'Customization',
    desc: 'Personalize specs, upload references, and get instant live pricing.',
    color: '#d4af37',
  },
];

function ScreenCard({ screen, index }) {
  return (
    <div className="flex flex-col items-center">
      {/* Phone Frame */}
      <div className="relative w-[220px] md:w-[240px] h-[420px] md:h-[460px] rounded-[2rem] border-4 border-[#0a1128] bg-white shadow-2xl overflow-hidden group">
        {/* Status Bar */}
        <div className="h-6 bg-[#0a1128] flex items-center justify-center">
          <div className="w-16 h-3 bg-[#0a1128] rounded-b-xl" />
        </div>

        {/* Screen Content Placeholder */}
        <div className="h-full flex flex-col items-center justify-center p-6 text-center" style={{ background: `linear-gradient(135deg, ${screen.color}08, ${screen.color}15)` }}>
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{ backgroundColor: `${screen.color}15` }}
          >
            <span className="text-2xl font-serif font-bold" style={{ color: screen.color }}>
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <h4 className="font-serif font-bold text-[#0a1128] text-base mb-2">{screen.title}</h4>
          <p className="text-xs text-[#475569] leading-relaxed">{screen.desc}</p>
          
          {/* Decorative UI elements */}
          <div className="mt-6 w-full space-y-2">
            <div className="h-2 rounded-full w-full" style={{ backgroundColor: `${screen.color}15` }} />
            <div className="h-2 rounded-full w-3/4 mx-auto" style={{ backgroundColor: `${screen.color}10` }} />
            <div className="h-2 rounded-full w-1/2 mx-auto" style={{ backgroundColor: `${screen.color}08` }} />
          </div>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-slate-300 rounded-full" />
      </div>

      {/* Label */}
      <p className="mt-4 text-sm font-medium text-[#0a1128]">{screen.title}</p>
    </div>
  );
}

export default function ScreenshotsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);

  const scrollTo = useCallback((index) => {
    const clampedIdx = Math.max(0, Math.min(index, screenshots.length - 1));
    setCurrentIndex(clampedIdx);
    if (scrollRef.current) {
      const card = scrollRef.current.children[clampedIdx];
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => {
        const next = prev >= screenshots.length - 1 ? 0 : prev + 1;
        if (scrollRef.current) {
          const card = scrollRef.current.children[next];
          if (card) {
            card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        }
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="screenshots"
      data-testid="screenshots-section"
      className="py-20 md:py-32 bg-[#f8fafc] overflow-hidden"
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
            App Preview
          </span>
          <h2
            data-testid="screenshots-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-[#0a1128] mb-4"
          >
            Experience the App
          </h2>
          <p className="text-base md:text-lg text-[#475569] max-w-xl mx-auto">
            A glimpse into the seamless experience that awaits you on Golden Gehna.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          {/* Navigation Buttons */}
          <div className="flex justify-center gap-3 mb-8">
            <Button
              data-testid="screenshots-prev-btn"
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10 border-slate-200 hover:bg-[#13549d] hover:text-white hover:border-[#13549d] transition-all"
              onClick={() => scrollTo(currentIndex - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              data-testid="screenshots-next-btn"
              variant="outline"
              size="icon"
              className="rounded-full h-10 w-10 border-slate-200 hover:bg-[#13549d] hover:text-white hover:border-[#13549d] transition-all"
              onClick={() => scrollTo(currentIndex + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 md:gap-8 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {screenshots.map((screen, i) => (
              <div
                key={screen.title}
                className="flex-shrink-0 snap-center"
              >
                <ScreenCard screen={screen} index={i} />
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {screenshots.map((_, i) => (
              <button
                key={i}
                data-testid={`screenshot-dot-${i}`}
                onClick={() => scrollTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? 'w-8 bg-gradient-to-r from-[#13549d] to-[#14ac84]'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
