import React, { useState } from 'react';
import { Leaf, AlertTriangle, CheckCircle, AlertCircle, TrendingUp, Droplets } from 'lucide-react';

interface CropHealthCardProps {
  language: string;
}

const CropHealthCard: React.FC<CropHealthCardProps> = ({ language }) => {
  const [selectedCrop, setSelectedCrop] = useState('wheat');

  const translations = {
    en: {
      title: 'Crop Health Overview',
      healthy: 'Healthy',
      caution: 'Needs Attention',
      alert: 'Critical',
      lastUpdate: 'Last updated',
      soilMoisture: 'Soil Moisture',
      ndviScore: 'NDVI Score',
      pestRisk: 'Pest Risk',
      intervention: 'Last Intervention',
      viewDetails: 'View Details'
    },
    hi: {
      title: 'फसल स्वास्थ्य अवलोकन',
      healthy: 'स्वस्थ',
      caution: 'ध्यान चाहिए',
      alert: 'गंभीर',
      lastUpdate: 'अंतिम अपडेट',
      soilMoisture: 'मिट्टी की नमी',
      ndviScore: 'NDVI स्कोर',
      pestRisk: 'कीट जोखिम',
      intervention: 'अंतिम हस्तक्षेप',
      viewDetails: 'विवरण देखें'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const crops = [
    { id: 'wheat', name: 'Wheat', health: 'healthy', moisture: 78, ndvi: 0.85, pest: 'low' },
    { id: 'rice', name: 'Rice', health: 'caution', moisture: 65, ndvi: 0.72, pest: 'medium' },
    { id: 'corn', name: 'Corn', health: 'alert', moisture: 45, ndvi: 0.58, pest: 'high' }
  ];

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'healthy': return 'text-green-600 bg-green-100';
      case 'caution': return 'text-yellow-600 bg-yellow-100';
      case 'alert': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'healthy': return <CheckCircle size={20} />;
      case 'caution': return <AlertTriangle size={20} />;
      case 'alert': return <AlertCircle size={20} />;
      default: return <Leaf size={20} />;
    }
  };

  const selectedCropData = crops.find(crop => crop.id === selectedCrop);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100 hover:shadow-xl transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="bg-green-600 rounded-full p-2 mr-3">
            <Leaf className="text-white" size={20} />
          </div>
          <h3 className="text-xl font-semibold text-green-800">
            {t.title}
          </h3>
        </div>
        <div className="text-sm text-green-600">
          {t.lastUpdate}: 2 hours ago
        </div>
      </div>

      {/* Crop Selector */}
      <div className="flex space-x-2 mb-6">
        {crops.map((crop) => (
          <button
            key={crop.id}
            onClick={() => setSelectedCrop(crop.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              selectedCrop === crop.id
                ? 'bg-green-600 text-white'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {crop.name}
          </button>
        ))}
      </div>

      {/* Health Status */}
      <div className={`flex items-center justify-between p-4 rounded-lg mb-6 ${getHealthColor(selectedCropData?.health || '')}`}>
        <div className="flex items-center">
          {getHealthIcon(selectedCropData?.health || '')}
          <span className="ml-2 font-semibold">
            {selectedCropData?.health === 'healthy' && t.healthy}
            {selectedCropData?.health === 'caution' && t.caution}
            {selectedCropData?.health === 'alert' && t.alert}
          </span>
        </div>
        <TrendingUp size={20} />
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <Droplets className="text-blue-600" size={16} />
            <span className="ml-2 text-sm font-medium text-blue-800">
              {t.soilMoisture}
            </span>
          </div>
          <div className="text-2xl font-bold text-blue-900">
            {selectedCropData?.moisture}%
          </div>
          <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${selectedCropData?.moisture}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center mb-2">
            <Leaf className="text-green-600" size={16} />
            <span className="ml-2 text-sm font-medium text-green-800">
              {t.ndviScore}
            </span>
          </div>
          <div className="text-2xl font-bold text-green-900">
            {selectedCropData?.ndvi}
          </div>
          <div className="text-sm text-green-600 mt-1">
            Vegetation Index
          </div>
        </div>
      </div>

      {/* Action Button */}
      <button className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transform transition-all duration-200 hover:scale-[1.02]">
        {t.viewDetails}
      </button>
    </div>
  );
};

export default CropHealthCard;