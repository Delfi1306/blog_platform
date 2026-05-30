import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

export default function CommentBox({ postId, comments, setComments }) {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const submit = async () => {
    if (!text.trim()) return;
    try {
      const { data } = await API.post(`/comments/${postId}`, { text });
      setComments([...comments, data]);
      setText('');
    } catch (err) { setError(err.response?.data?.message || 'Error'); }
  };

  const remove = async (id) => {
    try {
      await API.delete(`/comments/${id}`);
      setComments(comments.filter(c => c._id !== id));
    } catch (err) { setError('Cannot delete'); }
  };

  return (
    <div>
      <h3 style={{ fontSize: 20, margin: '32px 0 16px' }}>Comments ({comments.length})</h3>
      {comments.map(c => (
        <div key={c._id} className="card" style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <strong style={{ fontSize: 14 }}>{c.author?.name}</strong>
            <span style={{ fontSize: 12, color: '#9ca3af' }}>{new Date(c.createdAt).toLocaleDateString()}</span>
          </div>
          <p style={{ fontSize: 15, color: '#374151' }}>{c.text}</p>
          {user?._id === c.author?._id && (
            <button onClick={() => remove(c._id)} className="btn-danger" style={{ marginTop: 8, padding: '5px 12px', fontSize: 12 }}>Delete</button>
          )}
        </div>
      ))}
      {user ? (
        <div className="card" style={{ marginTop: 16 }}>
          <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Add a comment</p>
          {error && <p className="error">{error}</p>}
          <textarea value={text} onChange={e => setText(e.target.value)} rows={3} placeholder="Write your comment..." />
          <button className="btn-primary" onClick={submit}>Post Comment</button>
        </div>
      ) : (
        <p style={{ color: '#6b7280', marginTop: 16, fontSize: 14 }}>Login to leave a comment.</p>
      )}
    </div>
  );
}