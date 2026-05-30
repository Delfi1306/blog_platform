import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      const { data } = await API.post('/auth/login', form);
      login(data);
      navigate('/');
    } catch (err) { setError(err.response?.data?.message || 'Login failed'); }
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: '60px auto' }}>
      <h2 style={{ fontSize: 24, marginBottom: 20 }}>Sign In</h2>
      {error && <p className="error">{error}</p>}
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={handle} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handle} />
      <button className="btn-primary" style={{ width: '100%', padding: 12 }} onClick={submit}>Login</button>
      <p style={{ textAlign: 'center', marginTop: 14, fontSize: 14 }}>
        No account? <Link to="/register" style={{ color: '#4f46e5' }}>Register</Link>
      </p>
    </div>
  );
}