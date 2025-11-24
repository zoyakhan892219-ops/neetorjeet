import React, { ReactNode } from 'react';
import { BottomNav } from './BottomNav';

interface LayoutProps {
  children: ReactNode;
  hideBlobs?: boolean;
  showBottomNav?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, hideBlobs = false, showBottomNav = false }) => {
  return (
    <div className="min-h-screen w-full flex justify-center bg-[#F5F7FA]">
      {/* Mobile Container Constraint */}
      <div className="w-full max-w-md min-h-screen bg-white shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Ambient Background Blobs */}
        {!hideBlobs && (
          <>
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl mix-blend-multiply animate-blob" />
            <div className="absolute top-40 -right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000" />
            <div className="absolute -bottom-10 left-10 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-4000" />
          </>
        )}

        <div className="relative z-10 flex-1 flex flex-col h-full overflow-hidden">
          {/* Content Wrapper */}
          <div className="flex-1 flex flex-col h-full overflow-hidden relative">
            {children}
          </div>

          {/* Bottom Navigation */}
          {showBottomNav && <BottomNav />}
        </div>
      </div>
    </div>
  );
};
