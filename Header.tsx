import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Settings, User, LogOut, Menu, X, Bell, Image as ImageIcon } from 'lucide-react';

interface HeaderProps {
  user: any;
  language: string;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, language, onLogout }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const translations = {
    en: {
      dashboard: 'Dashboard',
      fields: 'Fields',
      reports: 'Reports',
      analytics: 'Analytics',
      notifications: 'Notifications',
      settings: 'Settings',
      profile: 'Profile',
      logout: 'Logout'
    },
    hi: {
      dashboard: 'डैशबोर्ड',
      fields: 'फील्ड्स',
      reports: 'रिपोर्ट्स',
      analytics: 'एनालिटिक्स',
      notifications: 'सूचनाएं',
      settings: 'सेटिंग्स',
      profile: 'प्रोफाइल',
      logout: 'लॉग आउट'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/check-crop', label: 'Check Crop' },
    { path: '/dashboard', label: t.dashboard },
    { path: '/weather', label: 'Weather' },
    { path: '/market', label: 'Market' },
    { path: '/map', label: 'Map' },
    { path: '/reports', label: 'Reports' }
  ];

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <header className="bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm border-b border-green-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-2 md:py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src="/Logo.jpg" alt="Logo" className="w-10 h-10 rounded-xl mr-2 object-cover border border-green-200 bg-white" />
            <h1 className="text-xl md:text-2xl font-bold text-green-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              AgriSight
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-medium transition-colors duration-200 px-3 py-1.5 rounded-lg ${
                  isActivePath(item.path)
                    ? 'text-green-900 bg-green-100'
                    : 'text-green-700 hover:text-green-900 hover:bg-green-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-2 md:space-x-3">
            {/* Notifications */}
            <Link
              to="/notifications"
              className={`p-2 rounded-full transition-all duration-200 ${
                isActivePath('/notifications')
                  ? 'text-green-800 bg-green-100'
                  : 'text-green-600 hover:text-green-800 hover:bg-green-50'
              }`}
              aria-label="Notifications"
            >
              <Bell size={20} />
            </Link>
            {/* Settings */}
            <Link
              to="/settings"
              className={`p-2 rounded-full transition-all duration-200 ${
                isActivePath('/settings')
                  ? 'text-green-800 bg-green-100'
                  : 'text-green-600 hover:text-green-800 hover:bg-green-50'
              }`}
            >
              <Settings size={20} />
            </Link>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center space-x-2 p-1.5 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-all duration-200"
              >
                <User size={20} />
                <span className="font-medium hidden sm:block">{user?.name}</span>
              </button>
              
              {/* Dropdown Menu */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-green-100 z-50">
                  <Link
                    to="/profile"
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="block px-4 py-2 text-green-700 hover:bg-green-50 rounded-t-lg transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-2">
                      <User size={16} />
                      <span>{t.profile}</span>
                    </div>
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setIsProfileDropdownOpen(false)}
                    className="block px-4 py-2 text-green-700 hover:bg-green-50 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-2">
                      <Settings size={16} />
                      <span>{t.settings}</span>
                    </div>
                  </Link>
                  <hr className="border-green-100" />
                  <button
                    onClick={() => {
                      setIsProfileDropdownOpen(false);
                      onLogout();
                    }}
                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-b-lg transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-2">
                      <LogOut size={16} />
                      <span>{t.logout}</span>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-full transition-all duration-200"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-green-100">
            <nav className="flex flex-col space-y-2 mt-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-medium transition-colors duration-200 px-3 py-2 rounded-lg ${
                    isActivePath(item.path)
                      ? 'text-green-900 bg-green-100'
                      : 'text-green-700 hover:text-green-900 hover:bg-green-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;