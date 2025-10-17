import React, { useState } from 'react';
import Header from './Header';
import CropHealthCard from './CropHealthCard';
import WeatherWidget from './WeatherWidget';
import MarketPrices from './MarketPrices';
import RecommendationPanel from './RecommendationPanel';
import InteractiveMap from './InteractiveMap';
import ReportsSection from './ReportsSection';
import NotificationPanel from './NotificationPanel';

interface DashboardProps {
  user: any;
  language: string;
  onPageChange: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, language, onPageChange }) => {
  const [selectedField, setSelectedField] = useState(null);

  const translations = {
    en: {
      dashboard: 'Dashboard',
      welcome: 'Welcome back',
      overview: 'Farm Overview',
      quickActions: 'Quick Actions',
      addField: 'Add New Field',
      viewReports: 'View Reports',
      scheduleIrrigation: 'Schedule Irrigation'
    },
    hi: {
      dashboard: 'डैशबोर्ड',
      welcome: 'वापस आपका स्वागत है',
      overview: 'फार्म अवलोकन',
      quickActions: 'त्वरित कार्य',
      addField: 'नया फील्ड जोड़ें',
      viewReports: 'रिपोर्ट देखें',
      scheduleIrrigation: 'सिंचाई निर्धारित करें'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  // Dummy logout handler for Header
  const handleLogout = () => { window.location.href = '/'; };
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      <Header user={user} language={language} onLogout={handleLogout} />
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {t.welcome}, {user?.name}!
          </h1>
          <p className="text-green-600 text-lg">{t.overview}</p>
        </div>

        {/* Infographic Bar */}
        <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Example counters, replace with real data */}
          <div className="bg-white rounded-xl shadow flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-green-700">4</span>
            <span className="text-green-600 text-sm">Fields Monitored</span>
          </div>
          <div className="bg-white rounded-xl shadow flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-green-700">92%</span>
            <span className="text-green-600 text-sm">Crops Healthy</span>
          </div>
          <div className="bg-white rounded-xl shadow flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-green-700">8</span>
            <span className="text-green-600 text-sm">Reports This Month</span>
          </div>
          <div className="bg-white rounded-xl shadow flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-green-700">₹1.2L</span>
            <span className="text-green-600 text-sm">Market Value</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-green-800 mb-4">{t.quickActions}</h2>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onPageChange('field-form')}
              className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transform transition-all duration-200 hover:scale-105 shadow-lg"
            >
              {t.addField}
            </button>
            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transform transition-all duration-200 hover:scale-105 shadow-lg">
              {t.viewReports}
            </button>
            <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transform transition-all duration-200 hover:scale-105 shadow-lg">
              {t.scheduleIrrigation}
            </button>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column - Main Cards */}
          <div className="lg:col-span-3 space-y-8">
            {/* 1. Check Crop Health Pie Charts */}
            <div className="bg-white rounded-2xl shadow p-6 mb-4">
              <h3 className="text-xl font-bold text-green-800 mb-4">Crop Health</h3>
              {/* TODO: Insert multiple pie charts for health, pest, nutrients */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center">[Pie: Healthy vs Stressed]</div>
                  <span className="mt-2 text-green-700 text-sm">Healthy vs Stressed</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center">[Pie: Pest]</div>
                  <span className="mt-2 text-green-700 text-sm">Pest Presence</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 bg-green-50 rounded-full flex items-center justify-center">[Pie: Nutrient Deficiency]</div>
                  <span className="mt-2 text-green-700 text-sm">Nutrient Deficiency</span>
                </div>
              </div>
            </div>

            {/* 2. Weather Info Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-white rounded-xl shadow flex flex-col items-center p-4">
                <span className="text-3xl">🌡</span>
                <span className="font-bold text-green-800 text-lg">28°C</span>
                <span className="text-green-600 text-xs">Temperature</span>
              </div>
              <div className="bg-white rounded-xl shadow flex flex-col items-center p-4">
                <span className="text-3xl">☔</span>
                <span className="font-bold text-green-800 text-lg">12%</span>
                <span className="text-green-600 text-xs">Rain Probability</span>
              </div>
              <div className="bg-white rounded-xl shadow flex flex-col items-center p-4">
                <span className="text-3xl">💨</span>
                <span className="font-bold text-green-800 text-lg">8 km/h</span>
                <span className="text-green-600 text-xs">Wind Speed</span>
              </div>
              <div className="bg-white rounded-xl shadow flex flex-col items-center p-4">
                <span className="text-3xl">🌱</span>
                <span className="font-bold text-green-800 text-lg">68%</span>
                <span className="text-green-600 text-xs">Humidity</span>
                <div className="w-full mt-2 h-2 bg-green-100 rounded-full">
                  <div className="h-2 bg-green-500 rounded-full" style={{ width: '68%' }}></div>
                </div>
              </div>
            </div>

            {/* 3. Market Rates Analytics */}
            <div className="bg-white rounded-2xl shadow p-6 mb-4">
              <h3 className="text-xl font-bold text-green-800 mb-4">Market Analytics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-40 h-40 bg-yellow-50 rounded-full flex items-center justify-center">[Pie: Crop Sales]</div>
                  <span className="mt-2 text-yellow-700 text-sm">Crop Sales Distribution</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-full h-40 bg-yellow-50 rounded-xl flex items-center justify-center">[Bar: Price Trends]</div>
                  <span className="mt-2 text-yellow-700 text-sm">Price Trends (7-30 days)</span>
                </div>
              </div>
            </div>

            {/* 4. Parameter Line Graphs */}
            <div className="bg-white rounded-2xl shadow p-6 mb-4">
              <h3 className="text-xl font-bold text-green-800 mb-4">Farm Parameters</h3>
              <div className="w-full h-48 bg-blue-50 rounded-xl flex items-center justify-center">[Line: Soil Moisture, Temp, Growth]</div>
            </div>

            {/* 5. Interactive Map with Heatmaps */}
            <div className="bg-white rounded-2xl shadow p-6 mb-4">
              <h3 className="text-xl font-bold text-green-800 mb-4">Field Map & Heatmaps</h3>
              <InteractiveMap 
                language={language} 
                onFieldSelect={setSelectedField}
                selectedField={selectedField}
              />
              <div className="w-full h-32 bg-green-100 rounded-xl flex items-center justify-center mt-4">[Heatmap: Crop Health, Soil Moisture, Pest]</div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            <NotificationPanel language={language} />
            {/* Enhanced Recommendations/Alerts */}
            <div className="bg-white rounded-2xl shadow p-6">
              <RecommendationPanel language={language} />
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-yellow-700 font-semibold"><span>⚠</span> Pest Alert: 2 fields</div>
                <div className="flex items-center gap-2 text-blue-700 font-semibold"><span>💧</span> Irrigation Needed: 1 field</div>
                <div className="flex items-center gap-2 text-green-700 font-semibold"><span>✅</span> Fertilization Recommended</div>
              </div>
            </div>
            {/* Task Progress Bar */}
            <div className="bg-white rounded-2xl shadow p-6">
              <div className="font-bold text-green-800 mb-2">Irrigation Progress</div>
              <div className="w-full h-4 bg-green-100 rounded-full">
                <div className="h-4 bg-green-500 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <div className="text-green-700 text-xs mt-1">3/5 fields scheduled</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;