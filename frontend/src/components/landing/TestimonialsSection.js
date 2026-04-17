import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Custom Order Client',
    avatar: 'https://images.unsplash.com/photo-1623594675959-02360202d4d6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHNtaWxpbmd8ZW58MHx8fHwxNzc2MTYxMjA5fDA&ixlib=rb-4.1.0&q=85',
    quote: 'Golden Gehna transformed how I shop for jewellery. The ability to directly connect with artisans and customize every detail is incredible. My wedding set was absolutely perfect.',
    rating: 5,
    location: 'Mumbai, India',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Master Artisan',
    avatar: 'https://images.pexels.com/photos/17582358/pexels-photo-17582358.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    quote: 'As a third-generation goldsmith, this platform has expanded my reach beyond my local market. Now I receive orders from across the country. The technology truly empowers artisans.',
    rating: 5,
    location: 'Jaipur, India',
  },
  {
    name: 'Anita Patel',
    role: 'Repeat Customer',
    avatar: null,
    quote: 'The order tracking feature gives me complete peace of mind. I can see every step of the crafting process. The quality of gold jewellery I\'ve received has always exceeded expectations.',
    rating: 5,
    location: 'Delhi, India',
  },
];

function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      data-testid={`testimonial-card-${index + 1}`}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1 relative group"
    >
      {/* Quote icon */}
      <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
        <Quote className="w-10 h-10 text-[#d4af37]" />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-[#d4af37] fill-[#d4af37]" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-sm md:text-base text-[#475569] leading-relaxed mb-6 italic">
        "{testimonial.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        {testimonial.avatar ? (
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-11 h-11 rounded-full object-cover border-2 border-[#d4af37]/20"
          />
        ) : (
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#13549d] to-[#14ac84] flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              {testimonial.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        )}
        <div>
          <p className="font-semibold text-sm text-[#0a1128]">{testimonial.name}</p>
          <p className="text-xs text-[#475569]">{testimonial.role} &middot; {testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="py-20 md:py-32 bg-white"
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
            Testimonials
          </span>
          <h2
            data-testid="testimonials-heading"
            className="font-serif text-3xl md:text-4xl font-bold text-[#0a1128] mb-4"
          >
            Loved by Consumers
            <br className="hidden sm:block" />
            <span className="gg-gradient-text"> & Artisans Alike</span>
          </h2>
          <p className="text-base md:text-lg text-[#475569] max-w-xl mx-auto">
            Don't just take our word for it — hear what our community has to say.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>

        {/* Social Proof Bar - hidden until real data available */}
        {/*
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-8 md:gap-12"
        >
          {[
            { value: '50,000+', label: 'Downloads' },
            { value: '10,000+', label: 'Verified Artisans' },
            { value: '4.8/5', label: 'App Rating' },
            { value: '98%', label: 'Satisfaction Rate' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-2xl md:text-3xl font-bold gg-gradient-text">{stat.value}</p>
              <p className="text-xs text-[#475569] mt-1 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
        */}
      </div>
    </section>
  );
}
