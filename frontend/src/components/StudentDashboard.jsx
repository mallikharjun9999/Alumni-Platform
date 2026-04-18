import { useEffect, useState } from 'react';
import api from '../api';

export default function StudentDashboard() {
  const [alumni, setAlumni] = useState([]);

  useEffect(() => {
    api.get('/alumni').then(res => setAlumni(res.data));
  }, []);

  const handleConnect = async (alumniId) => {
    const studentId = localStorage.getItem('userId');
    const message = prompt("Enter a short message for the mentor:");
    if (!message) return;

    try {
      await api.post('/alumni/requests', { student_id: studentId, alumni_id: alumniId, message });
      alert("Mentorship request sent successfully!");
    } catch (err) {
      alert("Failed to send request.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Alumni Directory</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {alumni.map(a => (
          <div key={a.id} className="bg-white border p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold">{a.name}</h3>
            <p className="text-blue-600 font-semibold">{a.company}</p>
            <p className="text-gray-600 text-sm my-2">{a.bio}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {a.skills?.split(',').map(s => (
                <span key={s} className="bg-gray-100 text-xs px-2 py-1 rounded">{s.trim()}</span>
              ))}
            </div>
            <button 
              onClick={() => handleConnect(a.id)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Connect
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}