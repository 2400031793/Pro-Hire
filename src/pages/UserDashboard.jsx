import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { REQUESTS, SERVICES, USERS } from '../data/mockData';
import { Clock, CheckCircle, XCircle, Star, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

const UserDashboard = () => {
  const { user } = useAuth();
  const [myRequests, setMyRequests] = useState([]);

  useEffect(() => {
    const requests = REQUESTS.filter(r => r.userId === user.id);
    setMyRequests(requests);
  }, [user.id]);

  const getProName = (id) => USERS.find(u => u.id === id)?.name || 'Unknown Pro';
  const getServiceName = (id) => SERVICES.find(s => s.id === id)?.title || 'Service';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">My Hiring History</h1>
        <p className="text-gray-500">Track your service requests and bookings</p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-50">
          {myRequests.length > 0 ? (
            myRequests.map(req => (
              <div key={req.id} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    req.status === 'accepted' ? 'bg-emerald-50 text-emerald-600' : 
                    req.status === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {req.status === 'accepted' ? <CheckCircle className="w-7 h-7" /> : 
                     req.status === 'pending' ? <Clock className="w-7 h-7" /> : <XCircle className="w-7 h-7" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{getServiceName(req.serviceId)}</h3>
                    <p className="text-sm text-gray-500">Professional: <span className="font-semibold text-indigo-600">{getProName(req.professionalId)}</span></p>
                    <p className="text-xs text-gray-400 mt-1">Requested on {req.date}</p>
                  </div>
                </div>

                <div className="flex flex-col md:items-end gap-3">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    req.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' : 
                    req.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {req.status}
                  </span>
                  {req.status === 'accepted' && (
                    <button className="flex items-center gap-1.5 text-indigo-600 font-bold text-sm hover:underline">
                      <Star className="w-4 h-4" /> Leave Feedback
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-20 text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-10 h-10 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No bookings yet</h3>
              <p className="text-gray-500 mb-8">You haven't hired any professionals yet. Start exploring services!</p>
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">
                Browse Services
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
