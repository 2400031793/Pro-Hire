import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Star, Shield, Zap, Users, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { USERS } from '../data/mockData';
import ProfessionalCard from '../components/ProfessionalCard';

const Home = () => {
  const [professionals, setProfessionals] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate API call
    const pros = USERS.filter(u => u.role === 'professional').slice(0, 3);
    setProfessionals(pros);
  }, []);

  const categories = [
    { name: 'Electrician', icon: '⚡' },
    { name: 'Plumber', icon: '🚰' },
    { name: 'Tutor', icon: '📚' },
    { name: 'Designer', icon: '🎨' },
    { name: 'Cleaner', icon: '🧹' },
    { name: 'Developer', icon: '💻' },
  ];

  const handleCategoryClick = (categoryName) => {
    navigate(`/services?category=${categoryName}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-100/50 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wide text-indigo-600 uppercase bg-indigo-50 rounded-full">
              Trusted by 10,000+ Users
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-8 leading-[1.1]">
              Find the Perfect <br />
              <span className="text-indigo-600">Professional</span> for Any Task
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-500 mb-12">
              Connect with verified experts for home repairs, education, design, and more. 
              Quality service guaranteed with transparent pricing.
            </p>

            {/* Search Bar */}
            <div className="max-w-3xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <form onSubmit={handleSearch} className="relative flex items-center bg-white rounded-2xl p-2 shadow-xl border border-gray-100">
                <div className="flex-1 flex items-center px-4">
                  <Search className="w-5 h-5 text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder="What service do you need?"
                    className="w-full py-3 text-gray-700 focus:outline-none bg-transparent"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button type="submit" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2">
                  Search
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular Categories</h2>
            <p className="text-gray-500">Explore our most requested services</p>
          </div>
          <Link to="/services" className="text-indigo-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
            See all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => handleCategoryClick(cat.name)}
              className="bg-white p-6 rounded-2xl border border-gray-100 text-center hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all cursor-pointer group"
            >
              <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">{cat.icon}</span>
              <h3 className="font-bold text-gray-900">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Professionals */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Top Rated Professionals</h2>
            <p className="text-gray-500">Hand-picked experts with outstanding track records</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {professionals.map((pro) => (
              <ProfessionalCard key={pro.id} professional={pro} />
            ))}
          </div>
        </div>
      </section>

      {/* Features/Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Verified Experts</h3>
            <p className="text-gray-500">Every professional on our platform undergoes a rigorous background check.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Instant Booking</h3>
            <p className="text-gray-500">Book your service in seconds with our streamlined hiring process.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mb-6">
              <Star className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Assured</h3>
            <p className="text-gray-500">Not satisfied? Our support team is here to help resolve any issues.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
