import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import TicketModal from '../components/TicketModal';
import { Loader2 } from 'lucide-react';

export default function DepartmentDesk({ tickets, users, currentUser }) {
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [processingId, setProcessingId] = useState(null);
  
  const myTickets = tickets.filter(t => t.targetDept === currentUser.username && ['ASSIGNED', 'IN_PROGRESS', 'REOPENED'].includes(t.status));

  const updateStatus = async (ticket, newStatus, remark) => {
    setProcessingId(ticket.id); // Turn on Loader
    const newHistory = [remark, ...ticket.history];
    await supabase.from('tickets').update({ status: newStatus, history: newHistory }).eq('id', ticket.id);
    setProcessingId(null); // Turn off Loader
  };

  return (
    <div className="bg-white p-6 rounded-xl border-t-4 border-t-blue-600 shadow-sm">
      <TicketModal ticket={selectedTicket} users={users} onClose={() => setSelectedTicket(null)} />
      
      <h2 className="text-2xl font-bold mb-6">🏛️ {currentUser.deptName} Workspace</h2>
      
      {myTickets.length === 0 ? <p className="text-slate-400 p-4 border rounded border-dashed text-center">No active tickets.</p> : (
        <div className="grid md:grid-cols-2 gap-4">
          {myTickets.map(t => (
            <div key={t.id} className="border p-5 rounded-xl bg-slate-50 shadow-sm hover:shadow-md transition">
              <div className="flex justify-between items-start mb-2">
                <button onClick={() => setSelectedTicket(t)} className="font-black text-xl text-indigo-700 hover:underline">{t.id}</button>
                <span className="text-xs font-bold px-2 py-1 bg-amber-100 rounded">{t.status}</span>
              </div>
              <p className="text-sm font-bold">{t.citizenName}</p>
              <p className="text-sm mb-4 mt-2 line-clamp-2 text-slate-600">{t.issue}</p>
              
              <div className="flex gap-2">
                {t.status !== 'IN_PROGRESS' ? (
                  <button disabled={processingId === t.id} onClick={() => updateStatus(t, 'IN_PROGRESS', `${currentUser.deptName} began Resolving.`)} className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-2 rounded font-bold transition">
                    {processingId === t.id ? <Loader2 className="animate-spin" size={18}/> : 'Start Resolving'}
                  </button>
                ) : (
                  <button disabled={processingId === t.id} onClick={() => updateStatus(t, 'DEPT_COMPLETED', `${currentUser.deptName} marked Completed. Sent to Feedback.`)} className="w-full flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white p-2 rounded font-bold transition">
                    {processingId === t.id ? <Loader2 className="animate-spin" size={18}/> : 'Mark Completed'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}