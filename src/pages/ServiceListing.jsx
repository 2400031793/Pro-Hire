import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { USERS } from '../data/mockData';
import ProfessionalCard from '../components/ProfessionalCard';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

const ServiceListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [professionals, setProfessionals] = useState([]);
  const [filteredPros, setFilteredPros] = useState([]);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');

  useEffect(() => {
    const pros = USERS.filter(u => u.role === 'professional');
    setProfessionals(pros);
    setFilteredPros(pros);
  }, []);

  useEffect(() => {
    const catParam = searchParams.get('category');
    const searchParam = searchParams.get('search');
    
    if (catParam) setCategory(catParam);
    if (searchParam) setSearchQuery(searchParam);
  }, [searchParams]);

  useEffect(() => {
    let result = professionals;
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (category !== 'All') {
      result = result.filter(p => p.category === category);
    }
    setFilteredPros(result);
  }, [searchQuery, category, professionals]);

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    const params = new URLSearchParams(searchParams);
    if (newCategory === 'All') {
      params.delete('category');
    } else {
      params.set('category', newCategory);
    }
    setSearchParams(params);
  };

  const handleSearchChange = (newSearch) => {
    setSearchQuery(newSearch);
    const params = new URLSearchParams(searchParams);
    if (!newSearch) {
      params.delete('search');
    } else {
      params.set('search', newSearch);
    }
    setSearchParams(params);
  };

  const categories = ['All', 'Electrician', 'Plumber', 'Tutor', 'Designer', 'Cleaner', 'Developer'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Find Experts</h1>
          <p className="text-gray-500">Browse through our network of verified professionals</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-1 sm:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or skill..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>
          <div className="relative">
            <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              className="pl-12 pr-10 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer font-medium text-gray-700"
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filteredPros.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPros.map(pro => (
            <ProfessionalCard key={pro.id} professional={pro} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
          <p className="text-gray-500 font-medium">No professionals found matching your criteria.</p>
          <button 
            onClick={() => {setSearchQuery(''); setCategory('All');}}
            className="mt-4 text-indigo-600 font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ServiceListing;
