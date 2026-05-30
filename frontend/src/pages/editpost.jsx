import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', content: '', tags: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    API.get(`/posts/${id}`).then(r => {
      setForm({ title: r.data.title, content: r.data.content, tags: r.data.tags.join(', ') });
    });
  }, [id]);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      await API.put(`/posts/${id}`, { ...form, tags });
      navigate(`/posts/${id}`);
    } catch (err) { setError(err.response?.data?.message || 'Update failed'); }
  };

  return (
    <div className="card" style={{ maxWidth: 680, margin: '32px auto' }}>
      <h2 style={{ fontSize: 26, marginBottom: 20 }}>Edit Post</h2>
      {error && <p className="error">{error}</p>}
      <label style={{ fontWeight: 600, fontSize: 13 }}>TITLE</label>
      <input name="title" value={form.title} onChange={handle} />
      <label style={{ fontWeight: 600, fontSize: 13 }}>CONTENT</label>
      <textarea name="content" rows={10} value={form.content} onChange={handle} style={{ resize: 'vertical' }} />
      <label style={{ fontWeight: 600, fontSize: 13 }}>TAGS</label>
      <input name="tags" value={form.tags} onChange={handle} />
      <button className="btn-primary" style={{ width: '100%', padding: 12 }} onClick={submit}>Save Changes</button>
    </div>
  );
}