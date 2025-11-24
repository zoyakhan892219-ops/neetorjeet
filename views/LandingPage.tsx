import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/UI';
import { AppRoute } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="h-full flex flex-col p-8 justify-between relative z-10">
        
        {/* Top Decoration */}
        <div className="flex justify-center pt-10">
          <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm flex items-center gap-2 border border-white">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-xs font-bold text-gray-600 tracking-wide uppercase">#1 Learning Platform</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center text-center gap-6 mt-8">
          {/* Illustration Area */}
          <div className="relative w-full aspect-square max-w-[280px] mx-auto">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl transform scale-90" />
             <img 
                src="https://picsum.photos/600/600?grayscale" 
                alt="Study Illustration" 
                className="w-full h-full object-cover rounded-[40px] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white/50"
             />
             
             {/* Floating Badge */}
             <div className="absolute -right-4 top-10 bg-white p-3 rounded-2xl shadow-premium animate-bounce">
                <Sparkles className="text-yellow-400 fill-yellow-400" size={24} />
             </div>
          </div>

          <div className="space-y-3 mt-6">
            <h1 className="text-4xl font-bold text-dark leading-tight">
              Welcome to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">NEET JEET</span>
            </h1>
            <p className="text-gray-500 text-lg font-light px-4">
              Your Smart Preparation Partner. <br/> Master concepts with ease.
            </p>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-5 pb-6 mt-auto">
          <Button 
            fullWidth 
            onClick={() => navigate(AppRoute.SIGN_UP)}
            className="text-lg shadow-premium shadow-primary/30"
          >
            Get Started <ArrowRight size={20} />
          </Button>
          
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <span>Already have an account?</span>
            <button 
              onClick={() => navigate(AppRoute.SIGN_IN)}
              className="text-primary font-bold hover:underline"
            >
              Sign In
            </button>
          </div>
        </div>

      </div>
    </Layout>
  );
};