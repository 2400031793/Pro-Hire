import React, { useState, useEffect } from 'react';
import { QUERIES } from '../data/mockData';
import { MessageSquare, AlertCircle, CheckCircle, User, Clock, Search } from 'lucide-react';

const SupportPage = () => {
  const [queries, setQueries] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    setQueries(QUERIES);
  }, []);

  const filteredQueries = filter === 'all' ? queries : queries.filter(q => q.status === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Support Center</h1>
          <p className="text-gray-500">Manage user complaints and queries</p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button 
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            All Tickets
          </button>
          <button 
            onClick={() => setFilter('open')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'open' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Open
          </button>
          <button 
            onClick={() => setFilter('resolved')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'resolved' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Resolved
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Ticket List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredQueries.length > 0 ? (
            filteredQueries.map(query => (
              <div key={query.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-indigo-100 transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{query.subject}</h3>
                      <p className="text-xs text-gray-400">Ticket #{query.id} • From User ID: {query.userId}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    query.status === 'open' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {query.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                  {query.message}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Received {query.date}</span>
                  </div>
                  <button className="text-indigo-600 font-bold text-sm group-hover:underline">View Details</button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
              <p className="text-gray-500">No support tickets found.</p>
            </div>
          )}
        </div>

        {/* Support Stats Sidebar */}
        <div className="space-y-6">
          <div className="bg-gray-900 rounded-3xl p-8 text-white">
            <h3 className="text-xl font-bold mb-6">Support Overview</h3>
            <div className="space-y-6">
              <div>
                <p className="text-white/40 text-xs font-bold uppercase mb-1">Avg. Response Time</p>
                <p className="text-2xl font-black">1.2 Hours</p>
              </div>
              <div>
                <p className="text-white/40 text-xs font-bold uppercase mb-1">Satisfaction Rate</p>
                <p className="text-2xl font-black">94%</p>
              </div>
              <div className="pt-6 border-t border-white/10">
                <button className="w-full bg-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Quick Help</h3>
            <div className="space-y-3">
              <a href="#" className="block text-sm text-gray-500 hover:text-indigo-600 transition-colors">• Refund Policy Guidelines</a>
              <a href="#" className="block text-sm text-gray-500 hover:text-indigo-600 transition-colors">• Dispute Resolution Steps</a>
              <a href="#" className="block text-sm text-gray-500 hover:text-indigo-600 transition-colors">• Professional Conduct Rules</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
