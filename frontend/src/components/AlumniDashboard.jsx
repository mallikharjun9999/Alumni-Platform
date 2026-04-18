import { useEffect, useState } from 'react';
import api from '../api';

export default function AlumniDashboard() {
  const [requests, setRequests] = useState([]);
  const alumniId = localStorage.getItem('userId');

  const fetchRequests = async () => {
    const res = await api.get(`/alumni/requests/${alumniId}`);
    setRequests(res.data);
  };

  useEffect(() => { fetchRequests(); }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/alumni/requests/${id}`, { status });
    fetchRequests();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Pending Mentorship Requests</h2>
      {requests.length === 0 ? <p className="text-gray-500">No new requests.</p> : (
        <div className="space-y-4">
          {requests.map(req => (
            <div key={req.id} className="bg-white p-4 border rounded-lg flex justify-between items-center">
              <div>
                <p className="font-bold text-lg">{req.name}</p>
                <p className="text-gray-600 italic">"{req.message}"</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => updateStatus(req.id, 'accepted')} className="bg-green-500 text-white px-4 py-2 rounded">Accept</button>
                <button onClick={() => updateStatus(req.id, 'rejected')} className="bg-red-500 text-white px-4 py-2 rounded">Decline</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}