import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '0 24px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
      <Link to="/" style={{ fontWeight: 700, fontSize: 20, color: '#4f46e5', textDecoration: 'none' }}>✦ BlogSpace</Link>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        {user ? (
          <>
            <span style={{ fontSize: 14, color: '#555' }}>Hi, {user.name.split(' ')[0]}</span>
            <Link to="/create"><button className="btn-primary" style={{ padding: '7px 14px' }}>+ Write</button></Link>
            <button className="btn-outline" onClick={handleLogout} style={{ padding: '7px 14px' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"><button className="btn-outline" style={{ padding: '7px 14px' }}>Login</button></Link>
            <Link to="/register"><button className="btn-primary" style={{ padding: '7px 14px' }}>Register</button></Link>
          </>
        )}
      </div>
    </nav>
  );
}