
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useData } from '../contexts/DataContext';
import { AppRoute } from '../types';
import { 
  Search, Info, Star, Atom, FlaskConical, Dna, Calculator, 
  Languages, Microscope, BrainCircuit, Globe, Newspaper, 
  Briefcase, Train, Landmark, Bell, Menu, X, ChevronRight, Sparkles,
  Heart
} from 'lucide-react';

// --- Types & Data for UI ---
interface SubjectCard {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ElementType;
  category: 'science' | 'competitive' | 'general';
  slug: string;
  gradient: string;
  iconColor: string;
  progress: number; // 0-100
}

const SUBJECTS: SubjectCard[] = [
  { id: '1', title: 'Physics', subtitle: 'Mechanics & Matter', icon: Atom, category: 'science', slug: 'physics', gradient: 'from-blue-50 to-indigo-50', iconColor: 'text-blue-500', progress: 45 },
  { id: '2', title: 'Chemistry', subtitle: 'Organic & Inorganic', icon: FlaskConical, category: 'science', slug: 'chemistry', gradient: 'from-purple-50 to-fuchsia-50', iconColor: 'text-purple-500', progress: 30 },
  { id: '3', title: 'Biology', subtitle: 'Botany & Zoology', icon: Dna, category: 'science', slug: 'biology', gradient: 'from-green-50 to-emerald-50', iconColor: 'text-green-500', progress: 78 },
  { id: '4', title: 'Mathematics', subtitle: 'Algebra & Calc', icon: Calculator, category: 'science', slug: 'math', gradient: 'from-indigo-50 to-violet-50', iconColor: 'text-indigo-500', progress: 12 },
  { id: '5', title: 'Eng. Grammar', subtitle: 'Verbal Ability', icon: Languages, category: 'general', slug: 'english', gradient: 'from-pink-50 to-rose-50', iconColor: 'text-pink-500', progress: 55 },
  { id: '6', title: 'Gen. Science', subtitle: 'Class 6–10', icon: Microscope, category: 'science', slug: 'general-science', gradient: 'from-cyan-50 to-sky-50', iconColor: 'text-cyan-500', progress: 20 },
  { id: '7', title: 'Logical', subtitle: 'Reasoning', icon: BrainCircuit, category: 'competitive', slug: 'logical', gradient: 'from-amber-50 to-yellow-50', iconColor: 'text-amber-500', progress: 0 },
  { id: '8', title: 'Gen. GK', subtitle: 'Awareness', icon: Globe, category: 'general', slug: 'gk', gradient: 'from-teal-50 to-green-50', iconColor: 'text-teal-500', progress: 85 },
  { id: '9', title: 'Current Affairs', subtitle: 'Daily Updates', icon: Newspaper, category: 'general', slug: 'current-affairs', gradient: 'from-red-50 to-orange-50', iconColor: 'text-red-500', progress: 10 },
  { id: '10', title: 'SSC Exam', subtitle: 'CGL / CHSL', icon: Briefcase, category: 'competitive', slug: 'ssc', gradient: 'from-orange-50 to-amber-50', iconColor: 'text-orange-500', progress: 5 },
  { id: '11', title: 'Railway', subtitle: 'NTPC / Group D', icon: Train, category: 'competitive', slug: 'railway', gradient: 'from-sky-50 to-blue-50', iconColor: 'text-sky-500', progress: 40 },
  { id: '12', title: 'Banking', subtitle: 'PO / Clerk', icon: Landmark, category: 'competitive', slug: 'banking', gradient: 'from-emerald-50 to-teal-50', iconColor: 'text-emerald-500', progress: 60 },
];

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'science', label: 'Science' },
  { id: 'competitive', label: 'Competitive' },
  { id: 'general', label: 'General' },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, markNotificationRead } = useData();
  
  // Local State
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Filter Logic
  const filteredSubjects = useMemo(() => {
    return SUBJECTS.filter(sub => {
      const matchesSearch = sub.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'all' || sub.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites(prev => {
      const newFavs = new Set(prev);
      if (newFavs.has(id)) newFavs.delete(id);
      else newFavs.add(id);
      return newFavs;
    });
  };

  const handleSubjectClick = (slug: string) => {
    navigate(`/chapters/${slug}`);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const handleLogout = () => navigate(AppRoute.LANDING);

  return (
    <Layout hideBlobs showBottomNav>
      <div className="flex flex-col h-full bg-[#FAFAFA] relative">
        
        {/* --- MENU OVERLAY --- */}
        <div className={`absolute inset-0 z-[60] flex transition-all duration-300 ${isMenuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'}`}>
            <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={toggleMenu} />
            <div className={`absolute right-0 top-0 bottom-0 w-[80%] max-w-[300px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out rounded-l-[40px] overflow-hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="p-8 bg-gradient-to-br from-primary to-accent text-white flex justify-between items-center relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
                    <div className="relative z-10">
                        <h2 className="text-2xl font-bold">Menu</h2>
                        <p className="text-white/80 text-sm font-medium">Quick Actions</p>
                    </div>
                    <button onClick={toggleMenu} className="relative z-10 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"><X size={20} /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-3">
                    <button onClick={() => { navigate(AppRoute.HOME); toggleMenu(); }} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 text-dark font-semibold"><Menu size={20} /> Home</button>
                    <button onClick={() => { navigate(AppRoute.PROFILE); toggleMenu(); }} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 text-gray-600 font-semibold"><Menu size={20} /> Profile</button>
                    <button onClick={() => { navigate(AppRoute.ADMIN_DASHBOARD); toggleMenu(); }} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 text-gray-600 font-semibold"><Menu size={20} /> Admin Panel</button>
                    <div className="mt-auto pt-6 border-t border-gray-100">
                        <button onClick={handleLogout} className="flex items-center gap-4 p-4 rounded-2xl text-red-500 font-bold hover:bg-red-50 w-full">Logout</button>
                    </div>
                </div>
            </div>
        </div>

        {/* --- NOTIFICATIONS OVERLAY --- */}
        {isNotifOpen && (
            <div className="absolute inset-0 z-50 flex items-start justify-end p-4">
                <div className="absolute inset-0 bg-black/10 backdrop-blur-sm" onClick={() => setIsNotifOpen(false)}></div>
                <div className="relative w-full max-w-[320px] bg-white mt-20 rounded-[24px] shadow-premium flex flex-col overflow-hidden animate-fade-in-up border border-gray-100 max-h-[60%]">
                    <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                        <h3 className="font-bold text-dark">Notifications</h3>
                        <button onClick={() => setIsNotifOpen(false)} className="p-1 rounded-full hover:bg-gray-100"><X size={18} className="text-gray-400"/></button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2">
                        {notifications.length === 0 ? (
                            <div className="text-center text-gray-400 py-10 text-sm">No new notifications</div>
                        ) : (
                            notifications.map(notif => (
                                <div key={notif.id} onClick={() => markNotificationRead(notif.id)} className={`p-3 mb-2 rounded-xl transition-all cursor-pointer ${notif.isRead ? 'bg-white' : 'bg-blue-50'}`}>
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-sm font-bold text-dark">{notif.title}</h4>
                                        {!notif.isRead && <span className="w-2 h-2 bg-blue-500 rounded-full"></span>}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">{notif.message}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        )}

        {/* --- MAIN CONTENT --- */}
        <div className="flex-1 flex flex-col overflow-hidden relative z-10">
            
            {/* Header Section */}
            <div className="px-6 pt-6 pb-2 bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-100/50">
                
                {/* Brand Header Row */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        {/* Logo Icon */}
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white shadow-premium animate-pulse-slow">
                             <Sparkles size={20} fill="currentColor" />
                        </div>
                        {/* Brand Text */}
                        <div className="flex flex-col">
                            <h1 className="text-lg font-black tracking-tight text-dark leading-none font-sans">NEET <span className="text-primary">JEET</span></h1>
                            <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Premium Prep</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                        <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="relative p-2.5 rounded-xl bg-white border border-gray-100 text-gray-500 hover:text-primary hover:border-primary/30 transition-all shadow-sm active:scale-95">
                            <Bell size={20} />
                            {unreadCount > 0 && <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
                        </button>
                        <button onClick={toggleMenu} className="p-2.5 rounded-xl bg-dark text-white shadow-lg shadow-dark/20 hover:bg-black transition-all active:scale-95">
                            <Menu size={20} />
                        </button>
                    </div>
                </div>

                {/* Page Title / Context */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-dark">Select Subject</h2>
                    <p className="text-gray-400 text-sm font-medium">What do you want to learn today?</p>
                </div>

                {/* Search Bar */}
                <div className="relative mb-6 group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-[20px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative bg-gray-50 rounded-[20px] flex items-center overflow-hidden border border-gray-100 group-focus-within:border-primary/30 group-focus-within:bg-white group-focus-within:shadow-premium transition-all duration-300">
                        <div className="pl-5 text-gray-400 group-focus-within:text-primary transition-colors">
                            <Search size={20} />
                        </div>
                        <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search subjects..." 
                            className="w-full py-4 px-4 text-dark font-medium placeholder-gray-400 bg-transparent focus:outline-none"
                        />
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                    {FILTERS.map(filter => (
                        <button
                            key={filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            className={`
                            px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 border
                            ${activeFilter === filter.id 
                                ? 'bg-dark text-white border-dark shadow-lg scale-105' 
                                : 'bg-white text-gray-500 border-gray-100 hover:bg-gray-50'
                            }
                            `}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid Content */}
            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-24 no-scrollbar bg-[#FAFAFA]">
                {filteredSubjects.length === 0 ? (
                    <div className="text-center py-20 flex flex-col items-center opacity-50">
                        <Search size={40} className="mb-4 text-gray-300" />
                        <p className="text-lg font-bold text-gray-600">No subjects found</p>
                        <p className="text-sm text-gray-400">Try adjusting your filters</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4">
                        {filteredSubjects.map((sub, index) => (
                            <div
                                key={sub.id}
                                onClick={() => handleSubjectClick(sub.slug)}
                                className={`
                                    group relative bg-white p-4 rounded-[26px] 
                                    shadow-card hover:shadow-premium transition-all duration-300 
                                    cursor-pointer active:scale-95 border border-gray-50 overflow-hidden
                                    flex flex-col
                                `}
                                style={{ animation: `fadeInUp 0.5s ease-out ${index * 50}ms backwards` }}
                            >
                                {/* Background Gradient Decor */}
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${sub.gradient} rounded-bl-full opacity-30 group-hover:opacity-50 transition-opacity`}></div>

                                {/* Top Row: Icon & Star */}
                                <div className="relative flex justify-between items-start mb-4 z-10">
                                    <div className={`w-12 h-12 rounded-[18px] bg-gradient-to-br ${sub.gradient} flex items-center justify-center ${sub.iconColor} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                                        <sub.icon size={22} strokeWidth={2.5} />
                                    </div>
                                    <button 
                                        onClick={(e) => toggleFavorite(e, sub.id)}
                                        className="relative p-2 rounded-full hover:bg-gray-50 transition-colors"
                                    >
                                        <Heart 
                                            size={18} 
                                            className={`transition-all duration-300 ${favorites.has(sub.id) ? 'fill-red-500 text-red-500 scale-110' : 'text-gray-300'}`} 
                                        />
                                    </button>
                                </div>

                                {/* Text Content */}
                                <div className="relative z-10 mt-auto">
                                    <h3 className="text-dark font-bold text-[17px] leading-tight mb-1 group-hover:text-primary transition-colors">{sub.title}</h3>
                                    <p className="text-gray-400 text-[11px] font-medium mb-4 line-clamp-1">{sub.subtitle || 'Practice Questions'}</p>
                                    
                                    {/* Progress Bar */}
                                    <div className="flex flex-col gap-1.5">
                                        <div className="flex justify-between items-center text-[10px] font-bold text-gray-400">
                                            <span>Completed</span>
                                            <span className={`${sub.iconColor}`}>{sub.progress}%</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full transition-all duration-1000 ease-out bg-gradient-to-r ${sub.gradient.replace('bg-', '')} ${sub.iconColor.replace('text-', 'bg-')}`}
                                                style={{ width: `${sub.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
      </div>
    </Layout>
  );
};
