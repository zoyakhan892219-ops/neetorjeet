import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { AppRoute, Chapter } from '../../types';
import { useData } from '../../contexts/DataContext';
import { 
    ChevronLeft, Plus, Trash2, Edit2, Move3d, Gauge, Zap, Thermometer, Orbit, Atom, Circle,
    Users, Wallet, BookOpen, CheckCircle, XCircle, RefreshCw, Search, CreditCard, AlertTriangle,
    Dna, Sprout, FileText, CheckCircle2, Settings, Clock
} from 'lucide-react';

const IconMap: Record<string, React.ElementType> = {
  'Move3d': Move3d, 'Gauge': Gauge, 'Zap': Zap, 'Thermometer': Thermometer, 'Orbit': Orbit, 'Atom': Atom,
  'Dna': Dna, 'Sprout': Sprout, 'FileText': FileText, 'CheckCircle2': CheckCircle2,
};

type AdminTab = 'content' | 'users' | 'finance';
type ModalMode = 'none' | 'addPayment' | 'approve' | 'reject' | 'editChapter' | 'addChapter' | 'setTimer';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { 
      chapters, deleteChapter, addChapter, updateChapter,
      allUsers, toggleUserBan,
      redemptionRequests, approveRedemption, rejectRedemption,
      paymentMethods, addPaymentMethod, deletePaymentMethod,
      quizTimer, setQuizTimer
  } = useData();

  const [activeTab, setActiveTab] = useState<AdminTab>('content');
  const [userSearch, setUserSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('physics');

  // Modal State
  const [modalMode, setModalMode] = useState<ModalMode>('none');
  const [modalInput, setModalInput] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedItemData, setSelectedItemData] = useState<any>(null);

  const filteredChapters = chapters.filter(c => c.category === selectedSubject);

  const closeModal = () => {
      setModalMode('none');
      setModalInput('');
      setSelectedItemId(null);
      setSelectedItemData(null);
  };

  const handleModalSubmit = () => {
      const val = modalInput.trim();
      if (modalMode === 'setTimer' && val) {
          setQuizTimer(Number(val));
      }
      else if (modalMode === 'addPayment' && val) {
          addPaymentMethod(val);
      } 
      else if (modalMode === 'approve' && selectedItemId) {
          approveRedemption(selectedItemId, val || "Processed successfully");
      } 
      else if (modalMode === 'reject' && selectedItemId && val) {
          rejectRedemption(selectedItemId, val);
      }
      else if (modalMode === 'addChapter' && val) {
          addChapter({
              id: `chapter-${Date.now()}`,
              title: val,
              category: selectedSubject,
              questions: [],
              icon: 'Atom', color: 'text-gray-500', bg: 'bg-gray-100'
          });
      }
      else if (modalMode === 'editChapter' && selectedItemData && val) {
          updateChapter({ ...selectedItemData, title: val });
      }
      closeModal();
  };

  // Triggers
  const triggerTimer = () => { setModalInput(String(quizTimer)); setModalMode('setTimer'); };
  const triggerAddChapter = () => { setModalInput(''); setModalMode('addChapter'); };
  const triggerEditChapter = (e: React.MouseEvent, chapter: Chapter) => { e.stopPropagation(); setSelectedItemData(chapter); setModalInput(chapter.title); setModalMode('editChapter'); };
  const triggerAddPayment = () => { setModalInput(''); setModalMode('addPayment'); };
  const triggerApprove = (reqId: string) => { setSelectedItemId(reqId); setModalInput(''); setModalMode('approve'); };
  const triggerReject = (reqId: string) => { setSelectedItemId(reqId); setModalInput(''); setModalMode('reject'); };

  return (
    <Layout hideBlobs showBottomNav>
      <div className="flex flex-col h-full bg-[#F1F5F9] relative">
        
        {/* MODAL */}
        {modalMode !== 'none' && (
            <div className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                <div className="bg-white rounded-[24px] p-6 w-full max-w-xs shadow-2xl animate-scale-up flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-dark">
                        {modalMode === 'setTimer' && <Clock className="text-primary" />}
                        <h3 className="text-xl font-bold">
                            {modalMode === 'setTimer' ? 'Quiz Timer' : modalMode === 'addPayment' ? 'Add Method' : modalMode === 'addChapter' ? 'New Chapter' : 'Action'}
                        </h3>
                    </div>
                    <p className="text-sm text-gray-500">
                        {modalMode === 'setTimer' ? 'Set duration in seconds per question.' : 'Enter details below.'}
                    </p>
                    <input 
                        type={modalMode === 'setTimer' ? 'number' : 'text'}
                        value={modalInput}
                        onChange={(e) => setModalInput(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-[16px] p-4 focus:outline-none focus:border-primary font-medium"
                        autoFocus
                    />
                    <div className="flex gap-3 mt-2">
                        <button onClick={closeModal} className="flex-1 py-3 rounded-[16px] font-bold text-gray-500 hover:bg-gray-100">Cancel</button>
                        <button onClick={handleModalSubmit} className="flex-1 py-3 rounded-[16px] font-bold text-white bg-primary shadow-lg hover:bg-blue-600">Save</button>
                    </div>
                </div>
            </div>
        )}

        {/* Header */}
        <div className="pt-8 px-6 pb-4 bg-white shadow-sm z-20 sticky top-0">
          <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-4">
                <button onClick={() => navigate(AppRoute.HOME)} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"><ChevronLeft size={20} /></button>
                <div>
                    <h1 className="text-2xl font-bold text-dark">Admin</h1>
                    <p className="text-xs text-gray-500 font-medium">System Control</p>
                </div>
             </div>
             <button onClick={triggerTimer} className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-100">
                 <Clock size={14} /> {quizTimer}s
             </button>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-[14px]">
              {['content', 'users', 'finance'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab as AdminTab)}
                    className={`flex-1 capitalize py-2.5 text-sm font-bold rounded-[12px] transition-all ${activeTab === tab ? 'bg-white text-primary shadow-sm' : 'text-gray-500'}`}
                  >
                      {tab}
                  </button>
              ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 pb-4 no-scrollbar">
          
          {activeTab === 'content' && (
             <div className="animate-fade-in">
                {/* Subject Filter */}
                <div className="flex overflow-x-auto gap-2 pb-4 no-scrollbar mb-2">
                    {['physics', 'chemistry', 'biology', 'papers', 'mock', 'solutions'].map(sub => (
                        <button 
                            key={sub}
                            onClick={() => setSelectedSubject(sub)}
                            className={`px-4 py-2 rounded-full text-xs font-bold capitalize whitespace-nowrap transition-colors ${selectedSubject === sub ? 'bg-dark text-white' : 'bg-white border border-gray-200 text-gray-500'}`}
                        >
                            {sub}
                        </button>
                    ))}
                </div>

                <div className="flex justify-between items-center mb-4">
                   <h3 className="text-lg font-bold text-gray-700 capitalize">{selectedSubject} Chapters</h3>
                   <button onClick={triggerAddChapter} className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg active:scale-95"><Plus size={14} /> Add</button>
                </div>

                <div className="space-y-4">
                   {filteredChapters.map((chapter) => {
                        const IconComponent = IconMap[chapter.icon] || Circle;
                        return (
                            <div key={chapter.id} onClick={() => navigate(`/admin/chapter/${chapter.id}`)} className="bg-white p-4 rounded-[20px] shadow-card flex items-center gap-4 cursor-pointer">
                                <div className={`w-12 h-12 ${chapter.bg} ${chapter.color} rounded-xl flex items-center justify-center`}>
                                    <IconComponent size={24} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-dark">{chapter.title}</h3>
                                    <p className="text-xs text-gray-400">{chapter.questions.length} Questions</p>
                                </div>
                                <div className="flex gap-1">
                                    <button onClick={(e) => triggerEditChapter(e, chapter)} className="p-2 rounded-full hover:bg-gray-100"><Edit2 size={16} className="text-gray-400" /></button>
                                    <button onClick={(e) => { e.stopPropagation(); deleteChapter(chapter.id); }} className="p-2 rounded-full hover:bg-red-50"><Trash2 size={16} className="text-red-400" /></button>
                                </div>
                            </div>
                        );
                   })}
                </div>
             </div>
          )}

          {activeTab === 'users' && (
              <div className="space-y-4">
                  <input 
                    type="text" placeholder="Search users..." value={userSearch} onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full bg-white rounded-[16px] py-3 px-4 shadow-sm focus:outline-none"
                  />
                  {allUsers.filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase())).map((user) => (
                      <div key={user.id} className="bg-white p-4 rounded-[20px] shadow-card flex justify-between items-center">
                          <div>
                              <h4 className="font-bold text-dark text-sm">{user.name}</h4>
                              <p className="text-xs text-gray-400">{user.email}</p>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${user.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>{user.status}</span>
                          </div>
                          <button onClick={() => toggleUserBan(user.id)} className="text-xs font-bold underline text-gray-500">{user.status === 'active' ? 'Ban' : 'Unban'}</button>
                      </div>
                  ))}
              </div>
          )}

          {activeTab === 'finance' && (
              <div className="space-y-6">
                  <div>
                      <div className="flex justify-between items-center mb-2">
                          <h3 className="font-bold text-gray-700">Payment Methods</h3>
                          <button onClick={triggerAddPayment} className="text-primary text-xs font-bold">+ Add</button>
                      </div>
                      <div className="flex gap-2 overflow-x-auto pb-2">
                          {paymentMethods.map(pm => (
                              <div key={pm.id} className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-gray-100 whitespace-nowrap">
                                  <span className="text-sm font-bold">{pm.name}</span>
                                  <button onClick={() => deletePaymentMethod(pm.id)}><Trash2 size={12} className="text-red-400" /></button>
                              </div>
                          ))}
                      </div>
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-700 mb-2">Requests</h3>
                    {redemptionRequests.map((req) => (
                        <div key={req.id} className="bg-white p-4 rounded-[20px] shadow-card mb-3">
                            <div className="flex justify-between mb-2">
                                <span className="font-bold text-dark">₹{req.amount/10}</span>
                                <span className={`text-[10px] font-bold px-2 py-1 rounded capitalize ${req.status==='pending'?'bg-yellow-100 text-yellow-700':req.status==='approved'?'bg-green-100 text-green-700':'bg-red-100 text-red-700'}`}>{req.status}</span>
                            </div>
                            <p className="text-xs text-gray-500 mb-2">{req.userName} • {req.paymentMethodName}</p>
                            {req.status === 'pending' && (
                                <div className="flex gap-2">
                                    <button onClick={() => triggerReject(req.id)} className="flex-1 py-2 rounded-xl border border-red-100 text-red-500 text-xs font-bold">Reject</button>
                                    <button onClick={() => triggerApprove(req.id)} className="flex-1 py-2 rounded-xl bg-green-500 text-white text-xs font-bold">Approve</button>
                                </div>
                            )}
                        </div>
                    ))}
                  </div>
              </div>
          )}

        </div>
      </div>
    </Layout>
  );
};