import { useEffect, useState } from 'react';
import api from '../api';

export default function CommunityFeed() {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const userId = localStorage.getItem('userId');

  const fetchPosts = () => api.get('/posts').then(res => setPosts(res.data));
  useEffect(() => { fetchPosts(); }, []);

  const handlePost = async (e) => {
    e.preventDefault();
    await api.post('/posts', { user_id: userId, content });
    setContent("");
    fetchPosts();
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <form onSubmit={handlePost} className="mb-8">
        <textarea 
          className="w-full border p-3 rounded-lg" 
          placeholder="What's on your mind?" 
          value={content}
          onChange={e => setContent(e.target.value)}
        />
        <button className="mt-2 bg-blue-600 text-white px-6 py-2 rounded-lg">Post</button>
      </form>
      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="bg-white p-4 border rounded-lg shadow-sm">
            <p className="font-bold text-blue-600">{post.name} <span className="text-gray-400 font-normal text-xs uppercase ml-2">{post.role}</span></p>
            <p className="mt-2 text-gray-800">{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}