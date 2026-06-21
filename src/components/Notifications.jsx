import React from 'react';
import { Bell } from 'lucide-react';

export default function Notifications({ notifications }) {
  return (
    <div className="absolute right-4 top-20 w-80 bg-white shadow-xl rounded-xl border border-slate-200 overflow-hidden z-50">
      <div className="bg-indigo-900 text-white p-3 font-bold flex items-center gap-2"><Bell size={18}/> System Alerts</div>
      <div className="max-h-64 overflow-y-auto p-2">
        {notifications.length === 0 ? <p className="text-xs text-slate-400 p-2 text-center">No new notifications.</p> : 
          notifications.map((note, i) => (
            <div key={i} className="text-xs text-slate-700 bg-slate-50 p-2 mb-1 rounded border border-slate-100">{note}</div>
          ))
        }
      </div>
    </div>
  );
}