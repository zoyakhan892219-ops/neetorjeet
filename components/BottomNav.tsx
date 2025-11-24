import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, User, Wallet, Shield } from 'lucide-react';
import { AppRoute } from '../types';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', route: AppRoute.HOME },
    { icon: Wallet, label: 'Wallet', route: AppRoute.REDEEM },
    { icon: Shield, label: 'Admin', route: AppRoute.ADMIN_DASHBOARD },
    { icon: User, label: 'Profile', route: AppRoute.PROFILE },
  ];

  return (
    <div className="bg-white border-t border-gray-100 px-6 py-2 flex justify-between items-center pb-5 pt-3 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] rounded-t-[24px] relative z-40">
      {navItems.map((item) => {
        const isActive = location.pathname === item.route;
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.route)}
            className={`flex flex-col items-center gap-1 transition-all duration-300 active:scale-95 flex-1 group`}
          >
            <div className={`p-1.5 rounded-2xl transition-all duration-300 ${isActive ? '-translate-y-1 bg-primary/10' : 'bg-transparent group-hover:bg-gray-50'}`}>
              <item.icon 
                size={24} 
                strokeWidth={isActive ? 2.5 : 2} 
                className={`transition-colors duration-300 ${isActive ? 'text-primary' : 'text-gray-400 group-hover:text-gray-600'}`} 
              />
            </div>
            <span className={`text-[10px] font-bold transition-all duration-300 ${isActive ? 'text-primary opacity-100 translate-y-0' : 'text-gray-400 opacity-0 -translate-y-2 h-0 overflow-hidden'}`}>
                {item.label}
            </span>
          </button>
        )
      })}
    </div>
  );
};