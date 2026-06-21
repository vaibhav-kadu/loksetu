import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './supabaseClient';

// Components
import Navbar from './components/Navbar';
import RoleSelector from './pages/RoleSelector';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ChairmanDashboard from './pages/ChairmanDashboard';
import PADesk from './pages/PADesk';
import DepartmentDesk from './pages/DepartmentDesk';
import FeedbackDesk from './pages/FeedbackDesk';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [tickets, setTickets] = useState([]);

  // FETCH & SYNC LIVE DATA
  const fetchDatabase = async () => {
    const { data: uData } = await supabase.from('users').select('*');
    if (uData) setUsers(uData);

    const { data: tData } = await supabase.from('tickets').select('*').order('created_at', { ascending: false });
    if (tData) setTickets(tData);
  };

  // Run this when the app first loads
  useEffect(() => {
    fetchDatabase();

    // ⚡ BULLETPROOF REAL-TIME LISTENER ⚡
    // If ANY change happens in the database, instantly re-fetch the clean list!
    const ticketChannel = supabase.channel('realtime-tickets')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tickets' }, () => {
        fetchDatabase(); 
      }).subscribe();

    return () => supabase.removeChannel(ticketChannel);
  }, []);

  const ProtectedRoute = ({ children, allowedRole }) => {
    if (!currentUser || currentUser.role !== allowedRole) return <Navigate to="/" replace />;
    return children;
  };

  return (
    <BrowserRouter>
      {currentUser && <Navbar currentUser={currentUser} onLogout={() => setCurrentUser(null)} />}
      <main className={currentUser ? "max-w-7xl mx-auto p-6" : ""}>
        <Routes>
          <Route path="/" element={<RoleSelector />} />
          <Route path="/login/:role" element={<Login onLogin={setCurrentUser} />} />
          
          <Route path="/admin" element={<ProtectedRoute allowedRole="ADMIN"><AdminDashboard tickets={tickets} users={users} fetchUsers={fetchDatabase} /></ProtectedRoute>} />
          <Route path="/chairman" element={<ProtectedRoute allowedRole="CHAIRMAN"><ChairmanDashboard tickets={tickets} users={users}/></ProtectedRoute>} />
          <Route path="/pa" element={<ProtectedRoute allowedRole="PA"><PADesk tickets={tickets} users={users} /></ProtectedRoute>} />
          <Route path="/department" element={<ProtectedRoute allowedRole="DEPARTMENT"><DepartmentDesk tickets={tickets} users={users} currentUser={currentUser} /></ProtectedRoute>} />
          <Route path="/feedback" element={<ProtectedRoute allowedRole="FEEDBACK"><FeedbackDesk tickets={tickets} users={users} /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}