import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { AppRoute } from '../types';
import { ChevronLeft, User, Mail, Trophy, Flame, Target, Settings, LogOut, CreditCard, HelpCircle, Edit2 } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(AppRoute.HOME);
  };

  const handleLogout = () => {
    navigate(AppRoute.LANDING);
  };

  return (
    <Layout hideBlobs showBottomNav>
      <div className="flex flex-col h-full bg-[#F8FAFC]">
        
        {/* Header */}
        <div className="pt-8 pb-4 px-6 bg-white shadow-sm z-20 flex items-center justify-between sticky top-0">
          <button 
            onClick={handleBack}
            className="p-2.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-dark">My Profile</h1>
          <button className="p-2.5 rounded-full text-primary hover:bg-primary/10 transition-colors">
            <Edit2 size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 pb-4 no-scrollbar">
          
          {/* Profile Card */}
          <div className="flex flex-col items-center mb-8">
             <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent p-1 mb-4 shadow-glow">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                   <img src="https://picsum.photos/200/200?random=user" alt="User" className="w-full h-full object-cover" />
                </div>
             </div>
             <h2 className="text-2xl font-bold text-dark">Student Name</h2>
             <p className="text-gray-500">Class 12 • NEET Aspirant</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 mb-8">
             <div className="bg-white p-3 rounded-2xl shadow-sm flex flex-col items-center text-center border border-gray-100">
                <div className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mb-2">
                   <Trophy size={16} />
                </div>
                <span className="text-lg font-bold text-dark">12</span>
                <span className="text-xs text-gray-400">Rank</span>
             </div>
             <div className="bg-white p-3 rounded-2xl shadow-sm flex flex-col items-center text-center border border-gray-100">
                <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-2">
                   <Flame size={16} />
                </div>
                <span className="text-lg font-bold text-dark">15</span>
                <span className="text-xs text-gray-400">Streak</span>
             </div>
             <div className="bg-white p-3 rounded-2xl shadow-sm flex flex-col items-center text-center border border-gray-100">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-2">
                   <Target size={16} />
                </div>
                <span className="text-lg font-bold text-dark">85%</span>
                <span className="text-xs text-gray-400">Accuracy</span>
             </div>
          </div>

          {/* Info Section */}
          <div className="bg-white rounded-[24px] p-5 shadow-card mb-6">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Personal Info</h3>
             
             <div className="flex items-center gap-4 mb-4 last:mb-0">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                   <User size={20} />
                </div>
                <div>
                   <p className="text-xs text-gray-400">Full Name</p>
                   <p className="text-dark font-medium">Rahul Kumar</p>
                </div>
             </div>

             <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                   <Mail size={20} />
                </div>
                <div>
                   <p className="text-xs text-gray-400">Email Address</p>
                   <p className="text-dark font-medium">student@example.com</p>
                </div>
             </div>
          </div>

          {/* Settings Section */}
          <div className="flex flex-col gap-3">
             <button className="flex items-center gap-4 bg-white p-4 rounded-[20px] shadow-sm text-left hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center">
                   <CreditCard size={20} />
                </div>
                <span className="flex-1 font-medium text-dark">Subscription</span>
                <ChevronLeft size={20} className="rotate-180 text-gray-300" />
             </button>

             <button className="flex items-center gap-4 bg-white p-4 rounded-[20px] shadow-sm text-left hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                   <Settings size={20} />
                </div>
                <span className="flex-1 font-medium text-dark">Settings</span>
                <ChevronLeft size={20} className="rotate-180 text-gray-300" />
             </button>

             <button className="flex items-center gap-4 bg-white p-4 rounded-[20px] shadow-sm text-left hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-full bg-green-50 text-green-500 flex items-center justify-center">
                   <HelpCircle size={20} />
                </div>
                <span className="flex-1 font-medium text-dark">Help & Support</span>
                <ChevronLeft size={20} className="rotate-180 text-gray-300" />
             </button>

             <button 
               onClick={handleLogout}
               className="flex items-center gap-4 bg-red-50 p-4 rounded-[20px] shadow-sm text-left mt-2 hover:bg-red-100 transition-colors"
             >
                <div className="w-10 h-10 rounded-full bg-white text-red-500 flex items-center justify-center shadow-sm">
                   <LogOut size={20} />
                </div>
                <span className="flex-1 font-bold text-red-500">Logout</span>
             </button>
          </div>

        </div>
      </div>
    </Layout>
  );
};