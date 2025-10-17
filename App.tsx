import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Fields from './pages/Fields';
import Reports from './pages/Reports';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Home from './pages/Home';
import Weather from './pages/Weather';
import Market from './pages/Market';
import Recommendations from './pages/Recommendations';
import MapPage from './pages/Map';
import GeneratedReports from './pages/GeneratedReports';
import Notifications from './pages/Notifications';
import CheckCrop from './pages/CheckCrop';

function App() {
  const [user, setUser] = useState(null);
  const [language, setLanguage] = useState('en');

  const handleLogin = (userData: any) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
        <LoginPage 
          onLogin={handleLogin} 
          language={language}
        />
      </div>
    );
  }

  return (
    <Router>
      <Layout user={user} language={language} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard language={language} />} />
          <Route path="/check-crop" element={<CheckCrop language={language} />} />
          <Route path="/weather" element={<Weather language={language} />} />
          <Route path="/market" element={<Market language={language} />} />
          <Route path="/recommendations" element={<Recommendations language={language} />} />
          <Route path="/map" element={<MapPage language={language} />} />
          <Route path="/generated-reports" element={<GeneratedReports language={language} />} />
          <Route path="/reports" element={<Reports language={language} />} />
          <Route path="/notifications" element={<Notifications language={language} />} />
          <Route path="/fields" element={<Fields language={language} />} />
          <Route path="/reports" element={<Reports language={language} />} />
          <Route path="/analytics" element={<Analytics language={language} />} />
          <Route path="/settings" element={<Settings language={language} />} />
          <Route path="/profile" element={<Profile language={language} user={user} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;