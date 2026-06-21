import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import TicketModal from '../components/TicketModal';
import { Loader2 } from 'lucide-react';

export default function PADesk({ tickets, users }) {
  const [formData, setFormData] = useState({ name: '', phone: '', targetDept: '', issue: '' });
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const departments = users.filter(u => u.role === 'DEPARTMENT');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.targetDept) return alert("Please select a target department!");
    setLoading(true);

    const newTicketId = `LS-${Date.now().toString().slice(-6)}`;
    const newTicket = {
      id: newTicketId, citizenName: formData.name, phone: formData.phone, targetDept: formData.targetDept, issue: formData.issue,
      status: 'CREATED',
      history: ['PA Created Ticket. Waiting for Chairman Approval.'],
      created_at: new Date().toISOString()
    };

    await supabase.from('tickets').insert([newTicket]);
    setFormData({ name: '', phone: '', targetDept: '', issue: '' });
    setLoading(false);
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
      
      {/* REGISTRATION FORM (Full width on top) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="font-bold text-xl mb-4">Register New Ticket</h2>
        <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4">
          <input required type="text" placeholder="Citizen Name" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="p-3 border rounded-lg bg-slate-50 outline-none focus:border-indigo-500" />
          <input required type="text" placeholder="Mobile Number" value={formData.phone} onChange={e=>setFormData({...formData, phone: e.target.value})} className="p-3 border rounded-lg bg-slate-50 outline-none focus:border-indigo-500" />
          <select required value={formData.targetDept} onChange={e=>setFormData({...formData, targetDept: e.target.value})} className="p-3 border rounded-lg bg-slate-50 font-bold outline-none focus:border-indigo-500">
            <option value="">-- Assign Department --</option>
            {departments.map(d => <option key={d.id} value={d.username}>{d.deptName}</option>)}
          </select>
          <input required type="text" placeholder="Short Grievance Description..." value={formData.issue} onChange={e=>setFormData({...formData, issue: e.target.value})} className="p-3 border rounded-lg bg-slate-50 outline-none focus:border-indigo-500" />
          
          <button disabled={loading} type="submit" className="md:col-span-4 bg-indigo-600 text-white font-bold p-3 rounded-lg hover:bg-indigo-700 transition flex justify-center items-center gap-2">
            {loading ? <><Loader2 className="animate-spin" size={20} /> Registering...</> : 'Create Ticket'}
          </button>
        </form>
      </div>

      {/* KANBAN BOARD (Horizontal Scroll) */}
      <h2 className="font-bold text-xl mb-2 mt-8">Live Tracking Board</h2>
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
        <TicketColumn title="1. Pending Pass" statusFilter={['CREATED']} bgColor="bg-slate-50 border-slate-200" />
        <TicketColumn title="2. With Department" statusFilter={['ASSIGNED', 'IN_PROGRESS']} bgColor="bg-blue-50 border-blue-200" />
        <TicketColumn title="3. Pending Call Verify" statusFilter={['DEPT_COMPLETED']} bgColor="bg-purple-50 border-purple-200" />
        <TicketColumn title="4. Archived" statusFilter={['CLOSED_SUCCESS', 'REOPENED']} bgColor="bg-emerald-50 border-emerald-200" />
      </div>
    </div>
  );
}