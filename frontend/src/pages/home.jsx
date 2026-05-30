import { useEffect, useState } from 'react';
import API from '../api/axios';
import PostCard from '../components/PostCard';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => { API.get('/posts').then(r => setPosts(r.data)); }, []);

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 style={{ fontSize: 32, fontWeight: 700, margin: '24px 0 8px' }}>Latest Posts</h1>
      <input placeholder="🔍 Search posts..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 24 }} />
      {filtered.length === 0 ? <p style={{ color: '#9ca3af' }}>No posts found.</p>
        : filtered.map(p => <PostCard key={p._id} post={p} />)}
    </div>
  );
}