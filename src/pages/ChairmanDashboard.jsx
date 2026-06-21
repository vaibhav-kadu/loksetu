import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import TicketModal from '../components/TicketModal';
import { Loader2 } from 'lucide-react';

export default function ChairmanDashboard({ tickets, users }) {
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [processingId, setProcessingId] = useState(null); // Tracks which button is loading
  
  const pendingTickets = tickets.filter(t => t.status === 'CREATED');

  const handlePass = async (ticket) => {
    setProcessingId(ticket.id); // Turn on loader for this specific ticket
    const targetDeptName = users.find(u=>u.username===ticket.targetDept)?.deptName || ticket.targetDept;
    const newHistory = [`Chairman PASSED ticket. Sent to ${targetDeptName}.`, ...ticket.history];
    
    await supabase.from('tickets').update({ status: 'ASSIGNED', history: newHistory }).eq('id', ticket.id);
    setProcessingId(null); // Turn off loader
  };

  // Helper component for Kanban Columns
  const TicketColumn = ({ title, statusFilter, bgColor }) => {
    const colTickets = tickets.filter(t => statusFilter.includes(t.status));
    return (
      <div className={`w-80 shrink-0 rounded-xl border p-4 ${bgColor}`}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-700">{title}</h3>
          <span className="bg-white px-2 py-0.5 rounded-full text-xs font-bold shadow-sm">{colTickets.length}</span>
        </div>
        <div className="space-y-3">
          {colTickets.map(t => (
            <div key={t.id} className="bg-white border border-slate-200 p-3 rounded-lg shadow-sm hover:shadow-md transition">
              <button onClick={() => setSelectedTicket(t)} className="font-black text-indigo-700 hover:underline">{t.id}</button>
              <p className="text-sm font-bold mt-1">{t.citizenName}</p>
              <p className="text-xs text-slate-500 mt-1">{users.find(u=>u.username===t.targetDept)?.deptName || t.targetDept}</p>
            </div>
          ))}
          {colTickets.length === 0 && <p className="text-xs text-slate-400 text-center py-4">No tickets</p>}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <TicketModal ticket={selectedTicket} users={users} onClose={() => setSelectedTicket(null)} />
      
      {/* PENDING APPROVALS */}
      {pendingTickets.length > 0 && (
        <div className="bg-amber-50 p-6 rounded-xl border border-amber-200 shadow-sm animate-in fade-in">
          <h2 className="text-xl font-bold text-amber-800 mb-4">Action Required: Pending Approvals</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingTickets.map(t => (
              <div key={t.id} className="bg-white p-4 rounded-xl border border-amber-200 flex justify-between items-center shadow-sm">
                <div>
                  <button onClick={() => setSelectedTicket(t)} className="font-bold text-indigo-700 hover:underline">{t.id}</button>
                  <p className="text-sm font-bold">{t.citizenName}</p>
                  <p className="text-xs text-slate-500 mt-1">To: {users.find(u=>u.username===t.targetDept)?.deptName}</p>
                </div>
                <button 
                  disabled={processingId === t.id}
                  onClick={() => handlePass(t)} 
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-bold transition shadow-sm disabled:opacity-50 flex items-center gap-2"
                >
                  {processingId === t.id ? <><Loader2 className="animate-spin" size={16}/> Passing</> : 'PASS →'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* KANBAN BOARD MASTER LEDGER */}
      <h2 className="text-xl font-bold mb-2">Constituency Master Ledger</h2>
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
        <TicketColumn title="With Department" statusFilter={['ASSIGNED', 'IN_PROGRESS']} bgColor="bg-blue-50 border-blue-200" />
        <TicketColumn title="Pending Call Verify" statusFilter={['DEPT_COMPLETED']} bgColor="bg-purple-50 border-purple-200" />
        <TicketColumn title="Verified Closed" statusFilter={['CLOSED_SUCCESS']} bgColor="bg-emerald-50 border-emerald-200" />
        <TicketColumn title="Rejected/Returned" statusFilter={['REOPENED']} bgColor="bg-red-50 border-red-200" />
      </div>
    </div>
  );
}