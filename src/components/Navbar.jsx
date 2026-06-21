import React from 'react';
import { Landmark, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ currentUser, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/'); 
  };

  if (!currentUser) return null; 

  return (
    <nav className="bg-indigo-900 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO SECTION UPDATED HERE */}
        <div className="flex items-center gap-2">
          <Landmark className="text-emerald-400" size={28} />
          <h1 className="text-xl font-black tracking-wide">LOK-SETU</h1>
          <span className="ml-4 px-2 py-1 bg-indigo-800 text-xs rounded border border-indigo-700">
            Role: {currentUser.role}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-semibold text-sm">Welcome, {currentUser.name}</span>
          <button onClick={handleLogout} className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 px-3 py-1.5 rounded text-sm font-bold transition">
            <LogOut size={16}/> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}