import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button, Input, SocialButton } from '../components/UI';
import { AppRoute } from '../types';
import { Mail, Lock, User, Phone, ChevronLeft, Chrome } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isSignUp = location.pathname === AppRoute.SIGN_UP;

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth delay
    navigate(AppRoute.HOME);
  };

  return (
    <Layout>
      <div className="p-6 h-full flex flex-col overflow-y-auto no-scrollbar">
        
        {/* Header */}
        <div className="flex items-center mb-8 pt-4">
          <button 
            onClick={() => navigate(AppRoute.LANDING)}
            className="p-3 rounded-full bg-white border border-gray-100 hover:bg-gray-50 text-gray-600 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 text-dark">
            {isSignUp ? "Create Account" : "Welcome Back"}
          </h2>
          <p className="text-gray-500">
            {isSignUp 
              ? "Sign up to start your learning journey" 
              : "Sign in to continue your preparation"
            }
          </p>
        </div>

        <form onSubmit={handleAuth} className="flex flex-col gap-5">
          {isSignUp && (
            <>
              <Input 
                label="Full Name" 
                placeholder="Enter your full name" 
                icon={<User size={20} />}
              />
              <Input 
                label="Mobile Number" 
                placeholder="Enter mobile number" 
                type="tel"
                icon={<Phone size={20} />}
              />
            </>
          )}
          
          <Input 
            label="Email Address" 
            placeholder="student@example.com" 
            type="email"
            icon={<Mail size={20} />}
          />
          
          <Input 
            label="Password" 
            placeholder="••••••••" 
            type="password"
            icon={<Lock size={20} />}
          />

          {isSignUp && (
            <Input 
              label="Confirm Password" 
              placeholder="••••••••" 
              type="password"
              icon={<Lock size={20} />}
            />
          )}

          {!isSignUp && (
            <div className="flex justify-end">
              <button type="button" className="text-sm text-primary font-semibold">
                Forgot Password?
              </button>
            </div>
          )}

          <Button type="submit" fullWidth className="mt-4 text-lg">
            {isSignUp ? "Create Account" : "Sign In"}
          </Button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[#F5F7FA] text-gray-400 font-medium">Or continue with</span>
            </div>
          </div>

          <SocialButton 
            icon={<Chrome size={20} className="text-orange-500" />} // Simulating Google colors via Chrome icon
            label="Google"
          />

        </form>

        <div className="mt-auto pt-8 pb-4 text-center">
          <p className="text-gray-500">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button 
              type="button"
              onClick={() => navigate(isSignUp ? AppRoute.SIGN_IN : AppRoute.SIGN_UP)}
              className="text-primary font-bold ml-1 hover:underline"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>

      </div>
    </Layout>
  );
};