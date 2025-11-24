import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { useData } from '../../contexts/DataContext';
import { AppRoute } from '../../types';
import { ChevronLeft, Plus, Trash2, FileText } from 'lucide-react';

export const AdminChapterDetail: React.FC = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();
  const { chapters, deleteQuestion } = useData();

  const chapter = chapters.find(c => c.id === chapterId);

  // If chapter not found, provide a way back
  if (!chapter) {
    return (
        <Layout hideBlobs>
            <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                <h2 className="text-xl font-bold text-dark mb-2">Chapter Not Found</h2>
                <button onClick={() => navigate(AppRoute.ADMIN_DASHBOARD)} className="text-primary font-medium">
                    Back to Dashboard
                </button>
            </div>
        </Layout>
    );
  }

  return (
    <Layout hideBlobs>
      <div className="flex flex-col h-full bg-[#F8FAFC]">
        
        {/* Header */}
        <div className="pt-8 pb-4 px-6 bg-white shadow-sm z-20 border-b border-red-100 sticky top-0">
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <button 
                        type="button"
                        onClick={() => navigate(AppRoute.ADMIN_DASHBOARD)}
                        className="p-2.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer active:scale-95"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <div>
                        <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Admin Mode</span>
                        <h1 className="text-xl font-bold text-dark truncate max-w-[200px]">{chapter.title}</h1>
                    </div>
                </div>
                <button 
                    onClick={() => navigate(`/admin/chapter/${chapterId}/add`)}
                    className="w-full py-3 bg-dark text-white rounded-[16px] font-medium shadow-md flex items-center justify-center gap-2 active:scale-98 transition-transform cursor-pointer"
                >
                    <Plus size={20} /> Add New Question
                </button>
            </div>
        </div>

        {/* Questions List */}
        <div className="flex-1 overflow-y-auto p-6 pb-24 no-scrollbar">
          {chapter.questions.length === 0 ? (
             <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <FileText size={48} className="mb-2 opacity-20" />
                <p>No questions in this chapter yet.</p>
             </div>
          ) : (
             <div className="flex flex-col gap-4">
                {chapter.questions.map((q, index) => (
                    <div key={q.id} className="bg-white p-5 rounded-[20px] shadow-card relative group">
                        <div className="flex justify-between items-start mb-3">
                            <span className="px-2 py-1 bg-gray-100 rounded-lg text-xs font-bold text-gray-500">Q{index + 1}</span>
                            <button 
                                onClick={() => deleteQuestion(chapter.id, q.id)}
                                className="p-2 rounded-full bg-red-50 text-red-500 hover:bg-red-100 transition-colors cursor-pointer"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                        <p className="font-medium text-dark mb-3 line-clamp-2">{q.text}</p>
                        <div className="space-y-1">
                            {q.options.map((opt, idx) => (
                                <div key={idx} className={`text-sm px-3 py-2 rounded-lg ${idx === q.correct ? 'bg-green-50 text-green-700 font-medium' : 'bg-gray-50 text-gray-500'}`}>
                                    {String.fromCharCode(65 + idx)}. {opt}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
             </div>
          )}
        </div>

      </div>
    </Layout>
  );
};