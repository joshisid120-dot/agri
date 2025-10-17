import React, { useState } from 'react';
import { Leaf, Sun, Droplets, MapPin, Eye, EyeOff, User, Mail, Lock } from 'lucide-react';

interface LoginPageProps {
  onLogin: (userData: any) => void;
  language: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, language }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const translations = {
    en: {
      welcome: 'Welcome to AgriSight',
      subtitle: 'AI-Powered Agricultural Intelligence',
      username: 'Username',
      password: 'Password',
      email: 'Email',
      fullName: 'Full Name',
      login: 'Sign In',
      signup: 'Create Account',
      forgotPassword: 'Forgot Password?',
      toggleLogin: "Don't have an account? Sign up",
      toggleSignup: 'Already have an account? Sign in',
      farmSize: 'Farm Size (acres)',
      location: 'Location'
    },
    hi: {
      welcome: 'AgriSight में आपका स्वागत है',
      subtitle: 'AI-संचालित कृषि बुद्धिमत्ता',
      username: 'उपयोगकर्ता नाम',
      password: 'पासवर्ड',
      email: 'ईमेल',
      fullName: 'पूरा नाम',
      login: 'साइन इन करें',
      signup: 'खाता बनाएं',
      forgotPassword: 'पासवर्ड भूल गए?',
      toggleLogin: 'खाता नहीं है? साइन अप करें',
      toggleSignup: 'पहले से खाता है? साइन इन करें',
      farmSize: 'फार्म का आकार (एकड़)',
      location: 'स्थान'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ username: formData.username, name: formData.username });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left: Form Section */}
      <div className="relative flex items-center justify-center p-6 md:p-12 bg-white">

        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="mb-10">
            <div className="flex flex-col items-center mb-6">
              <img src="/Logo.jpg" alt="Logo" className="w-16 h-16 rounded-2xl mb-2 object-cover border border-green-200 bg-white shadow-lg" />
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-green-900 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>AgriSight</h1>
              <p className="text-green-600 text-sm md:text-base text-center">{t.subtitle}</p>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-green-800 text-center">{t.welcome}</h2>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-green-700 font-medium mb-2">{t.fullName}</label>
                  <input
                    type="text"
                    name="fullName"
                    className="w-full px-4 py-3 rounded-xl border border-green-200 bg-green-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                    placeholder={t.fullName}
                  />
                </div>
                <div>
                  <label className="block text-green-700 font-medium mb-2">{t.email}</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" size={20} />
                    <input
                      type="email"
                      name="email"
                      className="w-full pl-12 pr-4 py-3 rounded-xl border border-green-200 bg-green-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                      placeholder={t.email}
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-green-700 font-medium mb-2">{t.username}</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" size={20} />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-green-200 bg-green-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                  placeholder={t.username}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-green-700 font-medium mb-2">{t.password}</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-12 pr-12 py-3 rounded-xl border border-green-200 bg-green-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                  placeholder={t.password}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 hover:text-green-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <>
                <div>
                  <label className="block text-green-700 font-medium mb-2">{t.farmSize}</label>
                  <input
                    type="number"
                    name="farmSize"
                    className="w-full px-4 py-3 rounded-xl border border-green-200 bg-green-50/30 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                    placeholder="25"
                  />
                </div>
                <div>
                  <label className="block text-green-700 font-medium mb-2">{t.location}</label>
                  <div className="relative">
                    <input
                      type="text"
                      name="location"
                      className="w-full px-4 py-3 pl-12 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                      placeholder="Punjab, India"
                    />
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-500" size={20} />
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full md:w-auto md:min-w-[200px] bg-gradient-to-r from-emerald-500 via-green-600 to-green-700 text-white font-semibold py-3 px-8 rounded-full shadow-xl shadow-green-600/30 hover:from-emerald-600 hover:via-green-700 hover:to-green-800 focus:outline-none focus:ring-4 focus:ring-green-300 transform transition-all duration-200 hover:scale-[1.03]"
            >
              {isLogin ? t.login : t.signup}
            </button>

            {isLogin && (
              <div className="text-center">
                <button type="button" className="text-green-600 hover:text-green-800 text-sm font-medium transition-colors duration-200">
                  {t.forgotPassword}
                </button>
              </div>
            )}

            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-green-700 hover:text-green-900 text-sm font-semibold underline underline-offset-4 decoration-green-300 hover:decoration-green-500 transition-colors duration-200"
              >
                {isLogin ? t.toggleLogin : t.toggleSignup}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Right: Image Section */}
      <div
        className="hidden md:block relative"
        style={{
          backgroundImage: 'url("/Hero4.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent" />
        <div className="absolute top-10 left-10 text-green-200/70">
          <Leaf size={48} />
        </div>
        <div className="absolute bottom-10 right-10 text-yellow-200/60">
          <Sun size={64} className="animate-pulse" />
        </div>
        <div className="absolute bottom-16 left-16 text-blue-200/60">
          <Droplets size={40} />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;