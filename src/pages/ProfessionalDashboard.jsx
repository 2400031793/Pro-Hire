import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { REQUESTS, SERVICES } from '../data/mockData';
import { CheckCircle, XCircle, Clock, DollarSign, Users, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

const ProfessionalDashboard = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState({ earnings: 0, completed: 0, pending: 0 });

  useEffect(() => {
    const myRequests = REQUESTS.filter(r => r.professionalId === user.id);
    setRequests(myRequests);
    
    // Calculate stats
    const completed = myRequests.filter(r => r.status === 'accepted').length;
    const pending = myRequests.filter(r => r.status === 'pending').length;
    setStats({
      earnings: completed * 150, // Mock calculation
      completed,
      pending
    });
  }, [user.id]);

  const handleStatus = (id, newStatus) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Professional Dashboard</h1>
        <p className="text-gray-500">Manage your services and job requests</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
            <DollarSign className="w-6 h-6 text-emerald-600" />
          </div>
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Earnings</p>
          <p className="text-3xl font-black text-gray-900">${stats.earnings}</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-4">
            <Briefcase className="w-6 h-6 text-indigo-600" />
          </div>
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Completed Jobs</p>
          <p className="text-3xl font-black text-gray-900">{stats.completed}</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Pending Requests</p>
          <p className="text-3xl font-black text-gray-900">{stats.pending}</p>
        </div>
      </div>

      {/* Job Requests */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-50">
          <h2 className="text-xl font-bold text-gray-900">Recent Job Requests</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {requests.length > 0 ? (
            requests.map(req => (
              <div key={req.id} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Request #{req.id}</h3>
                    <p className="text-sm text-gray-500">From User ID: {req.userId} • {req.date}</p>
                    <p className="mt-2 text-sm text-gray-700 italic">"{req.message}"</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  {req.status === 'pending' ? (
                    <>
                      <button
                        onClick={() => handleStatus(req.id, 'accepted')}
                        className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition-all"
                      >
                        <CheckCircle className="w-4 h-4" /> Accept
                      </button>
                      <button
                        onClick={() => handleStatus(req.id, 'rejected')}
                        className="flex items-center gap-2 bg-red-50 text-red-600 px-5 py-2.5 rounded-xl font-bold hover:bg-red-100 transition-all"
                      >
                        <XCircle className="w-4 h-4" /> Reject
                      </button>
                    </>
                  ) : (
                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                      req.status === 'accepted' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center text-gray-500">
              No job requests found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalDashboard;
