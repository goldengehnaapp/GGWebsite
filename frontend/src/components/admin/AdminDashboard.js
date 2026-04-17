import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, EyeOff, LogOut, FileText, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import GGLogo from '../landing/GGLogo';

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

function getAuthHeaders() {
  const token = localStorage.getItem('gg_admin_token');
  return { Authorization: `Bearer ${token}` };
}

export default function AdminDashboard() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('gg_admin_user');
    if (!stored) { navigate('/admin/login'); return; }
    setUser(JSON.parse(stored));
    fetchBlogs();
  }, [navigate]);

  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get(`${API}/admin/blogs`, { headers: getAuthHeaders() });
      setBlogs(data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem('gg_admin_token');
        localStorage.removeItem('gg_admin_user');
        navigate('/admin/login');
      }
    }
    setLoading(false);
  };

  const handleDelete = async (blogId) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    try {
      await axios.delete(`${API}/admin/blogs/${blogId}`, { headers: getAuthHeaders() });
      setBlogs(blogs.filter(b => b.id !== blogId));
    } catch (err) {
      alert('Failed to delete blog');
    }
  };

  const togglePublish = async (blog) => {
    const newStatus = blog.status === 'published' ? 'draft' : 'published';
    try {
      await axios.put(`${API}/admin/blogs/${blog.id}`, { status: newStatus }, { headers: getAuthHeaders() });
      setBlogs(blogs.map(b => b.id === blog.id ? { ...b, status: newStatus } : b));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('gg_admin_token');
    localStorage.removeItem('gg_admin_user');
    navigate('/admin/login');
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const publishedCount = blogs.filter(b => b.status === 'published').length;
  const draftCount = blogs.filter(b => b.status === 'draft').length;

  return (
    <div data-testid="admin-dashboard" className="min-h-screen bg-[#f8fafc]">
      {/* Sidebar / Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <GGLogo size={36} />
            <div>
              <span className="font-serif font-bold text-sm text-[#0a1128] block leading-tight">Golden Gehna</span>
              <span className="text-[10px] text-[#475569] uppercase tracking-wider">Blog CMS</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#475569] hidden sm:block">{user?.email}</span>
            <Button
              data-testid="admin-logout-btn"
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-[#475569] hover:text-red-600"
            >
              <LogOut className="w-4 h-4 mr-1" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#13549d]/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#13549d]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0a1128]">{blogs.length}</p>
                <p className="text-xs text-[#475569]">Total Articles</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#14ac84]/10 flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#14ac84]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0a1128]">{publishedCount}</p>
                <p className="text-xs text-[#475569]">Published</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 flex items-center justify-center">
                <EyeOff className="w-5 h-5 text-[#d4af37]" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#0a1128]">{draftCount}</p>
                <p className="text-xs text-[#475569]">Drafts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-serif text-xl md:text-2xl font-bold text-[#0a1128]">Manage Articles</h1>
          <Button
            data-testid="create-blog-btn"
            onClick={() => navigate('/admin/blog/new')}
            className="bg-[#14ac84] hover:bg-[#108c6a] text-white rounded-lg h-10"
          >
            <Plus className="w-4 h-4 mr-1.5" /> New Article
          </Button>
        </div>

        {/* Blog List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-[#13549d] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
            <LayoutDashboard className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-[#0a1128] mb-1">No articles yet</h3>
            <p className="text-sm text-[#475569] mb-4">Create your first blog article to get started.</p>
            <Button onClick={() => navigate('/admin/blog/new')} className="bg-[#14ac84] hover:bg-[#108c6a] text-white rounded-lg">
              <Plus className="w-4 h-4 mr-1.5" /> Create Article
            </Button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-[#f8fafc]">
                    <th className="text-left text-xs font-semibold text-[#475569] uppercase tracking-wider px-5 py-3">Article</th>
                    <th className="text-left text-xs font-semibold text-[#475569] uppercase tracking-wider px-5 py-3 hidden md:table-cell">Date</th>
                    <th className="text-left text-xs font-semibold text-[#475569] uppercase tracking-wider px-5 py-3">Status</th>
                    <th className="text-right text-xs font-semibold text-[#475569] uppercase tracking-wider px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map(blog => (
                    <tr key={blog.id} data-testid={`admin-blog-row-${blog.id}`} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {blog.images && blog.images[0] ? (
                            <img src={convertImageUrl(blog.images[0])} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-[#13549d]/5 flex items-center justify-center flex-shrink-0">
                              <FileText className="w-4 h-4 text-[#13549d]" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0a1128] truncate max-w-[300px]">{blog.title}</p>
                            {blog.subtitle && <p className="text-xs text-[#475569] truncate max-w-[300px]">{blog.subtitle}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className="text-xs text-[#475569]">{formatDate(blog.created_at)}</span>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          data-testid={`toggle-status-${blog.id}`}
                          onClick={() => togglePublish(blog)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            blog.status === 'published'
                              ? 'bg-[#14ac84]/10 text-[#14ac84] hover:bg-[#14ac84]/20'
                              : 'bg-[#d4af37]/10 text-[#d4af37] hover:bg-[#d4af37]/20'
                          }`}
                        >
                          {blog.status === 'published' ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          {blog.status === 'published' ? 'Published' : 'Draft'}
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            data-testid={`edit-blog-${blog.id}`}
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate(`/admin/blog/${blog.id}/edit`)}
                            className="h-8 w-8 p-0 text-[#475569] hover:text-[#13549d]"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            data-testid={`delete-blog-${blog.id}`}
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDelete(blog.id)}
                            className="h-8 w-8 p-0 text-[#475569] hover:text-red-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
