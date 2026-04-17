import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Image, Link2, Eye, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import axios from 'axios';
import GGLogo from '../landing/GGLogo';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function convertImageUrl(url) {
  if (!url) return url;
  // Google Drive: /file/d/FILE_ID/view → direct image
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch) return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  // Google Drive: open?id=FILE_ID
  const driveMatch2 = url.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (driveMatch2) return `https://lh3.googleusercontent.com/d/${driveMatch2[1]}`;
  // Google Drive: uc?id=FILE_ID
  const driveMatch3 = url.match(/drive\.google\.com\/uc\?.*id=([^&]+)/);
  if (driveMatch3) return `https://lh3.googleusercontent.com/d/${driveMatch3[1]}`;
  return url;
}

function getAuthHeaders() {
  const token = localStorage.getItem('gg_admin_token');
  return { Authorization: `Bearer ${token}` };
}

export default function BlogEditor() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [images, setImages] = useState([]);
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState('draft');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    const token = localStorage.getItem('gg_admin_token');
    if (!token) { navigate('/admin/login'); return; }

    if (isEdit) {
      axios.get(`${API}/blogs/${id}`).then(res => {
        const b = res.data;
        setTitle(b.title || '');
        setSubtitle(b.subtitle || '');
        setContent(b.content || '');
        setImages(b.images || []);
        setUrl(b.url || '');
        setStatus(b.status || 'draft');
        setLoading(false);
      }).catch(() => { navigate('/admin/dashboard'); });
    }
  }, [id, isEdit, navigate]);

  const addImage = () => {
    if (imageUrl.trim()) {
      setImages([...images, convertImageUrl(imageUrl.trim())]);
      setImageUrl('');
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSave = async (publishStatus) => {
    if (!title.trim() || !content.trim()) {
      alert('Title and content are required.');
      return;
    }
    setSaving(true);
    const payload = { title, subtitle, content, images, url, status: publishStatus };

    try {
      if (isEdit) {
        await axios.put(`${API}/admin/blogs/${id}`, payload, { headers: getAuthHeaders() });
      } else {
        await axios.post(`${API}/admin/blogs`, payload, { headers: getAuthHeaders() });
      }
      navigate('/admin/dashboard');
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to save article');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#13549d] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div data-testid="blog-editor-page" className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
          <div className="flex items-center gap-3">
            <GGLogo size={30} />
            <span className="font-serif font-bold text-sm text-[#0a1128]">{isEdit ? 'Edit Article' : 'New Article'}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              data-testid="save-draft-btn"
              variant="outline"
              size="sm"
              disabled={saving}
              onClick={() => handleSave('draft')}
              className="h-9 rounded-lg text-xs"
            >
              <Save className="w-3.5 h-3.5 mr-1" /> Save Draft
            </Button>
            <Button
              data-testid="publish-btn"
              size="sm"
              disabled={saving}
              onClick={() => handleSave('published')}
              className="h-9 rounded-lg text-xs bg-[#14ac84] hover:bg-[#108c6a] text-white"
            >
              <Send className="w-3.5 h-3.5 mr-1" /> Publish
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/admin/dashboard')}
          className="flex items-center gap-1 text-sm text-[#475569] hover:text-[#13549d] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-5">
            {/* Title */}
            <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
              <label className="text-sm font-medium text-[#0a1128] mb-1.5 block">Headline *</label>
              <Input
                data-testid="blog-title-input"
                placeholder="Enter the article headline"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="h-11 text-lg font-serif"
              />
            </div>

            {/* Subtitle */}
            <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
              <label className="text-sm font-medium text-[#0a1128] mb-1.5 block">Sub Headline</label>
              <Input
                data-testid="blog-subtitle-input"
                placeholder="A brief subtitle or summary"
                value={subtitle}
                onChange={e => setSubtitle(e.target.value)}
                className="h-11"
              />
            </div>

            {/* Content */}
            <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
              <label className="text-sm font-medium text-[#0a1128] mb-1.5 block">Description *</label>
              <Textarea
                data-testid="blog-content-input"
                placeholder="Write your article content here... Use new lines for paragraphs."
                value={content}
                onChange={e => setContent(e.target.value)}
                rows={14}
                className="resize-y min-h-[200px]"
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Images */}
            <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
              <label className="text-sm font-medium text-[#0a1128] mb-3 flex items-center gap-1.5">
                <Image className="w-4 h-4 text-[#13549d]" /> Images
              </label>

              <div className="flex gap-2 mb-3">
                <Input
                  data-testid="image-url-input"
                  placeholder="Paste image URL"
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addImage())}
                  className="h-9 text-xs flex-1"
                />
                <Button
                  data-testid="add-image-btn"
                  type="button"
                  size="sm"
                  onClick={addImage}
                  className="h-9 bg-[#13549d] hover:bg-[#0f4480] text-white text-xs px-3"
                >
                  Add
                </Button>
              </div>

              {images.length > 0 && (
                <div className="space-y-2">
                  {images.map((img, i) => (
                    <div key={i} className="flex items-center gap-2 bg-slate-50 rounded-lg p-1.5">
                      <img src={img} alt="" className="w-10 h-10 rounded object-cover flex-shrink-0" />
                      <span className="text-[10px] text-[#475569] truncate flex-1">{img}</span>
                      <button
                        onClick={() => removeImage(i)}
                        className="text-red-400 hover:text-red-600 text-xs font-medium flex-shrink-0 px-1"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {images.length === 0 && <p className="text-xs text-[#475569]">No images added yet.</p>}
            </div>

            {/* External URL */}
            <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
              <label className="text-sm font-medium text-[#0a1128] mb-1.5 flex items-center gap-1.5">
                <Link2 className="w-4 h-4 text-[#13549d]" /> External URL
              </label>
              <Input
                data-testid="blog-url-input"
                placeholder="https://..."
                value={url}
                onChange={e => setUrl(e.target.value)}
                className="h-9 text-xs"
              />
            </div>

            {/* Status */}
            <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
              <label className="text-sm font-medium text-[#0a1128] mb-1.5 flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-[#13549d]" /> Status
              </label>
              <div className="flex gap-2">
                <button
                  data-testid="status-draft-btn"
                  onClick={() => setStatus('draft')}
                  className={`flex-1 text-xs font-medium py-2 rounded-lg border transition-colors ${
                    status === 'draft'
                      ? 'bg-[#d4af37]/10 border-[#d4af37]/30 text-[#d4af37]'
                      : 'bg-slate-50 border-slate-200 text-[#475569] hover:bg-slate-100'
                  }`}
                >
                  Draft
                </button>
                <button
                  data-testid="status-published-btn"
                  onClick={() => setStatus('published')}
                  className={`flex-1 text-xs font-medium py-2 rounded-lg border transition-colors ${
                    status === 'published'
                      ? 'bg-[#14ac84]/10 border-[#14ac84]/30 text-[#14ac84]'
                      : 'bg-slate-50 border-slate-200 text-[#475569] hover:bg-slate-100'
                  }`}
                >
                  Published
                </button>
              </div>
            </div>

            {/* Preview */}
            {title && (
              <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
                <p className="text-xs font-medium text-[#475569] uppercase tracking-wider mb-2">Preview</p>
                <h4 className="font-serif font-bold text-sm text-[#0a1128] mb-1">{title}</h4>
                {subtitle && <p className="text-xs text-[#475569]">{subtitle}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
