import React from 'react';
import { X, Clock, User, Phone, Building, Info, MessageSquare } from 'lucide-react';

export default function TicketModal({ ticket, users, onClose }) {
  if (!ticket) return null;

  // Function to close if clicking the dark overlay outside the box
  const handleOverlayClick = (e) => {
    if (e.target.id === 'modal-overlay') onClose();
  };

  return (
    <div id="modal-overlay" onClick={handleOverlayClick} className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-indigo-900 text-white p-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-black">{ticket.id}</h2>
            <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider">{ticket.status.replace('_', ' ')}</p>
          </div>
          <button onClick={onClose} className="p-2 bg-indigo-800 hover:bg-rose-500 rounded-full transition-colors"><X size={20}/></button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1"><User size={14}/> Citizen Details</p>
              <p className="font-bold text-slate-800 text-lg">{ticket.citizenName}</p>
              <p className="text-slate-600 flex items-center gap-1 mt-1"><Phone size={14}/> {ticket.phone}</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <p className="text-xs font-bold text-blue-400 uppercase mb-2 flex items-center gap-1"><Building size={14}/> Target Department</p>
              <p className="font-bold text-blue-900 text-lg">{users.find(u => u.username === ticket.targetDept)?.deptName || ticket.targetDept}</p>
            </div>
          </div>

          <div>
             <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1"><Info size={14}/> Grievance Description</p>
             <div className="p-4 bg-white border border-slate-200 rounded-xl text-slate-700 leading-relaxed shadow-sm">
               {ticket.issue}
             </div>
          </div>

          <div>
             <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1"><MessageSquare size={14}/> Official Action History</p>
             <div className="space-y-2">
               {ticket.history.map((log, index) => (
                 <div key={index} className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-sm text-slate-600 flex gap-3">
                   <Clock size={16} className="text-slate-400 shrink-0 mt-0.5"/>
                   <span>{log}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}