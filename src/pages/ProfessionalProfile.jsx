import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { USERS, SERVICES, FEEDBACK } from '../data/mockData';
import { Star, MapPin, Clock, ShieldCheck, MessageSquare, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

const ProfessionalProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [professional, setProfessional] = useState(null);
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const pro = USERS.find(u => u.id === id);
    if (pro) {
      setProfessional(pro);
      setServices(SERVICES.filter(s => s.professionalId === id));
      setReviews(FEEDBACK.filter(f => f.professionalId === id));
    }
  }, [id]);

  if (!professional) return <div className="p-20 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Info */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <img
                src={professional.avatar}
                alt={professional.name}
                className="w-32 h-32 rounded-2xl object-cover shadow-md"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{professional.name}</h1>
                  <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Pro
                  </span>
                </div>
                <p className="text-indigo-600 font-semibold mb-4">{professional.category}</p>
                <div className="flex flex-wrap gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-amber-500 fill-current" />
                    <span className="font-bold text-gray-900">{professional.rating}</span>
                    <span>({professional.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    <span>New York, NY</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>Member since 2022</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About Me</h2>
              <p className="text-gray-600 leading-relaxed">
                {professional.bio}
              </p>
            </div>
          </div>

          {/* Services Offered */}
          <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Services Offered</h2>
            <div className="space-y-4">
              {services.map(service => (
                <div key={service.id} className="p-6 rounded-2xl border border-gray-50 bg-gray-50/50 flex justify-between items-center group hover:bg-white hover:border-indigo-100 hover:shadow-md transition-all">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{service.title}</h3>
                    <p className="text-sm text-gray-500">{service.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-gray-900 mb-2">${service.price}</p>
                    <button
                      onClick={() => navigate(`/hire/${service.id}`)}
                      className="bg-indigo-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Client Reviews</h2>
            <div className="space-y-6">
              {reviews.map(review => (
                <div key={review.id} className="pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className="flex justify-between mb-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  <p className="text-gray-700 italic">"{review.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Sidebar */}
        <div className="space-y-6">
          <div className="bg-gray-900 rounded-3xl p-8 text-white sticky top-24">
            <h3 className="text-xl font-bold mb-6">Quick Actions</h3>
            <div className="space-y-4">
              <button className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                <MessageSquare className="w-5 h-5" /> Message Pro
              </button>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                <Calendar className="w-5 h-5" /> Check Availability
              </button>
            </div>
            
            <div className="mt-10 pt-8 border-t border-white/10">
              <h4 className="text-sm font-bold text-white/60 uppercase tracking-wider mb-4">Trust Badges</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Identity Verified</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Background Checked</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>ProHire Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalProfile;
