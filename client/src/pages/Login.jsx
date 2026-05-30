import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await loginUser(form);
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || '❌ Login failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => setForm({ email: 'demo@learnify.com', password: 'demo1234' });

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center px-4">
      {/* Background blur orbs */}
      <div className="fixed top-20 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-20 right-10 w-72 h-72 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 animate-float inline-block">🎓</div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            LearnifyAI
          </h1>
          <p className="text-gray-400 mt-2">Welcome back, learner! 👋</p>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-white mb-6">🔐 Sign In</h2>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">📧 Email</label>
              <input
                type="email" name="email" value={form.email} onChange={handleChange}
                className="input-dark" placeholder="you@example.com" required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">🔑 Password</label>
              <input
                type="password" name="password" value={form.password} onChange={handleChange}
                className="input-dark" placeholder="••••••••" required
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
              {loading ? '⏳ Signing in...' : '🚀 Sign In'}
            </button>
          </form>

          <div className="mt-4">
            <button onClick={fillDemo} className="btn-secondary w-full text-sm">
              🎭 Try Demo Account
            </button>
          </div>

          <p className="text-center text-gray-400 text-sm mt-5">
            Don't have an account?{' '}
            <Link to="/register" className="text-purple-400 hover:text-pink-400 font-medium transition-colors">
              Sign up free ✨
            </Link>
          </p>
        </div>

        {/* Demo creds card */}
        <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl text-xs text-blue-300">
          <p className="font-semibold mb-1">🔑 Demo Credentials:</p>
          <p>📧 demo@learnify.com</p>
          <p>🔑 demo1234</p>
        </div>
      </div>
    </div>
  );
}