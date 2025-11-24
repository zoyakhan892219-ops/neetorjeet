import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { AppRoute } from '../types';
import { useData } from '../contexts/DataContext';
import { ChevronLeft, Zap, Gauge, Atom, Thermometer, Move3d, Orbit, Circle, Dna, Sprout, FileText, CheckCircle2, BookOpen } from 'lucide-react';

const IconMap: Record<string, React.ElementType> = {
  'Move3d': Move3d, 'Gauge': Gauge, 'Zap': Zap, 'Thermometer': Thermometer, 'Orbit': Orbit, 'Atom': Atom,
  'Dna': Dna, 'Sprout': Sprout, 'FileText': FileText, 'CheckCircle2': CheckCircle2, 'BookOpen': BookOpen
};

const getCategoryTitle = (slug?: string) => {
  switch(slug) {
    case 'physics': return 'Physics';
    case 'chemistry': return 'Chemistry';
    case 'biology': return 'Biology';
    case 'papers': return 'Previous Papers';
    case 'mock': return 'Mock Tests';
    case 'solutions': return 'Solutions';
    default: return 'Chapters';
  }
};

export const ChaptersPage: React.FC = () => {
  const navigate = useNavigate();
  const { category } = useParams<{ category: string }>();
  const { chapters } = useData();

  // Filter chapters based on category slug
  const filteredChapters = chapters.filter(c => c.category === category);
  const pageTitle = getCategoryTitle(category);

  const handleChapterClick = (chapterId: string) => {
    navigate(`/questions/${chapterId}`);
  };

  return (
    <Layout hideBlobs>
      <div className="flex flex-col h-full bg-[#F8FAFC]">
        
        <div className="pt-8 pb-4 px-6 bg-white shadow-sm z-20 flex items-center gap-4">
          <button 
            onClick={() => navigate(AppRoute.HOME)}
            className="p-2.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-dark">{pageTitle}</h1>
        </div>

        <div className="flex-1 overflow-y-auto p-6 pb-10 no-scrollbar">
          <p className="text-gray-500 mb-6">Select a topic to start practicing.</p>
          
          {filteredChapters.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                <Circle size={32} />
              </div>
              <h3 className="font-bold text-gray-500">No content yet</h3>
              <p className="text-sm text-gray-400 mt-1">Admin needs to add chapters for {pageTitle}.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filteredChapters.map((chapter) => {
                const IconComponent = IconMap[chapter.icon] || Circle;
                return (
                  <div 
                    key={chapter.id}
                    onClick={() => handleChapterClick(chapter.id)}
                    className="bg-white p-5 rounded-[20px] shadow-card hover:shadow-premium active:scale-98 transition-all duration-300 cursor-pointer flex items-center gap-4 border border-transparent hover:border-primary/10"
                  >
                    <div className={`w-14 h-14 ${chapter.bg} ${chapter.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                      <IconComponent size={28} />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-dark">{chapter.title}</h3>
                      <p className="text-sm text-gray-400 font-medium">{chapter.questions.length} Questions</p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                      <ChevronLeft size={20} className="rotate-180" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </Layout>
  );
};