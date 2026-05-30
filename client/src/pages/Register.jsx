import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

const INTERESTS = ['Web Development', 'Backend Development', 'Data Science', 'Design',
                   'Cloud Computing', 'DevOps', 'Mobile Development', 'Cybersecurity'];
const SKILLS    = ['JavaScript', 'Python', 'React', 'Node.js', 'CSS', 'HTML',
                   'SQL', 'Git', 'Docker', 'TypeScript', 'Java', 'C++'];

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    interests: [], skills: []
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toggleItem = (field, item) => {
    const list = form[field];
    setForm({
      ...form,
      [field]: list.includes(item) ? list.filter(x => x !== item) : [...list, item]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) return setError('❌ Password must be at least 6 characters');
    setLoading(true);
    try {
      const { data } = await registerUser(form);
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || '❌ Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center px-4 py-10">
      <div className="fixed top-20 right-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-20 left-10 w-72 h-72 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 animate-float inline-block">🚀</div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Join LearnifyAI
          </h1>
          <p className="text-gray-400 mt-2">Start your learning journey today ✨</p>
        </div>

        <div className="card">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-4 text-red-400 text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-400 mb-1.5">👤 Full Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  className="input-dark" placeholder="John Doe" required />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-sm font-medium text-gray-400 mb-1.5">📧 Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange}
                  className="input-dark" placeholder="you@example.com" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">🔑 Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange}
                className="input-dark" placeholder="Min 6 characters" required />
            </div>

            {/* Interests */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">🎯 Interests (pick any)</label>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map(item => (
                  <button key={item} type="button" onClick={() => toggleItem('interests', item)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200
                      ${form.interests.includes(item)
                        ? 'bg-purple-600/30 border-purple-500 text-purple-300'
                        : 'bg-dark-700 border-white/10 text-gray-400 hover:border-purple-500/50'}`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">💡 Skills (pick any)</label>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map(item => (
                  <button key={item} type="button" onClick={() => toggleItem('skills', item)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200
                      ${form.skills.includes(item)
                        ? 'bg-pink-600/30 border-pink-500 text-pink-300'
                        : 'bg-dark-700 border-white/10 text-gray-400 hover:border-pink-500/50'}`}>
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
              {loading ? '⏳ Creating account...' : '🎉 Create Account'}
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-purple-400 hover:text-pink-400 font-medium transition-colors">
              Sign in 🔑
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}