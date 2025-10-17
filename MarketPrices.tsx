import React, { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react';

interface MarketPricesProps {
  language: string;
}

const MarketPrices: React.FC<MarketPricesProps> = ({ language }) => {
  const [viewMode, setViewMode] = useState<'list' | 'chart'>('list');

  const translations = {
    en: {
      title: 'Market Prices',
      pricePerKg: 'per kg',
      change: 'Change',
      viewChart: 'Chart View',
      viewList: 'List View',
      lastUpdate: 'Last updated',
      high: 'High',
      low: 'Low',
      volume: 'Volume'
    },
    hi: {
      title: 'बाजार भाव',
      pricePerKg: 'प्रति किलो',
      change: 'बदलाव',
      viewChart: 'चार्ट देखें',
      viewList: 'सूची देखें',
      lastUpdate: 'अंतिम अपडेट',
      high: 'उच्च',
      low: 'न्यूनतम',
      volume: 'मात्रा'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const marketData = [
    { crop: 'Wheat', price: 2150, change: 5.2, high: 2200, low: 2100, volume: '1.2K tons' },
    { crop: 'Rice', price: 3250, change: -2.1, high: 3300, low: 3200, volume: '800 tons' },
    { crop: 'Corn', price: 1850, change: 8.5, high: 1900, low: 1800, volume: '2.1K tons' },
    { crop: 'Cotton', price: 5500, change: 3.2, high: 5600, low: 5400, volume: '650 tons' },
    { crop: 'Soybean', price: 4200, change: -1.5, high: 4300, low: 4150, volume: '950 tons' }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100 hover:shadow-xl transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="bg-yellow-600 rounded-full p-2 mr-3">
            <DollarSign className="text-white" size={20} />
          </div>
          <h3 className="text-xl font-semibold text-green-800">
            {t.title}
          </h3>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-green-600">
            {t.lastUpdate}: 30 min ago
          </div>
          <div className="flex bg-green-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-green-600 text-white'
                  : 'text-green-700 hover:bg-green-200'
              }`}
            >
              {t.viewList}
            </button>
            <button
              onClick={() => setViewMode('chart')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                viewMode === 'chart'
                  ? 'bg-green-600 text-white'
                  : 'text-green-700 hover:bg-green-200'
              }`}
            >
              {t.viewChart}
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        /* List View */
        <div className="space-y-4">
          {marketData.map((item, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-700 font-semibold text-sm">
                      {item.crop.slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.crop}</h4>
                    <p className="text-sm text-gray-600">{t.volume}: {item.volume}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-xl font-bold text-gray-900">
                    ₹{item.price.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">{t.pricePerKg}</div>
                </div>
                
                <div className="text-right">
                  <div className={`flex items-center ${
                    item.change > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {item.change > 0 ? (
                      <TrendingUp size={16} className="mr-1" />
                    ) : (
                      <TrendingDown size={16} className="mr-1" />
                    )}
                    <span className="font-semibold">
                      {item.change > 0 ? '+' : ''}{item.change}%
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    H: ₹{item.high} L: ₹{item.low}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Chart View */
        <div className="bg-gray-50 rounded-lg p-6 h-64 flex items-center justify-center">
          <div className="text-center">
            <BarChart3 size={48} className="text-green-600 mx-auto mb-4" />
            <p className="text-gray-600 font-medium">Price Trend Chart</p>
            <p className="text-sm text-gray-500 mt-2">Interactive chart coming soon...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketPrices;