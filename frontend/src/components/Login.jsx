import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isReg, setIsReg] = useState(false);
  const [form, setForm] = useState({ 
    email: '', 
    password: '', 
    name: '', 
    role: 'student', 
    bio: '', 
    skills: '', 
    company: '' 
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isReg) {
        // Sends name, email, password, role, bio, skills, company
        await api.post('/auth/register', form);
        alert("Registration Successful! Please Login.");
        setIsReg(false);
      } else {
        const res = await api.post('/auth/login', { email: form.email, password: form.password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        localStorage.setItem('userId', res.data.id);
        navigate(res.data.role === 'alumni' ? '/alumni-admin' : '/dashboard');
      }
    } catch (err) { 
      alert("Error: " + (err.response?.data?.error || "Authentication failed")); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
          {isReg ? 'Create Account' : 'Welcome Back'}
        </h2>

        <div className="space-y-4">
          {isReg && (
            <input 
              required className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
              placeholder="Full Name" 
              onChange={e => setForm({...form, name: e.target.value})} 
            />
          )}

          <input 
            required type="email" className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
            placeholder="Email Address" 
            onChange={e => setForm({...form, email: e.target.value})} 
          />

          <input 
            required type="password" className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
            placeholder="Password" 
            onChange={e => setForm({...form, password: e.target.value})} 
          />

          {isReg && (
            <>
              <select 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
                onChange={e => setForm({...form, role: e.target.value})}
              >
                <option value="student">I am a Student</option>
                <option value="alumni">I am an Alumnus</option>
              </select>

              {/* NEW FIELDS ADDED HERE */}
              <input 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
                placeholder="Current Company (or University)" 
                onChange={e => setForm({...form, company: e.target.value})} 
              />

              <input 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
                placeholder="Skills (e.g. Python, React, SQL)" 
                onChange={e => setForm({...form, skills: e.target.value})} 
              />

              <textarea 
                className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none" 
                placeholder="Short Bio - Tell us about yourself" 
                rows="3"
                onChange={e => setForm({...form, bio: e.target.value})} 
              />
            </>
          )}
        </div>

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold mt-6 hover:bg-blue-700 transition">
          {isReg ? 'Register' : 'Login'}
        </button>

        <p className="mt-6 text-sm text-center text-gray-600">
          {isReg ? 'Already have an account?' : "Don't have an account?"}
          <span 
            className="ml-1 text-blue-500 font-semibold cursor-pointer hover:underline" 
            onClick={() => setIsReg(!isReg)}
          >
            {isReg ? 'Login here' : 'Register here'}
          </span>
        </p>
      </form>
    </div>
  );
}