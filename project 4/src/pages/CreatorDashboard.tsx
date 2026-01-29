import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/creator-suite/Sidebar';
import Header from '../components/creator-suite/Header';
import Dashboard from '../components/creator-suite/pages/Dashboard';
import PerformanceOverview from '../components/creator-suite/pages/PerformanceOverview';
import AudienceInsights from '../components/creator-suite/pages/AudienceInsights';
import ContentAnalysis from '../components/creator-suite/pages/ContentAnalysis';
import Campaigns from '../components/creator-suite/pages/Campaigns';
import Invites from '../components/creator-suite/pages/Invites';
import Settings from '../components/creator-suite/pages/Settings';
import LoginPage from '../components/creator-suite/LoginPage';

const CreatorDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user is on the login page
  const isLoginPage = location.pathname === '/creator-suite' || location.pathname === '/creator-suite/';

  // Check for authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('creator_suite_token');
      if (token) {
        setIsAuthenticated(true);
      }
    };
    
    checkAuth();
  }, []);

  // Handle login
  const handleLogin = (email: string, password: string) => {
    // Simple authentication for demo
    if (email === 'demo@creator.com' && password === 'Creator123!') {
      localStorage.setItem('creator_suite_token', 'demo-token-12345');
      setIsAuthenticated(true);
      navigate('/creator-suite/dashboard');
      return true;
    }
    return false;
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('creator_suite_token');
    setIsAuthenticated(false);
    navigate('/creator-suite');
  };

  // If not authenticated and not on login page, redirect to login
  useEffect(() => {
    if (!isAuthenticated && !isLoginPage) {
      navigate('/creator-suite');
    }
  }, [isAuthenticated, isLoginPage, navigate]);

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-secondary-950">
      <Sidebar isOpen={sidebarOpen} onLogout={handleLogout} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
          userName="Demo Creator"
          userAvatar="https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400"
        />
        <main className="flex-1 overflow-auto p-6 bg-secondary-900">
          <Routes>
            <Route path="/" element={<Navigate to="/creator-suite/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/performance-overview" element={<PerformanceOverview />} />
            <Route path="/audience-insights" element={<AudienceInsights />} />
            <Route path="/content-analysis" element={<ContentAnalysis />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/invites" element={<Invites />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default CreatorDashboard;