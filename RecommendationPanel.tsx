import React from 'react';
import { Lightbulb, Droplets, Zap, RotateCcw, AlertTriangle } from 'lucide-react';

interface RecommendationPanelProps {
  language: string;
}

const RecommendationPanel: React.FC<RecommendationPanelProps> = ({ language }) => {
  const translations = {
    en: {
      title: 'AI Recommendations',
      irrigation: 'Irrigation',
      fertilizer: 'Fertilizer',
      rotation: 'Crop Rotation',
      pest: 'Pest Control',
      high: 'High Priority',
      medium: 'Medium Priority',
      low: 'Low Priority',
      viewAll: 'View All'
    },
    hi: {
      title: 'AI सुझाव',
      irrigation: 'सिंचाई',
      fertilizer: 'उर्वरक',
      rotation: 'फसल चक्रण',
      pest: 'कीट नियंत्रण',
      high: 'उच्च प्राथमिकता',
      medium: 'मध्यम प्राथमिकता',
      low: 'निम्न प्राथमिकता',
      viewAll: 'सभी देखें'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const recommendations = [
    {
      type: 'irrigation',
      priority: 'high',
      title: 'Irrigation Schedule',
      description: 'Water corn field tomorrow morning. Soil moisture at 45%.',
      icon: Droplets,
      color: 'blue'
    },
    {
      type: 'fertilizer',
      priority: 'medium',
      title: 'Nitrogen Application',
      description: 'Apply nitrogen fertilizer to wheat field next week.',
      icon: Zap,
      color: 'yellow'
    },
    {
      type: 'pest',
      priority: 'high',
      title: 'Pest Alert',
      description: 'Aphid risk detected in rice field. Consider treatment.',
      icon: AlertTriangle,
      color: 'red'
    },
    {
      type: 'rotation',
      priority: 'low',
      title: 'Crop Rotation',
      description: 'Plan legume crop for Field A next season.',
      icon: RotateCcw,
      color: 'green'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getIconColor = (color: string) => {
    const colors = {
      blue: 'text-blue-600 bg-blue-100',
      yellow: 'text-yellow-600 bg-yellow-100',
      red: 'text-red-600 bg-red-100',
      green: 'text-green-600 bg-green-100'
    };
    return colors[color as keyof typeof colors] || 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="bg-purple-600 rounded-full p-2 mr-3">
            <Lightbulb className="text-white" size={20} />
          </div>
          <h3 className="text-xl font-semibold text-green-800">
            {t.title}
          </h3>
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        {recommendations.map((rec, index) => {
          const Icon = rec.icon;
          return (
            <div 
              key={index}
              className={`p-4 rounded-lg border-l-4 hover:shadow-md transition-all duration-200 cursor-pointer ${getPriorityColor(rec.priority)}`}
            >
              <div className="flex items-start">
                <div className={`p-2 rounded-full mr-3 ${getIconColor(rec.color)}`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-gray-800 text-sm">
                      {rec.title}
                    </h4>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                      rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {rec.priority === 'high' && t.high}
                      {rec.priority === 'medium' && t.medium}
                      {rec.priority === 'low' && t.low}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {rec.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* View All Button */}
      <button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transform transition-all duration-200 hover:scale-[1.02]">
        {t.viewAll}
      </button>
    </div>
  );
};

export default RecommendationPanel;