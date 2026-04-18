import { useState, useEffect } from 'react';
import api from '../api';

export default function Profile() {
  const userId = localStorage.getItem('userId');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '', bio: '', skills: '', company: ''
  });

  useEffect(() => {
    // Fetch current data
    api.get(`/auth/profile/${userId}`)
      .then(res => {
        setFormData(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, [userId]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.patch(`/auth/profile/${userId}`, formData);
      alert("Profile updated successfully!");
    } catch (err) {
      alert("Update failed");
    }
  };

  if (loading) return <div className="text-center mt-10 text-gray-500 text-xl font-bold">Loading Profile...</div>;

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-white shadow-xl rounded-2xl border border-gray-100">
      <div className="flex items-center gap-4 mb-8">
        <div className="h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
          {formData.name[0]}
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Edit Profile</h2>
          <p className="text-gray-500 capitalize">{localStorage.getItem('role')} Account</p>
        </div>
      </div>

      <form onSubmit={handleUpdate} className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
          <input 
            value={formData.name} 
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            onChange={e => setForm({...formData, name: e.target.value})} 
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Company / University</label>
          <input 
            value={formData.company} 
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            onChange={e => setFormData({...formData, company: e.target.value})} 
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Skills (comma separated)</label>
          <input 
            value={formData.skills} 
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            placeholder="e.g. Python, React, SQL"
            onChange={e => setFormData({...formData, skills: e.target.value})} 
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Bio</label>
          <textarea 
            value={formData.bio} 
            rows="4"
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            onChange={e => setFormData({...formData, bio: e.target.value})} 
          />
        </div>

        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200">
          Save Changes
        </button>
      </form>
    </div>
  );
}