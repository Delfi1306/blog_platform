import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import CommentBox from '../components/CommentBox';

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    API.get(`/posts/${id}`).then(r => {
      setPost(r.data);
      setLiked(user && r.data.likes.includes(user._id));
    });
    API.get(`/comments/${id}`).then(r => setComments(r.data));
  }, [id]);

  const toggleLike = async () => {
    if (!user) return;
    const { data } = await API.put(`/posts/${id}/like`);
    setPost(p => ({ ...p, likes: data.likes }));
    setLiked(!liked);
  };

  const deletePost = async () => {
    if (!window.confirm('Delete this post?')) return;
    await API.delete(`/posts/${id}`);
    navigate('/');
  };

  if (!post) return <p style={{ padding: 32 }}>Loading...</p>;

  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      <Link to="/" style={{ color: '#4f46e5', fontSize: 14, display: 'block', marginBottom: 20 }}>← Back to feed</Link>
      <div className="card">
        <div style={{ marginBottom: 10 }}>
          {post.tags?.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
        <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.3, marginBottom: 12 }}>{post.title}</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, fontSize: 14, color: '#6b7280' }}>
          <strong style={{ color: '#374151' }}>{post.author?.name}</strong>
          <span>·</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <p style={{ fontSize: 17, lineHeight: 1.85, color: '#374151', whiteSpace: 'pre-wrap', marginBottom: 28 }}>{post.content}</p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={toggleLike} style={{ background: liked ? '#eef2ff' : '#f3f4f6', color: liked ? '#4f46e5' : '#555', border: `1px solid ${liked ? '#c7d2fe' : '#ddd'}`, borderRadius: 8, padding: '8px 16px', fontWeight: 600 }}>
            {liked ? '♥' : '♡'} {post.likes?.length || 0} Likes
          </button>
          {user?._id === post.author?._id && (
            <>
              <Link to={`/edit/${post._id}`}><button style={{ background: '#eef2ff', color: '#4f46e5', border: '1px solid #c7d2fe', borderRadius: 8, padding: '8px 16px' }}>✏ Edit</button></Link>
              <button className="btn-danger" style={{ padding: '8px 16px' }} onClick={deletePost}>🗑 Delete</button>
            </>
          )}
        </div>
      </div>
      <CommentBox postId={id} comments={comments} setComments={setComments} />
    </div>
  );
}