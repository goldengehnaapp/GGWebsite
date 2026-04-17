import React from 'react';
import { Heart, Mail, MapPin, Phone } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import GGLogo from './GGLogo';

const footerLinks = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Download', href: '#download' },
  ],
  Company: [
    { label: 'About Us', href: '#about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-[#0a1128] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-[44px] h-[44px] rounded-xl bg-white/90 p-1.5 flex items-center justify-center">
                <GGLogo size={32} className="" />
              </div>
              <div>
                <span className="font-serif font-bold text-lg tracking-tight block leading-tight">
                  GOLDEN GEHNA
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                  Crafted in Gold, Delivered with Trust
                </span>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-sm mb-6">
              India's premier digital marketplace connecting discerning consumers with master gold artisans. 
              Discover, customize, and track your perfect piece of jewellery.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col gap-2">
              <a href="#" className="flex items-center gap-2 text-sm text-white/50 hover:text-[#14ac84] transition-colors">
                <Mail className="w-4 h-4" />
                goldengehnaofficial@gmail.com
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-white/50 hover:text-[#14ac84] transition-colors">
                <Phone className="w-4 h-4" />
                +91-8639044628
              </a>
              <span className="flex items-center gap-2 text-sm text-white/50">
                <MapPin className="w-4 h-4" />
                Vijayawada, Andhra Pradesh, India
              </span>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm text-white/80 uppercase tracking-wider mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      data-testid={`footer-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                      className="text-sm text-white/50 hover:text-[#14ac84] transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-white/10" />

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Golden Gehna Private Limited. All rights reserved.
          </p>
          <p className="text-xs text-white/40 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-[#d4af37] fill-[#d4af37]" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
