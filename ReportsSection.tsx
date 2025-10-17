import React from 'react';
import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';

interface ReportsSectionProps {
  language: string;
}

const ReportsSection: React.FC<ReportsSectionProps> = ({ language }) => {
  const translations = {
    en: {
      title: 'Generated Reports',
      cropHealth: 'Crop Health Analysis',
      yieldPrediction: 'Yield Prediction Report',
      soilAnalysis: 'Soil Analysis Report',
      marketTrends: 'Market Trends Report',
      generated: 'Generated',
      download: 'Download',
      viewReport: 'View Report',
      generateNew: 'Generate New Report'
    },
    hi: {
      title: 'तैयार रिपोर्ट्स',
      cropHealth: 'फसल स्वास्थ्य विश्लेषण',
      yieldPrediction: 'उत्पादन पूर्वानुमान रिपोर्ट',
      soilAnalysis: 'मिट्टी विश्लेषण रिपोर्ट',
      marketTrends: 'बाजार ट्रेंड रिपोर्ट',
      generated: 'तैयार',
      download: 'डाउनलोड',
      viewReport: 'रिपोर्ट देखें',
      generateNew: 'नई रिपोर्ट तैयार करें'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const reports = [
    {
      title: t.cropHealth,
      date: '2024-01-15',
      type: 'PDF',
      size: '2.4 MB',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: t.yieldPrediction,
      date: '2024-01-12',
      type: 'Excel',
      size: '1.8 MB',
      icon: Calendar,
      color: 'blue'
    },
    {
      title: t.soilAnalysis,
      date: '2024-01-10',
      type: 'PDF',
      size: '3.1 MB',
      icon: FileText,
      color: 'yellow'
    },
    {
      title: t.marketTrends,
      date: '2024-01-08',
      type: 'PDF',
      size: '1.5 MB',
      icon: TrendingUp,
      color: 'purple'
    }
  ];

  const getIconColor = (color: string) => {
    const colors = {
      green: 'text-green-600 bg-green-100',
      blue: 'text-blue-600 bg-blue-100',
      yellow: 'text-yellow-600 bg-yellow-100',
      purple: 'text-purple-600 bg-purple-100'
    };
    return colors[color as keyof typeof colors] || 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100 hover:shadow-xl transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="bg-indigo-600 rounded-full p-2 mr-3">
            <FileText className="text-white" size={20} />
          </div>
          <h3 className="text-xl font-semibold text-green-800">
            {t.title}
          </h3>
        </div>
        
        <button className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-indigo-800 transform transition-all duration-200 hover:scale-105 text-sm">
          {t.generateNew}
        </button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report, index) => {
          const Icon = report.icon;
          return (
            <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-200 border border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  <div className={`p-2 rounded-full mr-3 ${getIconColor(report.color)}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">
                      {report.title}
                    </h4>
                    <div className="text-xs text-gray-500">
                      {t.generated}: {new Date(report.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-700">
                    {report.type}
                  </div>
                  <div className="text-xs text-gray-500">
                    {report.size}
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors duration-200">
                  {t.viewReport}
                </button>
                <button className="bg-gray-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors duration-200">
                  <Download size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ReportsSection;