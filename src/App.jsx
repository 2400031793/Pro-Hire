import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import ProfessionalProfile from './pages/ProfessionalProfile';
import ProfessionalDashboard from './pages/ProfessionalDashboard';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import ServiceListing from './pages/ServiceListing';
import HireService from './pages/HireService';
import SupportPage from './pages/SupportPage';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="p-20 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-white font-sans text-gray-900">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/services" element={<ServiceListing />} />
              <Route path="/professional/:id" element={<ProfessionalProfile />} />
              <Route 
                path="/hire/:serviceId" 
                element={
                  <ProtectedRoute allowedRoles={['user', 'professional', 'admin', 'support']}>
                    <HireService />
                  </ProtectedRoute>
                } 
              />
              
              {/* User Dashboard */}
              <Route 
                path="/user-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['user']}>
                    <UserDashboard />
                  </ProtectedRoute>
                } 
              />

              {/* Professional Dashboard */}
              <Route 
                path="/professional-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={['professional']}>
                    <ProfessionalDashboard />
                  </ProtectedRoute>
                } 
              />

              {/* Admin Dashboard */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />

              {/* Support Page */}
              <Route 
                path="/support" 
                element={
                  <ProtectedRoute allowedRoles={['support', 'admin']}>
                    <SupportPage />
                  </ProtectedRoute>
                } 
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          
          <footer className="bg-gray-50 border-t border-gray-100 py-12 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-4 gap-12">
                <div className="col-span-2">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                      <Briefcase className="text-white w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold text-gray-900">ProHire</span>
                  </div>
                  <p className="text-gray-500 max-w-sm">
                    The world's most trusted platform for hiring skilled professionals. 
                    Quality work, verified experts, and secure payments.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-6">Platform</h4>
                  <ul className="space-y-4 text-gray-500 text-sm">
                    <li><a href="#" className="hover:text-indigo-600">Browse Services</a></li>
                    <li><a href="#" className="hover:text-indigo-600">How it Works</a></li>
                    <li><a href="#" className="hover:text-indigo-600">For Professionals</a></li>
                    <li><a href="#" className="hover:text-indigo-600">Pricing</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-6">Support</h4>
                  <ul className="space-y-4 text-gray-500 text-sm">
                    <li><a href="#" className="hover:text-indigo-600">Help Center</a></li>
                    <li><a href="#" className="hover:text-indigo-600">Safety</a></li>
                    <li><a href="#" className="hover:text-indigo-600">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-indigo-600">Privacy Policy</a></li>
                  </ul>
                </div>
              </div>
              <div className="mt-12 pt-8 border-t border-gray-200 text-center text-gray-400 text-xs">
                © 2024 ProHire Inc. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

// Helper for footer icon
import { Briefcase } from 'lucide-react';

export default App;
