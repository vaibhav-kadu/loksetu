import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import TicketModal from '../components/TicketModal';
import { Loader2 } from 'lucide-react';

export default function FeedbackDesk({ tickets, users }) {
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [processingId, setProcessingId] = useState(null);
  
  const callQueue = tickets.filter(t => t.status === 'DEPT_COMPLETED');

  const updateStatus = async (ticket, newStatus, remark) => {
    setProcessingId(ticket.id); // Turn on Loader
    const newHistory = [remark, ...ticket.history];
    await supabase.from('tickets').update({ status: newStatus, history: newHistory }).eq('id', ticket.id);
    setProcessingId(null); // Turn off Loader
  };

  return (
    <div className="bg-white p-6 rounded-xl border-t-4 border-t-purple-600 shadow-sm">
      <TicketModal ticket={selectedTicket} users={users} onClose={() => setSelectedTicket(null)} />
      
      <h2 className="text-2xl font-bold mb-6 text-purple-900">📞 Manual Call Verification</h2>
      
      {callQueue.length === 0 ? <p className="text-slate-400 p-4 border rounded border-dashed text-center">No calls pending verification.</p> : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {callQueue.map(t => (
            <div key={t.id} className="border border-purple-100 p-5 rounded-xl bg-purple-50 shadow-sm hover:shadow-md transition">
              <button onClick={() => setSelectedTicket(t)} className="font-black text-xl text-purple-900 hover:underline">{t.id}</button>
              <p className="font-bold mt-2">{t.citizenName}</p>
              <p className="text-purple-700 font-bold mb-4 mt-2 bg-white p-2 border rounded inline-block">📞 {t.phone}</p>
              
              <div className="flex gap-2">
                <button disabled={processingId === t.id} onClick={() => updateStatus(t, 'CLOSED_SUCCESS', 'Verified CLOSED via Phone.')} className="w-1/2 flex justify-center items-center gap-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white p-2 rounded text-xs font-bold transition">
                  {processingId === t.id ? <Loader2 className="animate-spin" size={14}/> : 'Mark Closed'}
                </button>
                <button disabled={processingId === t.id} onClick={() => updateStatus(t, 'REOPENED', 'Citizen said INCOMPLETE. Returned to Dept.')} className="w-1/2 flex justify-center items-center gap-1 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white p-2 rounded text-xs font-bold transition">
                  {processingId === t.id ? <Loader2 className="animate-spin" size={14}/> : 'Incomplete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}