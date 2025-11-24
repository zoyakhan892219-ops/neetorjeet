import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Chapter, Question, User, RedemptionRequest, PaymentMethod, Notification } from '../types';

// Helper to generate dummy questions for filling content
const generateQuestions = (count: number, subject: string): Question[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: Date.now() + i,
    text: `Sample ${subject} Question ${i + 1}: What is the scientific significance of variable X in this context?`,
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: Math.floor(Math.random() * 4)
  }));
};

// Initial Mock Data for All Categories
const INITIAL_CHAPTERS: Chapter[] = [
  // --- PHYSICS ---
  { 
    id: 'phy-1', 
    title: 'Kinematics', 
    category: 'physics',
    questions: [
      { id: 101, text: "A particle moves along a straight line such that s = 3t³ + 7t². Accel at t=1s?", options: ["18 m/s²", "32 m/s²", "29 m/s²", "24 m/s²"], correct: 1 },
      { id: 102, text: "Area under velocity-time graph represents:", options: ["Force", "Acceleration", "Displacement", "Momentum"], correct: 2 },
      ...generateQuestions(8, "Physics")
    ], 
    icon: 'Move3d', color: 'text-blue-500', bg: 'bg-blue-100' 
  },
  { 
    id: 'phy-2', title: 'Thermodynamics', category: 'physics',
    questions: generateQuestions(10, "Thermodynamics"), 
    icon: 'Thermometer', color: 'text-red-500', bg: 'bg-red-100' 
  },

  // --- CHEMISTRY ---
  { 
    id: 'chem-1', title: 'Atomic Structure', category: 'chemistry',
    questions: generateQuestions(10, "Atomic Structure"), 
    icon: 'Atom', color: 'text-purple-500', bg: 'bg-purple-100' 
  },
  { 
    id: 'chem-2', title: 'Chemical Bonding', category: 'chemistry',
    questions: generateQuestions(10, "Bonding"), 
    icon: 'Zap', color: 'text-indigo-500', bg: 'bg-indigo-100' 
  },

  // --- BIOLOGY ---
  { 
    id: 'bio-1', title: 'Cell: The Unit of Life', category: 'biology',
    questions: generateQuestions(10, "Cell Biology"), 
    icon: 'Dna', color: 'text-green-500', bg: 'bg-green-100' 
  },
  { 
    id: 'bio-2', title: 'Plant Kingdom', category: 'biology',
    questions: generateQuestions(10, "Botany"), 
    icon: 'Sprout', color: 'text-emerald-500', bg: 'bg-emerald-100' 
  },

  // --- PAPERS ---
  { 
    id: 'paper-2023', title: 'NEET 2023 Paper', category: 'papers',
    questions: generateQuestions(10, "NEET 2023"), 
    icon: 'FileText', color: 'text-amber-500', bg: 'bg-amber-100' 
  },
  
  // --- MOCK TEST ---
  { 
    id: 'mock-1', title: 'Full Syllabus Mock 1', category: 'mock',
    questions: generateQuestions(10, "Mock Test"), 
    icon: 'CheckCircle2', color: 'text-pink-500', bg: 'bg-pink-100' 
  },

  // --- SOLUTIONS ---
  { 
    id: 'sol-1', title: 'NCERT Solutions Class 11', category: 'solutions',
    questions: generateQuestions(10, "NCERT Ex"), 
    icon: 'BookOpen', color: 'text-cyan-500', bg: 'bg-cyan-100' 
  },
];

// Mock Users
const INITIAL_USERS: User[] = [
    { id: 'u1', name: 'Rahul Kumar', email: 'rahul@test.com', mobile: '9876543210', points: 150, status: 'active', joinedDate: '2023-10-15', ipAddress: '192.168.1.1' },
    { id: 'u2', name: 'Sneha Singh', email: 'sneha@test.com', mobile: '9876543211', points: 450, status: 'active', joinedDate: '2023-10-16', ipAddress: '192.168.1.2' },
    { id: 'u3', name: 'Amit Fraud', email: 'amit@fake.com', mobile: '9876543212', points: 1200, status: 'active', joinedDate: '2023-10-20', ipAddress: '192.168.1.5', isFlagged: true }, 
];

const INITIAL_REQUESTS: RedemptionRequest[] = [
    { id: 'r1', userId: 'u2', userName: 'Sneha Singh', amount: 200, paymentMethodName: 'UPI', paymentDetails: 'sneha@upi', status: 'pending', date: '2023-10-21' },
];

const INITIAL_PAYMENT_METHODS: PaymentMethod[] = [
    { id: 'pm1', name: 'UPI', isEnabled: true },
    { id: 'pm2', name: 'Paytm Wallet', isEnabled: true },
    { id: 'pm3', name: 'Bank Transfer', isEnabled: true },
];

interface DataContextType {
  // Content
  chapters: Chapter[];
  addChapter: (chapter: Chapter) => void;
  deleteChapter: (id: string) => void;
  updateChapter: (chapter: Chapter) => void;
  addQuestion: (chapterId: string, question: Question) => void;
  deleteQuestion: (chapterId: string, questionId: number) => void;

