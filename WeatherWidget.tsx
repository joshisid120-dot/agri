import React, { useState } from 'react';
import { Sun, Cloud, CloudRain, Wind, Thermometer, Droplets, Eye } from 'lucide-react';

interface WeatherWidgetProps {
  language: string;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ language }) => {
  const [selectedDay, setSelectedDay] = useState(0);

  const translations = {
    en: {
      title: 'Weather Forecast',
      temperature: 'Temperature',
      humidity: 'Humidity',
      windSpeed: 'Wind Speed',
      rainfall: 'Rainfall',
      visibility: 'Visibility',
      today: 'Today',
      tomorrow: 'Tomorrow',
      days: ['Today', 'Tomorrow', 'Day 3', 'Day 4', 'Day 5']
    },
    hi: {
      title: 'मौसम पूर्वानुमान',
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      windSpeed: 'हवा की गति',
      rainfall: 'वर्षा',
      visibility: 'दृश्यता',
      today: 'आज',
      tomorrow: 'कल',
      days: ['आज', 'कल', 'दिन 3', 'दिन 4', 'दिन 5']
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const weatherData = [
    { temp: 28, humidity: 65, wind: 12, rain: 20, condition: 'sunny', icon: Sun },
    { temp: 26, humidity: 78, wind: 15, rain: 60, condition: 'cloudy', icon: Cloud },
    { temp: 22, humidity: 85, wind: 18, rain: 90, condition: 'rainy', icon: CloudRain },
    { temp: 25, humidity: 70, wind: 10, rain: 30, condition: 'cloudy', icon: Cloud },
    { temp: 30, humidity: 60, wind: 8, rain: 10, condition: 'sunny', icon: Sun }
  ];

  const selectedWeather = weatherData[selectedDay];
  const WeatherIcon = selectedWeather.icon;

  const getWeatherBg = (condition: string) => {
    switch (condition) {
      case 'sunny': return 'from-yellow-400 to-orange-500';
      case 'cloudy': return 'from-gray-400 to-gray-600';
      case 'rainy': return 'from-blue-400 to-blue-600';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100 hover:shadow-xl transition-shadow duration-300">
      {/* Header */}
      <div className="flex items-center mb-6">
        <div className="bg-blue-600 rounded-full p-2 mr-3">
          <WeatherIcon className="text-white" size={20} />
        </div>
        <h3 className="text-xl font-semibold text-green-800">
          {t.title}
        </h3>
      </div>

      {/* Main Weather Display */}
      <div className={`bg-gradient-to-br ${getWeatherBg(selectedWeather.condition)} rounded-lg p-6 mb-6 text-white relative overflow-hidden`}>
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-4xl font-bold mb-2">
                {selectedWeather.temp}°C
              </div>
              <div className="text-xl opacity-90 capitalize">
                {selectedWeather.condition}
              </div>
            </div>
            <div className="text-right">
              <WeatherIcon size={64} className="opacity-80 animate-pulse" />
            </div>
          </div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-4 right-16 opacity-20">
          <Sun size={40} className="animate-spin" style={{ animationDuration: '20s' }} />
        </div>
        <div className="absolute bottom-4 left-16 opacity-20">
          <Cloud size={32} className="animate-bounce" style={{ animationDuration: '3s' }} />
        </div>
      </div>

      {/* Weather Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex items-center mb-1">
            <Droplets className="text-blue-600" size={16} />
            <span className="ml-2 text-sm font-medium text-blue-800">
              {t.humidity}
            </span>
          </div>
          <div className="text-xl font-bold text-blue-900">
            {selectedWeather.humidity}%
          </div>
        </div>

        <div className="bg-green-50 p-3 rounded-lg">
          <div className="flex items-center mb-1">
            <Wind className="text-green-600" size={16} />
            <span className="ml-2 text-sm font-medium text-green-800">
              {t.windSpeed}
            </span>
          </div>
          <div className="text-xl font-bold text-green-900">
            {selectedWeather.wind} km/h
          </div>
        </div>

        <div className="bg-purple-50 p-3 rounded-lg">
          <div className="flex items-center mb-1">
            <CloudRain className="text-purple-600" size={16} />
            <span className="ml-2 text-sm font-medium text-purple-800">
              {t.rainfall}
            </span>
          </div>
          <div className="text-xl font-bold text-purple-900">
            {selectedWeather.rain}%
          </div>
        </div>

        <div className="bg-orange-50 p-3 rounded-lg">
          <div className="flex items-center mb-1">
            <Eye className="text-orange-600" size={16} />
            <span className="ml-2 text-sm font-medium text-orange-800">
              {t.visibility}
            </span>
          </div>
          <div className="text-xl font-bold text-orange-900">
            12 km
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div>
        <h4 className="text-sm font-semibold text-green-800 mb-3">5-Day Forecast</h4>
        <div className="flex space-x-2">
          {weatherData.map((weather, index) => {
            const Icon = weather.icon;
            return (
              <button
                key={index}
                onClick={() => setSelectedDay(index)}
                className={`flex-1 p-3 rounded-lg transition-all duration-200 ${
                  selectedDay === index
                    ? 'bg-green-600 text-white'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                <div className="text-xs mb-1">
                  {t.days[index]}
                </div>
                <Icon size={16} className="mx-auto mb-1" />
                <div className="text-sm font-semibold">
                  {weather.temp}°
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;