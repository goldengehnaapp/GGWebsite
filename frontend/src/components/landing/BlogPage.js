import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import Footer from './Footer';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function convertImageUrl(url) {
  if (!url) return url;
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch) return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  const driveMatch2 = url.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (driveMatch2) return `https://lh3.googleusercontent.com/d/${driveMatch2[1]}`;
  const driveMatch3 = url.match(/drive\.google\.com\/uc\?.*id=([^&]+)/);
  if (driveMatch3) return `https://lh3.googleusercontent.com/d/${driveMatch3[1]}`;
  return url;
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    axios.get(`${API}/blogs`).then(res => {
      setBlogs(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getReadTime = (content) => {
    const words = content?.split(/\s+/).length || 0;
    return Math.max(1, Math.ceil(words / 200));
  };

  return (
    <div className="min-h-screen bg-white" data-testid="blog-page">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-[#f8fafc] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#d4af37]/5 blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-sm uppercase tracking-[0.2em] font-semibold text-[#14ac84] mb-4 block">Our Blog</span>
          <h1 data-testid="blog-page-heading" className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1128] mb-4">
            Insights & <span className="gg-gradient-text">Stories</span>
          </h1>
          <p className="text-base md:text-lg text-[#475569] max-w-xl mx-auto">
            Discover the latest in gold jewellery trends, artisan stories, and craftsmanship guides.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section ref={ref} className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-[#13549d] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : blogs.length === 0 ? (
            <div data-testid="blog-empty-state" className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-[#d4af37]/10 flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-7 h-7 text-[#d4af37]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#0a1128] mb-2">No articles yet</h3>
              <p className="text-sm text-[#475569]">Stay tuned — exciting content is on its way.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {blogs.map((blog, i) => (
                <motion.div
                  key={blog.id}
                  data-testid={`blog-card-${blog.id}`}
                  initial={{ opacity: 0, y: 25 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Link
                    to={`/blog/${blog.id}`}
                    className="group block bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1 h-full"
                  >
                    {/* Image */}
                    {blog.images && blog.images.length > 0 ? (
                      <div className="aspect-[16/10] overflow-hidden bg-[#f8fafc]">
                        <img
                          src={convertImageUrl(blog.images[0])}
                          alt={blog.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#13549d]/10 to-[#14ac84]/10"><span class="font-serif text-4xl font-bold text-[#13549d]/20">GG</span></div>'; }}
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-gradient-to-br from-[#13549d]/10 to-[#14ac84]/10 flex items-center justify-center">
                        <span className="font-serif text-4xl font-bold text-[#13549d]/20">GG</span>
                      </div>
                    )}

                    <div className="p-5 md:p-6">
                      {/* Meta */}
                      <div className="flex items-center gap-3 text-xs text-[#475569] mb-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(blog.created_at)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {getReadTime(blog.content)} min read
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-[#0a1128] text-lg mb-2 line-clamp-2 group-hover:text-[#13549d] transition-colors">
                        {blog.title}
                      </h3>
                      {blog.subtitle && (
                        <p className="text-sm text-[#475569] mb-3 line-clamp-1">{blog.subtitle}</p>
                      )}
                      <p className="text-sm text-[#475569] leading-relaxed line-clamp-3 mb-4">
                        {blog.content?.replace(/<[^>]*>/g, '').substring(0, 160)}...
                      </p>

                      <span className="inline-flex items-center gap-1 text-sm font-medium text-[#14ac84] group-hover:gap-2 transition-all">
                        Read More <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
