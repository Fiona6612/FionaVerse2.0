import React, { useState, useEffect } from 'react';
// FIX: Use namespace import for react-router-dom to resolve module issues.
import * as ReactRouterDom from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import MainLayout from './components/MainLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AchievementsPage from './pages/AchievementsPage';
import ProjectsPage from './pages/ProjectsPage';
import GalleryPage from './pages/GalleryPage';
import Background from './components/Background';
import { DataProvider } from './context/DataContext';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('fionaVerse_authenticated') === 'true';
  });

  const handleLoginSuccess = () => {
    sessionStorage.setItem('fionaVerse_authenticated', 'true');
    setIsAuthenticated(true);
  };

  return (
    <DataProvider>
      <Background />
      <ReactRouterDom.HashRouter>
        <ReactRouterDom.Routes>
          {!isAuthenticated ? (
            <ReactRouterDom.Route path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess} />} />
          ) : (
            <ReactRouterDom.Route path="/" element={<MainLayout />}>
              <ReactRouterDom.Route index element={<HomePage />} />
              <ReactRouterDom.Route path="about" element={<AboutPage />} />
              <ReactRouterDom.Route path="achievements" element={<AchievementsPage />} />
              <ReactRouterDom.Route path="projects" element={<ProjectsPage />} />
              <ReactRouterDom.Route path="gallery" element={<GalleryPage />} />
              <ReactRouterDom.Route path="*" element={<ReactRouterDom.Navigate to="/" replace />} />
            </ReactRouterDom.Route>
          )}
          <ReactRouterDom.Route path="*" element={<ReactRouterDom.Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
        </ReactRouterDom.Routes>
      </ReactRouterDom.HashRouter>
    </DataProvider>
  );
};

export default App;