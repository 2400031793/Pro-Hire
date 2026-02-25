import React, { useState, useEffect } from 'react';
import { USERS, SERVICES, REQUESTS } from '../data/mockData';
import { Users, Briefcase, ShieldCheck, Trash2, Edit2, Activity } from 'lucide-react';
import { motion } from 'motion/react';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalPros: 0, totalServices: 0 });

  useEffect(() => {
    setUsers(USERS);
    setServices(SERVICES);
    setStats({
      totalUsers: USERS.filter(u => u.role === 'user').length,
      totalPros: USERS.filter(u => u.role === 'professional').length,
      totalServices: SERVICES.length
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Admin Control Center</h1>
        <p className="text-gray-500">Platform overview and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Users</p>
              <p className="text-xl font-black text-gray-900">{stats.totalUsers}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Pros</p>
              <p className="text-xl font-black text-gray-900">{stats.totalPros}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Services</p>
              <p className="text-xl font-black text-gray-900">{stats.totalServices}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-rose-50 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Activity</p>
              <p className="text-xl font-black text-gray-900">High</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* User Management */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
            <h2 className="font-bold text-gray-900">User Management</h2>
            <button className="text-xs font-bold text-indigo-600 hover:underline">View All</button>
          </div>
          <div className="divide-y divide-gray-50">
            {users.slice(0, 5).map(u => (
              <div key={u.id} className="px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={u.avatar} alt="" className="w-8 h-8 rounded-full" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">{u.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{u.role}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 text-gray-400 hover:text-indigo-600 transition-colors"><Edit2 className="w-4 h-4" /></button>
                  <button className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Listings */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
            <h2 className="font-bold text-gray-900">Service Listings</h2>
            <button className="text-xs font-bold text-indigo-600 hover:underline">Manage</button>
          </div>
          <div className="divide-y divide-gray-50">
            {services.slice(0, 5).map(s => (
              <div key={s.id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-900">{s.title}</p>
                  <p className="text-xs text-gray-500">{s.category} • ${s.price}</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded uppercase">Active</span>
                  <button className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
