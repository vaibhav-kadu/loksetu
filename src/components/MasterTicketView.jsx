import React from 'react';

export default function MasterTicketView({ tickets, users }) {
  // Helper to calculate days since generated
  const getDaysAgo = (dateString) => {
    const days = Math.floor((new Date() - new Date(dateString)) / (1000 * 60 * 60 * 24));
    return days === 0 ? 'Today' : `${days} days ago`;
  };

  // Helper for color-coding statuses
  const getStatusStyle = (status) => {
    switch(status) {
      case 'ASSIGNED': return 'bg-amber-100 text-amber-800';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
      case 'DEPT_COMPLETED': return 'bg-purple-100 text-purple-800';
      case 'CLOSED_SUCCESS': return 'bg-emerald-100 text-emerald-800';
      case 'REOPENED': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mt-6">
      <h3 className="text-xl font-bold mb-4">Master Ticket Ledger</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="bg-slate-100 text-slate-600">
            <tr>
              <th className="p-3">Ticket ID</th>
              <th className="p-3">Citizen</th>
              <th className="p-3">Department</th>
              <th className="p-3">Status</th>
              <th className="p-3">Age</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="p-3 font-bold text-indigo-700">{t.id}</td>
                <td className="p-3">{t.citizenName}<br/><span className="text-xs text-slate-400">{t.phone}</span></td>
                <td className="p-3 font-semibold text-slate-700">
                  {users.find(u => u.username === t.targetDept)?.deptName || t.targetDept}
                </td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusStyle(t.status)}`}>
                    {t.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="p-3 text-slate-500 font-semibold">{getDaysAgo(t.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}