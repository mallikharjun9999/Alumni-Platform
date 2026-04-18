import { useState, useEffect } from 'react';
import api from '../api';

export default function JobBoard() {
  const [jobs, setJobs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null); // Tracks if we are editing
  const [formData, setFormData] = useState({
    title: '', company: '', location: '', description: '', apply_link: ''
  });

  const role = localStorage.getItem('role');
  const userId = localStorage.getItem('userId');

  const fetchJobs = async () => {
    const res = await api.get('/jobs');
    setJobs(res.data);
  };

  useEffect(() => { fetchJobs(); }, []);

  const handlePostOrUpdate = async (e) => {
    e.preventDefault();
    try {
      if (editingJob) {
        // UPDATE existing job
        await api.patch(`/jobs/${editingJob}`, { ...formData, userId });
      } else {
        // CREATE new job
        await api.post('/jobs', { ...formData, posted_by_id: userId });
      }
      closeModal();
      fetchJobs();
    } catch (err) { alert("Operation failed"); }
  };

  const handleDelete = async (jobId) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      await api.delete(`/jobs/${jobId}?userId=${userId}`);
      fetchJobs();
    }
  };

  const openEditModal = (job) => {
    setEditingJob(job.id);
    setFormData({
      title: job.title, company: job.company, 
      location: job.location, description: job.description, 
      apply_link: job.apply_link
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingJob(null);
    setFormData({ title: '', company: '', location: '', description: '', apply_link: '' });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Job Board</h2>
        {role === 'alumni' && (
          <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">
            + Post a Job
          </button>
        )}
      </div>

      <div className="grid gap-6">
        {jobs.map(job => (
          <div key={job.id} className="bg-white p-6 rounded-xl border shadow-sm relative">
            <div className="flex justify-between">
              <div>
                <h3 className="text-xl font-bold text-blue-700">{job.title}</h3>
                <p className="font-medium text-gray-700">{job.company} • {job.location}</p>
              </div>
              
              {/* EDIT/DELETE BUTTONS: Only show if the logged-in user is the owner */}
              {parseInt(userId) === job.posted_by_id && (
                <div className="flex gap-2">
                  <button onClick={() => openEditModal(job)} className="text-blue-500 text-sm font-bold hover:underline">Edit</button>
                  <button onClick={() => handleDelete(job.id)} className="text-red-500 text-sm font-bold hover:underline">Delete</button>
                </div>
              )}
            </div>

            <p className="mt-4 text-gray-600">{job.description}</p>
            <a href={job.apply_link} target="_blank" className="inline-block mt-4 text-blue-600 font-bold">Apply Now →</a>
          </div>
        ))}
      </div>

      {/* --- MODAL (Handles both Create and Edit) --- */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">{editingJob ? 'Edit Job' : 'Post New Job'}</h3>
            <form onSubmit={handlePostOrUpdate} className="space-y-4">
              <input required value={formData.title} placeholder="Job Title" className="w-full border p-2 rounded" onChange={e => setFormData({...formData, title: e.target.value})} />
              <input required value={formData.company} placeholder="Company Name" className="w-full border p-2 rounded" onChange={e => setFormData({...formData, company: e.target.value})} />
              <input value={formData.location} placeholder="Location" className="w-full border p-2 rounded" onChange={e => setFormData({...formData, location: e.target.value})} />
              <textarea value={formData.description} placeholder="Description" className="w-full border p-2 rounded" rows="3" onChange={e => setFormData({...formData, description: e.target.value})} />
              <input required value={formData.apply_link} placeholder="Application Link" className="w-full border p-2 rounded" onChange={e => setFormData({...formData, apply_link: e.target.value})} />
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-bold">{editingJob ? 'Save Changes' : 'Post'}</button>
                <button type="button" onClick={closeModal} className="flex-1 bg-gray-200 py-2 rounded-lg font-bold">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}