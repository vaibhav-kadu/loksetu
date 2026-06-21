import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { User, Lock } from 'lucide-react';

export default function Login({ onLogin }) {
  const { role } = useParams();
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // HARDCODED ADMIN LOGIC (No DB Check)
    if (role === 'ADMIN') {
      if (userId === 'admin' && password === 'admin') {
        onLogin({ id: 0, username: 'admin', name: 'Master Admin', role: 'ADMIN' });
        navigate('/admin');
      } else {
        setError('Invalid Admin Credentials');
      }
      setLoading(false);
      return;
    }

    // ALL OTHER ROLES (Check Supabase DB)
    const { data: users, error: dbError } = await supabase
      .from('users')
      .select('*')
      .eq('username', userId)
      .eq('password', password)
      .eq('role', role);

    if (users && users.length > 0) {
      onLogin(users[0]);
      navigate(`/${role.toLowerCase()}`);
    } else {
      setError('Invalid ID or Password for this Role.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-800 p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-black text-center mb-2">Login: {role}</h2>
        <p className="text-center text-slate-500 text-sm mb-6">Enter your authorized credentials</p>
        
        {error && <p className="bg-rose-100 text-rose-700 p-3 rounded mb-4 text-sm font-bold text-center border">{error}</p>}
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-3 text-slate-400" size={18} />
            <input required type="text" value={userId} onChange={e=>setUserId(e.target.value)} className="w-full pl-10 p-3 border rounded bg-slate-50" placeholder="User ID" />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
            <input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full pl-10 p-3 border rounded bg-slate-50" placeholder="Password" />
          </div>
          <button disabled={loading} type="submit" className="w-full bg-indigo-600 text-white font-bold p-3 rounded hover:bg-indigo-700">
            {loading ? 'Verifying Database...' : 'Secure Login'}
          </button>
        </form>
        <button onClick={() => navigate('/')} className="mt-4 w-full text-sm font-bold text-slate-500 hover:text-slate-800">← Back to Portals</button>
      </div>
    </div>
  );
}