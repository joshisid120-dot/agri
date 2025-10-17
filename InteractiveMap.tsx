import React, { useState } from 'react';
import { Map, MapPin, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

interface InteractiveMapProps {
  language: string;
  onFieldSelect: (field: any) => void;
  selectedField: any;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ language, onFieldSelect, selectedField }) => {
  const translations = {
    en: {
      title: 'Field Map',
      fieldHealth: 'Field Health',
      soilMoisture: 'Soil Moisture',
      lastIrrigation: 'Last Irrigation',
      predictedYield: 'Predicted Yield',
      pestAlerts: 'Pest Alerts',
      healthy: 'Healthy',
      caution: 'Needs Attention',
      alert: 'Critical',
      none: 'None',
      low: 'Low Risk',
      high: 'High Risk'
    },
    hi: {
      title: 'फील्ड मैप',
      fieldHealth: 'फील्ड स्वास्थ्य',
      soilMoisture: 'मिट्टी की नमी',
      lastIrrigation: 'अंतिम सिंचाई',
      predictedYield: 'अनुमानित उत्पादन',
      pestAlerts: 'कीट अलर्ट',
      healthy: 'स्वस्थ',
      caution: 'ध्यान चाहिए',
      alert: 'गंभीर',
      none: 'कोई नहीं',
      low: 'कम जोखिम',
      high: 'उच्च जोखिम'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const fields = [
    { 
      id: 1, 
      name: 'Field A', 
      crop: 'Wheat', 
      health: 'healthy', 
      moisture: 78, 
      yield: '2.8 tons/ha',
      lastIrrigation: '3 days ago',
      pestRisk: 'low',
      x: 25, 
      y: 30 
    },
    { 
      id: 2, 
      name: 'Field B', 
      crop: 'Rice', 
      health: 'caution', 
      moisture: 65, 
      yield: '3.2 tons/ha',
      lastIrrigation: '5 days ago',
      pestRisk: 'none',
      x: 55, 
      y: 20 
    },
    { 
      id: 3, 
      name: 'Field C', 
      crop: 'Corn', 
      health: 'alert', 
      moisture: 45, 
      yield: '4.1 tons/ha',
      lastIrrigation: '8 days ago',
      pestRisk: 'high',
      x: 70, 
      y: 60 
    },
    { 
      id: 4, 
      name: 'Field D', 
      crop: 'Cotton', 
      health: 'healthy', 
      moisture: 72, 
      yield: '1.5 tons/ha',
      lastIrrigation: '2 days ago',
      pestRisk: 'low',
      x: 35, 
      y: 70 
    }
  ];

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'healthy': return 'bg-green-500 border-green-600';
      case 'caution': return 'bg-yellow-500 border-yellow-600';
      case 'alert': return 'bg-red-500 border-red-600';
      default: return 'bg-gray-500 border-gray-600';
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'healthy': return <CheckCircle size={16} />;
      case 'caution': return <Zap size={16} />;
      case 'alert': return <AlertTriangle size={16} />;
      default: return <MapPin size={16} />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100 hover:shadow-xl transition-shadow duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-2">
          <div className="flex items-center mb-4">
            <div className="bg-blue-600 rounded-full p-2 mr-3">
              <Map className="text-white" size={20} />
            </div>
            <h3 className="text-xl font-semibold text-green-800">
              {t.title}
            </h3>
          </div>

          {/* Interactive Map */}
          <div 
            className="relative bg-gradient-to-br from-green-100 to-green-200 rounded-lg h-80 overflow-hidden"
            style={{
              backgroundImage: 'url("https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=800")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-green-900/30"></div>
            
            {/* Field Markers */}
            {fields.map((field) => (
              <button
                key={field.id}
                onClick={() => onFieldSelect(field)}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 ${getHealthColor(field.health)} text-white hover:scale-110 transition-all duration-200 shadow-lg flex items-center justify-center`}
                style={{ left: `${field.x}%`, top: `${field.y}%` }}
              >
                {getHealthIcon(field.health)}
              </button>
            ))}

            {/* Weather Overlay */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 text-sm">
              <div className="text-green-800 font-medium">28°C</div>
              <div className="text-green-600">Sunny</div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-4 mt-4">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-green-700">{t.healthy}</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-yellow-500 rounded-full mr-2"></div>
              <span className="text-sm text-green-700">{t.caution}</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
              <span className="text-sm text-green-700">{t.alert}</span>
            </div>
          </div>
        </div>

        {/* Field Details Panel */}
        <div>
          {selectedField ? (
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-lg font-semibold text-green-800 mb-4">
                {selectedField.name} - {selectedField.crop}
              </h4>
              
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    {t.fieldHealth}
                  </div>
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    selectedField.health === 'healthy' ? 'bg-green-100 text-green-800' :
                    selectedField.health === 'caution' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {getHealthIcon(selectedField.health)}
                    <span className="ml-2">
                      {selectedField.health === 'healthy' && t.healthy}
                      {selectedField.health === 'caution' && t.caution}
                      {selectedField.health === 'alert' && t.alert}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    {t.soilMoisture}
                  </div>
                  <div className="text-xl font-bold text-blue-900 mb-1">
                    {selectedField.moisture}%
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${selectedField.moisture}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    {t.lastIrrigation}
                  </div>
                  <div className="text-lg font-semibold text-gray-800">
                    {selectedField.lastIrrigation}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    {t.predictedYield}
                  </div>
                  <div className="text-lg font-semibold text-gray-800">
                    {selectedField.yield}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">
                    {t.pestAlerts}
                  </div>
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    selectedField.pestRisk === 'none' ? 'bg-green-100 text-green-800' :
                    selectedField.pestRisk === 'low' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedField.pestRisk === 'none' && t.none}
                    {selectedField.pestRisk === 'low' && t.low}
                    {selectedField.pestRisk === 'high' && t.high}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-6 text-center text-gray-500">
              <MapPin size={48} className="mx-auto mb-4 text-gray-400" />
              <p>Click on a field marker to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;