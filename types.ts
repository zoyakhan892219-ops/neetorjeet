import { LucideIcon } from 'lucide-react';

export enum AppRoute {
  LANDING = '/',
  SIGN_IN = '/signin',
  SIGN_UP = '/signup',
  HOME = '/home',
  PROFILE = '/profile',
  REDEEM = '/redeem',
  
  // Generic Routes for all subjects
  CHAPTERS = '/chapters/:category',
  QUESTIONS = '/questions/:chapterId',
  
  // Admin Routes
  ADMIN_DASHBOARD = '/admin',
  ADMIN_CHAPTER_DETAIL = '/admin/chapter/:chapterId',
  ADMIN_ADD_QUESTION = '/admin/chapter/:chapterId/add',
}

export interface CategoryItem {
  id: string;
  title: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  count: string;
  slug: string; // e.g. 'physics', 'chemistry'
}

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  points: number;
  status: 'active' | 'banned';
  joinedDate: string;
  ipAddress: string; // For fraud detection
  isFlagged?: boolean; // Potential multiple account flag
}

export interface PaymentMethod {
  id: string;
  name: string; // e.g., "UPI", "Paytm", "Bank Transfer"
  isEnabled: boolean;
}

export interface RedemptionRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number; // Points
  paymentMethodName: string; // e.g. "UPI"
  paymentDetails: string; // e.g. the UPI ID
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string; // Proof of payment or Rejection reason
  date: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info';
  date: string;
  isRead: boolean;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number; // 0-3 index
}

export interface Chapter {
  id: string;
  title: string;
  category: string; // 'physics', 'chemistry', 'biology', 'papers', 'mock', 'solutions'
  questions: Question[];
  icon: string; // Store icon name as string
  color: string;
  bg: string;
}