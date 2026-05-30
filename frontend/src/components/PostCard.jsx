import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  const excerpt = post.content.length > 150 ? post.content.slice(0, 150) + '…' : post.content;
  return (
    <div className="card">
      <div style={{ marginBottom: 8 }}>
        {post.tags?.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
      <h2 style={{ fontSize: 20, marginBottom: 6 }}>
        <Link to={`/posts/${post._id}`} style={{ color: '#1e1b4b', textDecoration: 'none' }}>{post.title}</Link>
      </h2>
      <p style={{ color: '#6b7280', fontSize: 15, lineHeight: 1.6, marginBottom: 12 }}>{excerpt}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#9ca3af' }}>
        <span>By <strong style={{ color: '#374151' }}>{post.author?.name}</strong></span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
      <div style={{ marginTop: 8, fontSize: 13, color: '#6b7280' }}>
        ♡ {post.likes?.length || 0} likes
      </div>
    </div>
  );
}