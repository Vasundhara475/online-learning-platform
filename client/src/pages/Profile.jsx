import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';

const ALL_INTERESTS = ['Web Development', 'Backend Development', 'Data Science', 'Design',
                       'Cloud Computing', 'DevOps', 'Mobile Development', 'Cybersecurity'];
const ALL_SKILLS    = ['JavaScript', 'Python', 'React', 'Node.js', 'CSS', 'HTML',
                       'SQL', 'Git', 'Docker', 'TypeScript', 'Java', 'C++',
                       'Swift', 'Kotlin', 'AWS', 'Linux', 'MongoDB', 'GraphQL'];

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    interests: user?.interests || [],
    skills: user?.skills || []
  });
  const [msg, setMsg] = useState('');
  const [saving, setSaving] = useState(false);

  const toggle = (field, item) => {
    const list = form[field];
    setForm({ ...form, [field]: list.includes(item) ? list.filter(x => x !== item) : [...list, item] });
  };

  const handleSave = async () => {
    setSaving(true);
    setMsg('');
    try {
      const { data } = await updateProfile(form);
      updateUser(data.user);
      setMsg('✅ Profile updated!');
    } catch {
      setMsg('❌ Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">👤 My Profile</h1>
        <p className="text-gray-400">Manage your account and learning preferences</p>
      </div>

      {/* Avatar card */}
      <div className="card flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold flex-shrink-0">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="font-bold text-white text-xl">{user?.name}</h2>
          <p className="text-gray-400 text-sm">📧 {user?.email}</p>
          <p className="text-gray-500 text-xs mt-1">🎓 Student · Member since {new Date(user?.createdAt || Date.now()).getFullYear()}</p>
        </div>
      </div>

      {msg && (
        <div className={`p-3 rounded-xl text-sm border ${msg.startsWith('✅') ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
          {msg}
        </div>
      )}

      <div className="card space-y-5">
        <h3 className="font-bold text-white">✏️ Edit Profile</h3>

        <div>
          <label className="block text-sm text-gray-400 mb-1.5">👤 Name</label>
          <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
            className="input-dark" />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1.5">📝 Bio</label>
          <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })}
            className="input-dark resize-none" rows={3} placeholder="Tell us about yourself..." />
        </div>

        {/* Interests */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">🎯 Learning Interests</label>
          <p className="text-xs text-gray-600 mb-2">These power your recommendations</p>
          <div className="flex flex-wrap gap-2">
            {ALL_INTERESTS.map(item => (
              <button key={item} type="button" onClick={() => toggle('interests', item)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                  ${form.interests.includes(item)
                    ? 'bg-purple-600/30 border-purple-500 text-purple-300'
                    : 'bg-dark-700 border-white/10 text-gray-400 hover:border-purple-500/40'}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">💡 Skills</label>
          <p className="text-xs text-gray-600 mb-2">Skills you already know</p>
          <div className="flex flex-wrap gap-2">
            {ALL_SKILLS.map(item => (
              <button key={item} type="button" onClick={() => toggle('skills', item)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                  ${form.skills.includes(item)
                    ? 'bg-pink-600/30 border-pink-500 text-pink-300'
                    : 'bg-dark-700 border-white/10 text-gray-400 hover:border-pink-500/40'}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleSave} disabled={saving} className="btn-primary disabled:opacity-50">
          {saving ? '⏳ Saving...' : '💾 Save Changes'}
        </button>
      </div>
    </div>
  );
}