  // Timer Settings
  quizTimer: number; // in seconds
  setQuizTimer: (seconds: number) => void;

  // User
  userPoints: number;
  addPoints: (amount: number) => void;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  
  // Admin
  allUsers: User[];
  redemptionRequests: RedemptionRequest[];
  paymentMethods: PaymentMethod[];
  addPaymentMethod: (name: string) => void;
  deletePaymentMethod: (id: string) => void;
  requestRedemption: (amount: number, method: string, details: string) => void;
  approveRedemption: (requestId: string, proof: string) => void;
  rejectRedemption: (requestId: string, reason: string) => void;
  toggleUserBan: (userId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [chapters, setChapters] = useState<Chapter[]>(INITIAL_CHAPTERS);
  const [userPoints, setUserPoints] = useState<number>(150); 
  const [allUsers, setAllUsers] = useState<User[]>(INITIAL_USERS);
  const [redemptionRequests, setRedemptionRequests] = useState<RedemptionRequest[]>(INITIAL_REQUESTS);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(INITIAL_PAYMENT_METHODS);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  // Timer State - Default 10 seconds
  const [quizTimer, setQuizTimer] = useState<number>(10);

  // --- Content Logic ---
  const addChapter = (chapter: Chapter) => setChapters([...chapters, chapter]);
  const deleteChapter = (id: string) => setChapters(chapters.filter(c => c.id !== id));
  const updateChapter = (updatedChapter: Chapter) => setChapters(chapters.map(c => c.id === updatedChapter.id ? updatedChapter : c));
  
  const addQuestion = (chapterId: string, question: Question) => {
    setChapters(chapters.map(c => {
      if (c.id === chapterId) {
        return { ...c, questions: [...c.questions, question] };
      }
      return c;
    }));
  };

  const deleteQuestion = (chapterId: string, questionId: number) => {
    setChapters(chapters.map(c => {
      if (c.id === chapterId) {
        return { ...c, questions: c.questions.filter(q => q.id !== questionId) };
      }
      return c;
    }));
  };

  // --- User Logic ---
  const addPoints = (amount: number) => {
    setUserPoints(prev => prev + amount);
    // Update admin view too
    setAllUsers(prev => prev.map(u => u.id === 'u1' ? { ...u, points: u.points + amount } : u));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const requestRedemption = (amount: number, method: string, details: string) => {
      if (userPoints < amount) return;
      setUserPoints(prev => prev - amount);
      const newRequest: RedemptionRequest = {
          id: `req-${Date.now()}`,
          userId: 'u1',
          userName: 'Rahul Kumar',
          amount: amount,
          paymentMethodName: method,
          paymentDetails: details,
          status: 'pending',
          date: new Date().toISOString().split('T')[0]
      };
      setRedemptionRequests([newRequest, ...redemptionRequests]);
  };

  // --- Admin Logic ---
  const addPaymentMethod = (name: string) => {
      setPaymentMethods([...paymentMethods, { id: `pm-${Date.now()}`, name, isEnabled: true }]);
  };

  const deletePaymentMethod = (id: string) => {
      setPaymentMethods(paymentMethods.filter(pm => pm.id !== id));
  };

  const approveRedemption = (requestId: string, proof: string) => {
      const req = redemptionRequests.find(r => r.id === requestId);
      if (!req) return;
      setRedemptionRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'approved', adminNote: proof } : r));
      const newNotif: Notification = {
          id: `notif-${Date.now()}`,
          userId: req.userId,
          title: 'Payout Approved! 🎉',
          message: `Your request for ${req.amount} coins has been processed.`,
          type: 'success',
          date: 'Just now',
          isRead: false
      };
      if (req.userId === 'u1') setNotifications(prev => [newNotif, ...prev]);
  };

  const rejectRedemption = (requestId: string, reason: string) => {
      const request = redemptionRequests.find(r => r.id === requestId);
      if (request && request.status === 'pending') {
          setAllUsers(prev => prev.map(u => u.id === request.userId ? { ...u, points: u.points + request.amount } : u));
          if (request.userId === 'u1') setUserPoints(prev => prev + request.amount);
          setRedemptionRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'rejected', adminNote: reason } : r));
           const newNotif: Notification = {
            id: `notif-${Date.now()}`,
            userId: request.userId,
            title: 'Payout Rejected',
            message: `Points refunded. Reason: ${reason}`,
            type: 'error',
            date: 'Just now',
            isRead: false
        };
        if (request.userId === 'u1') setNotifications(prev => [newNotif, ...prev]);
      }
  };

  const toggleUserBan = (userId: string) => {
      setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'active' ? 'banned' : 'active' } : u));
  };

  return (
    <DataContext.Provider value={{ 
      chapters, addChapter, deleteChapter, updateChapter, addQuestion, deleteQuestion,
      quizTimer, setQuizTimer,
      userPoints, addPoints, notifications, markNotificationRead,
      allUsers, redemptionRequests, paymentMethods,
      addPaymentMethod, deletePaymentMethod, requestRedemption, approveRedemption, rejectRedemption, toggleUserBan
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};