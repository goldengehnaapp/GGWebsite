import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ExternalLink, Share2 } from 'lucide-react';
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

export default function BlogPostPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/blogs/${id}`).then(res => {
      setBlog(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getReadTime = (content) => {
    const words = content?.split(/\s+/).length || 0;
    return Math.max(1, Math.ceil(words / 200));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="w-8 h-8 border-2 border-[#13549d] border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <h2 className="font-serif text-2xl font-bold text-[#0a1128] mb-2">Article Not Found</h2>
          <p className="text-[#475569] mb-6">The article you're looking for doesn't exist.</p>
          <Link to="/blog" className="text-sm font-medium text-[#14ac84] hover:underline flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white" data-testid="blog-post-page">
      <Navbar />

      <article className="pt-28 pb-16 md:pt-36">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            to="/blog"
            data-testid="blog-back-link"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#475569] hover:text-[#13549d] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-3 text-sm text-[#475569] mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(blog.created_at)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {getReadTime(blog.content)} min read
              </span>
            </div>
            <h1 data-testid="blog-post-title" className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#0a1128] leading-tight mb-4">
              {blog.title}
            </h1>
            {blog.subtitle && (
              <p className="text-lg md:text-xl text-[#475569] leading-relaxed">{blog.subtitle}</p>
            )}
          </header>

          {/* Featured Image */}
          {blog.images && blog.images.length > 0 && (
            <div className="mb-10 rounded-2xl overflow-hidden bg-[#f8fafc]">
              <img
                src={convertImageUrl(blog.images[0])}
                alt={blog.title}
                className="w-full h-auto object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          )}

          {/* Content */}
          <div
            data-testid="blog-post-content"
            className="prose prose-lg max-w-none text-[#0a1128] leading-relaxed"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {blog.content.split('\n').map((paragraph, i) => (
              paragraph.trim() ? <p key={i} className="mb-4 text-[#475569] leading-relaxed">{paragraph}</p> : null
            ))}
          </div>

          {/* Additional Images */}
          {blog.images && blog.images.length > 1 && (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
              {blog.images.slice(1).map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden bg-[#f8fafc]">
                  <img
                    src={convertImageUrl(img)}
                    alt={`${blog.title} - ${i + 2}`}
                    className="w-full h-auto object-cover"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* External URL */}
          {blog.url && (
            <div className="mt-8 p-4 bg-[#f8fafc] rounded-xl border border-slate-100">
              <a
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-[#13549d] hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                Read more at source
              </a>
            </div>
          )}

          {/* Author & Share */}
          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#13549d] to-[#14ac84] flex items-center justify-center">
                <span className="text-white font-semibold text-sm">GG</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0a1128]">{blog.author_name || 'Golden Gehna'}</p>
                <p className="text-xs text-[#475569]">Published on {formatDate(blog.created_at)}</p>
              </div>
            </div>
            <button
              data-testid="blog-share-btn"
              className="flex items-center gap-1.5 text-sm text-[#475569] hover:text-[#13549d] transition-colors"
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
            >
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
