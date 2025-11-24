import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../../components/Layout';
import { Button } from '../../components/UI';
import { useData } from '../../contexts/DataContext';
import { ChevronLeft, Check, AlertCircle } from 'lucide-react';

export const AdminAddQuestion: React.FC = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();
  const { addQuestion } = useData();

  const [text, setText] = useState('');
  const [option1, setOption1] = useState('');
  const [option2, setOption2] = useState('');
  const [option3, setOption3] = useState('');
  const [option4, setOption4] = useState('');
  const [correctIdx, setCorrectIdx] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!chapterId) return;

    addQuestion(chapterId, {
        id: Date.now(),
        text,
        options: [option1, option2, option3, option4],
        correct: correctIdx
    });

    // Explicitly navigate back to the specific chapter detail
    navigate(`/admin/chapter/${chapterId}`);
  };

  const handleBack = () => {
    if (chapterId) {
        navigate(`/admin/chapter/${chapterId}`);
    } else {
        // Fallback only if for some reason params are missing
        navigate('/admin');
    }
  };

  return (
    <Layout hideBlobs>
      <div className="flex flex-col h-full bg-[#F8FAFC]">
        
        {/* Header */}
        <div className="pt-8 pb-4 px-6 bg-white shadow-sm z-20 flex items-center gap-4 border-b border-red-100 sticky top-0">
            <button 
                type="button"
                onClick={handleBack}
                className="p-2.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors cursor-pointer active:scale-95"
            >
                <ChevronLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-dark">Add Question</h1>
        </div>

        {/* Form */}
        <div className="flex-1 overflow-y-auto p-6 pb-10 no-scrollbar">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
             
             <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Question Text</label>
                <textarea 
                    value={text}
                    onChange={e => setText(e.target.value)}
                    placeholder="Type your question here..."
                    required
                    className="w-full bg-white border border-gray-200 rounded-[20px] p-4 text-dark focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all min-h-[120px] resize-none shadow-sm"
                />
             </div>

             <div className="flex flex-col gap-4">
                <label className="text-sm font-bold text-gray-700 ml-1">Options</label>
                
                {[option1, option2, option3, option4].map((opt, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                        <div 
                            onClick={() => setCorrectIdx(idx)}
                            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors ${correctIdx === idx ? 'border-green-500 bg-green-50 text-green-600' : 'border-gray-200 text-gray-300'}`}
                        >
                            {correctIdx === idx ? <Check size={20} /> : String.fromCharCode(65+idx)}
                        </div>
                        <div className="flex-1">
                            <input
                                type="text"
                                value={idx === 0 ? option1 : idx === 1 ? option2 : idx === 2 ? option3 : option4}
                                onChange={(e) => {
                                    const val = e.target.value;
                                    if(idx===0) setOption1(val);
                                    if(idx===1) setOption2(val);
                                    if(idx===2) setOption3(val);
                                    if(idx===3) setOption4(val);
                                }}
                                required
                                placeholder={`Option ${String.fromCharCode(65+idx)}`}
                                className="w-full bg-white border border-gray-200 rounded-[16px] py-3 px-4 focus:outline-none focus:border-primary transition-all"
                            />
                        </div>
                    </div>
                ))}
             </div>

             <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-100 p-3 rounded-lg">
                <AlertCircle size={16} />
                <p>Click the circle A/B/C/D to mark the correct answer.</p>
             </div>

             <Button type="submit" className="mt-4 shadow-lg">
                Save Question
             </Button>
          </form>
        </div>

      </div>
    </Layout>
  );
};