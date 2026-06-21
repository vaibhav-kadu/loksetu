import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, Settings, UserPlus, ShieldAlert, PhoneCall, Activity } from 'lucide-react';

export default function RoleSelector() {
  const navigate = useNavigate();

  const roles = [
    { id: 'ADMIN', title: 'System Admin', icon: <Settings size={32}/>, color: 'bg-slate-800' },
    { id: 'PA', title: 'PA / Reception Desk', icon: <UserPlus size={32}/>, color: 'bg-indigo-600' },
    { id: 'DEPARTMENT', title: 'Department Desk', icon: <ShieldAlert size={32}/>, color: 'bg-blue-600' },
    { id: 'FEEDBACK', title: 'Feedback Call Center', icon: <PhoneCall size={32}/>, color: 'bg-purple-600' },
    { id: 'CHAIRMAN', title: 'Chairman Dashboard', icon: <Activity size={32}/>, color: 'bg-emerald-600' }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-16 px-4">
      
      {/* GIANT LOGO SECTION UPDATED HERE */}
      <div className="text-center mb-12">
        <Landmark className="mx-auto text-indigo-600 mb-4" size={64} />
        <h1 className="text-4xl font-black text-slate-800">LOK-SETU</h1>
        <p className="text-slate-500 mt-2 font-medium">Select your portal to continue</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full">
        {roles.map(r => (
          <button 
            key={r.id} 
            onClick={() => navigate(`/login/${r.id}`)}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col items-center justify-center gap-4 group"
          >
            <div className={`p-4 rounded-full text-white ${r.color} group-hover:scale-110 transition-transform`}>
              {r.icon}
            </div>
            <h2 className="text-xl font-bold text-slate-800">{r.title}</h2>
          </button>
        ))}
      </div>
    </div>
  );
}