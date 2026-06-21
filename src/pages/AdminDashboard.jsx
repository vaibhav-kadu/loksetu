import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import MasterTicketView from '../components/MasterTicketView';
import { 
  Users, 
  Database, 
  UserPlus, 
  Briefcase, 
  Phone, 
  Lock, 
  Building2, 
  ShieldCheck, 
  UserCircle 
} from 'lucide-react';

export default function AdminDashboard({ tickets, users, fetchUsers }) {
  // UI State
  const [activeTab, setActiveTab] = useState('DIRECTORY'); // 'DIRECTORY' or 'LEDGER'
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ 
    username: '', password: '', name: '', role: 'DEPARTMENT', deptName: '', mobile: '' 
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    // 1. Save to Supabase
    const { error } = await supabase.from('users').insert([formData]);
    
    // 2. Verify and Update UI
    if (error) {
      alert("Error: Database failed to save. " + error.message);
    } else {
      alert("Success! User securely registered.");
      fetchUsers(); // Refresh users from DB
      setFormData({ username: '', password: '', name: '', role: 'DEPARTMENT', deptName: '', mobile: '' });
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      
      {/* --- PAGE HEADER & TABS --- */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50 flex items-center gap-3">
          <ShieldCheck className="text-indigo-600" size={28} />
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">System Administration</h2>
            <p className="text-sm text-slate-500 font-medium">Manage personnel, departments, and monitor constituency operations.</p>
          </div>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-white">
          <button 
            onClick={() => setActiveTab('DIRECTORY')}
            className={`flex items-center gap-2 px-8 py-4 text-sm font-bold transition-all border-b-2 ${
              activeTab === 'DIRECTORY' ? 'border-indigo-600 text-indigo-700 bg-indigo-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Users size={18} /> Staff & Departments
          </button>
          <button 
            onClick={() => setActiveTab('LEDGER')}
            className={`flex items-center gap-2 px-8 py-4 text-sm font-bold transition-all border-b-2 ${
              activeTab === 'LEDGER' ? 'border-indigo-600 text-indigo-700 bg-indigo-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Database size={18} /> Master Ticket Ledger
          </button>
        </div>
      </div>

      {/* --- TAB 1: DIRECTORY & REGISTRATION --- */}
      {activeTab === 'DIRECTORY' && (
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Registration Form Card */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 h-fit overflow-hidden">
            <div className="bg-indigo-900 p-4 text-white flex items-center gap-2">
              <UserPlus size={20} className="text-indigo-300" />
              <h3 className="font-bold">Register New Account</h3>
            </div>
            
            <form onSubmit={handleRegister} className="p-5 space-y-4">
              {/* Role Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">System Role</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-2.5 text-slate-400" size={16} />
                  <select required value={formData.role} onChange={e=>setFormData({...formData, role: e.target.value, deptName: ''})} className="w-full pl-9 p-2.5 bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 outline-none font-bold">
                    <option value="DEPARTMENT">🏛️ Department Desk</option>
                    <option value="PA">📋 PA / Reception</option>
                    <option value="FEEDBACK">📞 Feedback Call Center</option>
                    <option value="CHAIRMAN">📊 Chairman Office</option>
                  </select>
                </div>
              </div>

              {/* Conditional: Department Name */}
              {formData.role === 'DEPARTMENT' && (
                <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg animate-in fade-in slide-in-from-top-2">
                  <label className="block text-xs font-bold text-blue-700 uppercase mb-1">Department Name</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-2.5 text-blue-400" size={16} />
                    <input required type="text" placeholder="e.g. Police Station, Tahasil" value={formData.deptName} onChange={e=>setFormData({...formData, deptName: e.target.value})} className="w-full pl-9 p-2.5 bg-white border border-blue-200 text-blue-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none" />
                  </div>
                </div>
              )}

              {/* Account Details */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                  <div className="relative">
                    <UserCircle className="absolute left-3 top-2.5 text-slate-400" size={16} />
                    <input required type="text" placeholder="e.g. Dinesh Admane" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full pl-9 p-2.5 bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Login ID</label>
                    <input required type="text" placeholder="User ID" value={formData.username} onChange={e=>setFormData({...formData, username: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 text-slate-400" size={16} />
                      <input required type="text" placeholder="Password" value={formData.password} onChange={e=>setFormData({...formData, password: e.target.value})} className="w-full pl-9 p-2.5 bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 outline-none" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Contact Mobile</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 text-slate-400" size={16} />
                    <input required type="text" placeholder="10-digit number" value={formData.mobile} onChange={e=>setFormData({...formData, mobile: e.target.value})} className="w-full pl-9 p-2.5 bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-indigo-500 outline-none" />
                  </div>
                </div>
              </div>

              <button disabled={loading} type="submit" className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center gap-2">
                {loading ? 'Registering...' : <><UserPlus size={18} /> Create Account</>}
              </button>
            </form>
          </div>

          {/* Users Directory Table */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800">Active System Users</h3>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-full">{users.length} Registered</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-white text-slate-500 border-b border-slate-200">
                  <tr>
                    <th className="p-4 font-bold">User Profile</th>
                    <th className="p-4 font-bold">Role & Dept</th>
                    <th className="p-4 font-bold">Login ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map(u => (
                    <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4">
                        <div className="font-bold text-slate-900">{u.name}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-1"><Phone size={12}/> {u.mobile || 'N/A'}</div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold tracking-wider ${
                          u.role === 'DEPARTMENT' ? 'bg-blue-100 text-blue-800' :
                          u.role === 'ADMIN' ? 'bg-slate-800 text-white' :
                          'bg-indigo-100 text-indigo-800'
                        }`}>
                          {u.role}
                        </span>
                        {u.deptName && <div className="text-xs font-semibold text-slate-600 mt-1.5 flex items-center gap-1"><Building2 size={12}/> {u.deptName}</div>}
                      </td>
                      <td className="p-4">
                        <code className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-bold border border-slate-200">{u.username}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* --- TAB 2: MASTER TICKET LEDGER --- */}
      {activeTab === 'LEDGER' && (
        <div className="animate-in fade-in slide-in-from-bottom-2">
           <MasterTicketView tickets={tickets} users={users} />
        </div>
      )}

    </div>
  );
}