import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '', tags: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      const { data } = await API.post('/posts', { ...form, tags });
      navigate(`/posts/${data._id}`);
    } catch (err) { setError(err.response?.data?.message || 'Failed to create post'); }
  };

  return (
    <div className="card" style={{ maxWidth: 680, margin: '32px auto' }}>
      <h2 style={{ fontSize: 26, marginBottom: 20 }}>Write a Post</h2>
      {error && <p className="error">{error}</p>}
      <label style={{ fontWeight: 600, fontSize: 13 }}>TITLE</label>
      <input name="title" placeholder="Your post title..." value={form.title} onChange={handle} />
      <label style={{ fontWeight: 600, fontSize: 13 }}>CONTENT</label>
      <textarea name="content" rows={10} placeholder="Write your post here..." value={form.content} onChange={handle} style={{ resize: 'vertical' }} />
      <label style={{ fontWeight: 600, fontSize: 13 }}>TAGS (comma separated)</label>
      <input name="tags" placeholder="React, Node.js, Tutorial" value={form.tags} onChange={handle} />
      <button className="btn-primary" style={{ width: '100%', padding: 12 }} onClick={submit}>Publish Post</button>
    </div>
  );
}