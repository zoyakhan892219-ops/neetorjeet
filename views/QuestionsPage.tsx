import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/UI';
import { useData } from '../contexts/DataContext';
import { AppRoute } from '../types';
import { ChevronLeft, Clock, CheckCircle, XCircle, AlertCircle, Trophy, Coins, Home, Star } from 'lucide-react';

export const QuestionsPage: React.FC = () => {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();
  const { chapters, addPoints, quizTimer } = useData();

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState(quizTimer);
  const timerRef = useRef<number | null>(null);
  
  // Quiz Stats
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);

  const chapter = chapters.find(c => c.id === chapterId);
  const questions = chapter ? chapter.questions : [];
  const currentQuestion = questions[currentQIndex];
  const isLastQuestion = currentQIndex === questions.length - 1;

  // Define handler BEFORE useEffect to avoid initialization issues
  const handleTimeUp = useCallback(() => {
      setIsSubmitted(true);
  }, []);

  // Timer Logic
  useEffect(() => {
    if (showResult || !currentQuestion) return;

    // Reset for new question
    setTimeLeft(quizTimer);
    setIsSubmitted(false);
    setSelectedOption(null);

    // Clear any existing timer
    if (timerRef.current) window.clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Time's up!
          if (timerRef.current) window.clearInterval(timerRef.current);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [currentQIndex, showResult, quizTimer, handleTimeUp, currentQuestion]); 

  const handleOptionClick = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleCheck = () => {
    if (selectedOption !== null && !isSubmitted) {
      setIsSubmitted(true);
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (selectedOption === currentQuestion.correct) {
        setScore(prev => prev + 1);
      }
    }
  };

  const handleNext = () => {
    if (isLastQuestion) {
      finishQuiz();
    } else {
      setCurrentQIndex(prev => prev + 1);
    }
  };

  const finishQuiz = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    const finalPoints = score * 10;
    setEarnedPoints(finalPoints);
    addPoints(finalPoints);
    setShowResult(true);
  };

  const handleBack = () => {
      if(chapter?.category) navigate(`/chapters/${chapter.category}`);
      else navigate(AppRoute.HOME);
  };

  const getOptionStyle = (index: number) => {
    const baseStyle = "w-full p-4 rounded-[16px] border-2 flex items-center justify-between transition-all duration-200 font-medium text-left ";
    
    if (!isSubmitted) {
      if (selectedOption === index) {
        return baseStyle + "border-primary bg-primary/5 text-primary shadow-sm";
      }
      return baseStyle + "border-transparent bg-gray-50 text-gray-600 hover:bg-gray-100";
    }

    // Submitted State
    if (index === currentQuestion.correct) {
        return baseStyle + "border-green-500 bg-green-50 text-green-700";
    }
    if (selectedOption === index && index !== currentQuestion.correct) {
        return baseStyle + "border-red-500 bg-red-50 text-red-700";
    }
    
    return baseStyle + "border-transparent bg-gray-50 text-gray-400 opacity-50";
  };

  if (!chapter || questions.length === 0) {
      return (
          <Layout hideBlobs>
             <div className="flex flex-col h-full bg-[#F8FAFC] p-6 justify-center items-center text-center">
                 <AlertCircle size={48} className="opacity-50 mb-4 text-gray-400" />
                 <h2 className="text-xl font-bold mb-2">No Questions</h2>
                 <p className="text-gray-500 mb-6">This chapter is empty.</p>
                 <Button onClick={handleBack} variant="outline">Go Back</Button>
             </div>
          </Layout>
      );
  }

  if (showResult) {
      return (
        <Layout hideBlobs>
          <div className="flex flex-col h-full bg-white items-center justify-center p-6 text-center">
            <div className="w-32 h-32 mb-6 bg-yellow-100 rounded-full flex items-center justify-center animate-scale-up">
               <Trophy size={64} className="text-yellow-500" />
            </div>
            <h1 className="text-3xl font-bold text-dark mb-2">Quiz Complete!</h1>
            <p className="text-gray-500 mb-8">You answered {score} out of {questions.length} correctly.</p>

            <div className="bg-gray-50 rounded-2xl p-6 w-full mb-6 flex justify-around">
                 <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{score * 10}</div>
                    <div className="text-xs text-gray-400 uppercase font-bold">Points</div>
                 </div>
                 <div className="text-center">
                    <div className="text-2xl font-bold text-green-500">{Math.round((score/questions.length)*100)}%</div>
                    <div className="text-xs text-gray-400 uppercase font-bold">Accuracy</div>
                 </div>
            </div>

            <Button onClick={() => navigate(AppRoute.HOME)} fullWidth className="mb-4">
                Back to Home
            </Button>
            <button onClick={() => {
                setShowResult(false);
                setCurrentQIndex(0);
                setScore(0);
            }} className="text-primary font-bold">Restart Quiz</button>
          </div>
        </Layout>
      );
  }

  return (
    <Layout hideBlobs>
      <div className="flex flex-col h-full bg-[#F8FAFC]">
        
        {/* Header */}
        <div className="pt-8 pb-4 px-6 bg-white shadow-sm z-20">
          <div className="flex items-center justify-between mb-4">
            <button onClick={handleBack} className="p-2 rounded-full hover:bg-gray-100">
                <ChevronLeft size={24} />
            </button>
            
            {/* Timer Display */}
            <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${timeLeft <= 3 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 text-dark'}`}>
                <Clock size={16} />
                <span>00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
            </div>

            <button className="p-2 rounded-full hover:bg-gray-100 opacity-0 pointer-events-none"><AlertCircle size={24} /></button>
          </div>
          
          {/* Progress */}
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full transition-all duration-500" style={{ width: `${((currentQIndex + 1) / questions.length) * 100}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-2 font-medium text-right">Q {currentQIndex + 1}/{questions.length}</p>
        </div>

        {/* Question */}
        <div className="flex-1 overflow-y-auto p-6 pb-24 no-scrollbar">
          <h2 className="text-xl font-bold text-dark leading-relaxed mb-8">{currentQuestion.text}</h2>
          <div className="flex flex-col gap-3">
            {currentQuestion.options.map((option, idx) => (
                <button 
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    className={getOptionStyle(idx)}
                    disabled={isSubmitted}
                >
                    <span>{String.fromCharCode(65 + idx)}. {option}</span>
                    {isSubmitted ? (
                        idx === currentQuestion.correct ? <CheckCircle size={20} className="text-green-500"/> : (selectedOption === idx ? <XCircle size={20} className="text-red-500"/> : null)
                    ) : (
                        <div className={`w-5 h-5 rounded-full border-2 ${selectedOption === idx ? 'border-primary bg-primary' : 'border-gray-300'}`} />
                    )}
                </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 w-full bg-white p-6 shadow-up z-30">
             {!isSubmitted ? (
                 <Button onClick={handleCheck} fullWidth disabled={selectedOption === null}>Check Answer</Button>
             ) : (
                 <Button onClick={handleNext} fullWidth>{isLastQuestion ? 'Finish Quiz' : 'Next Question'}</Button>
             )}
        </div>

      </div>
    </Layout>
  );
};