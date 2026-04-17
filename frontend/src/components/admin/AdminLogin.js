import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import axios from 'axios';
import GGLogo from '../landing/GGLogo';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/auth/login`, { email, password }, { withCredentials: true });
      if (data.role !== 'admin') {
        setError('Access denied. Admin account required.');
        setLoading(false);
        return;
      }
      localStorage.setItem('gg_admin_token', data.token);
      localStorage.setItem('gg_admin_user', JSON.stringify(data));
      navigate('/admin/dashboard');
    } catch (err) {
      const detail = err.response?.data?.detail;
      if (typeof detail === 'string') setError(detail);
      else if (Array.isArray(detail)) setError(detail.map(e => e.msg || '').join(' '));
      else setError('Login failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div data-testid="admin-login-page" className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <GGLogo size={56} className="mb-3" />
          <h1 className="font-serif text-xl font-bold text-[#0a1128]">Admin Portal</h1>
          <p className="text-sm text-[#475569]">Sign in to manage your blog</p>
        </div>

        {/* Form */}
        <form
          data-testid="admin-login-form"
          onSubmit={handleLogin}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8"
        >
          {error && (
            <div data-testid="login-error" className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#0a1128] mb-1.5 block">Email</label>
              <Input
                data-testid="login-email-input"
                type="email"
                placeholder="admin@goldengehna.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="h-11"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-[#0a1128] mb-1.5 block">Password</label>
              <div className="relative">
                <Input
                  data-testid="login-password-input"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="h-11 pr-10"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#0a1128]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <Button
            data-testid="login-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full mt-6 h-11 bg-[#14ac84] hover:bg-[#108c6a] text-white rounded-lg font-medium"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <span className="flex items-center gap-2"><LogIn className="w-4 h-4" /> Sign In</span>
            )}
          </Button>
        </form>

        <p className="text-center text-xs text-[#475569] mt-6">
          <a href="/" className="hover:text-[#13549d] transition-colors">&larr; Back to website</a>
        </p>
      </div>
    </div>
  );
}
