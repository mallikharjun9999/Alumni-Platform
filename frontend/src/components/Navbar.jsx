import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token) return null;

  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-lg">
      <div className="flex gap-6">
        <h1 className="font-bold text-xl">AlumniPortal</h1>
        <Link to={role === 'alumni' ? '/alumni-admin' : '/dashboard'} className="hover:underline">Dashboard</Link>
        <Link to="/feed" className="hover:underline">Feed</Link>
        <Link to="/jobs" className="hover:underline">Jobs</Link>
        <Link to="/profile" className="hover:text-blue-200">My Profile</Link>
      </div>
      <button onClick={() => { localStorage.clear(); navigate('/'); }} className="bg-red-500 px-3 py-1 rounded text-sm">Logout</button>
    </nav>
  );
}