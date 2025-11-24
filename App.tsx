import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './views/LandingPage';
import { AuthPage } from './views/AuthPage';
import { HomePage } from './views/HomePage';
import { ProfilePage } from './views/ProfilePage';
import { RedeemPage } from './views/RedeemPage';
import { ChaptersPage } from './views/ChaptersPage';
import { QuestionsPage } from './views/QuestionsPage';
import { AdminDashboard } from './views/admin/AdminDashboard';
import { AdminChapterDetail } from './views/admin/AdminChapterDetail';
import { AdminAddQuestion } from './views/admin/AdminAddQuestion';
import { DataProvider } from './contexts/DataContext';
import { AppRoute } from './types';

const App: React.FC = () => {
  return (
    <DataProvider>
      <HashRouter>
        <Routes>
          <Route path={AppRoute.LANDING} element={<LandingPage />} />
          <Route path={AppRoute.SIGN_IN} element={<AuthPage />} />
          <Route path={AppRoute.SIGN_UP} element={<AuthPage />} />
          <Route path={AppRoute.HOME} element={<HomePage />} />
          <Route path={AppRoute.PROFILE} element={<ProfilePage />} />
          <Route path={AppRoute.REDEEM} element={<RedeemPage />} />
          
          {/* Generic Content Routes */}
          <Route path={AppRoute.CHAPTERS} element={<ChaptersPage />} />
          <Route path={AppRoute.QUESTIONS} element={<QuestionsPage />} />
          
          {/* Admin Routes */}
          <Route path={AppRoute.ADMIN_DASHBOARD} element={<AdminDashboard />} />
          <Route path={AppRoute.ADMIN_CHAPTER_DETAIL} element={<AdminChapterDetail />} />
          <Route path={AppRoute.ADMIN_ADD_QUESTION} element={<AdminAddQuestion />} />

          {/* Catch-all route to prevent white screens on invalid URLs */}
          <Route path="*" element={<Navigate to={AppRoute.HOME} replace />} />
        </Routes>
      </HashRouter>
    </DataProvider>
  );
};

export default App;