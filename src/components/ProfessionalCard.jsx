import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const ProfessionalCard = ({ professional }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden group"
    >
      <div className="relative h-32 bg-gradient-to-br from-indigo-500/10 to-violet-500/10">
        <div className="absolute -bottom-6 left-6">
          <img
            src={professional.avatar}
            alt={professional.name}
            className="w-16 h-16 rounded-xl border-4 border-white shadow-sm object-cover"
          />
        </div>
      </div>
      
      <div className="pt-8 pb-6 px-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
              {professional.name}
            </h3>
            <p className="text-sm font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md inline-block">
              {professional.category}
            </p>
          </div>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-bold text-gray-700">{professional.rating}</span>
          </div>
        </div>

        <p className="text-gray-500 text-sm line-clamp-2 mb-4">
          {professional.bio}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="text-sm">
            <span className="text-gray-400">Starts from</span>
            <p className="text-lg font-bold text-gray-900">${professional.price}<span className="text-xs font-normal text-gray-500">/hr</span></p>
          </div>
          <Link
            to={`/professional/${professional.id}`}
            className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-600 transition-colors"
          >
            View Profile
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfessionalCard;
