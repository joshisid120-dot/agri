import React from 'react';
import Header from './Header';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  language: string;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, language, onLogout }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50">
      <Header user={user} language={language} onLogout={onLogout} />
      <main className="min-h-[calc(100vh-180px)]">
        {children}
      </main>
      <footer className="bg-gradient-to-br from-emerald-700 to-green-800 text-white">
        <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-3">
              <div className="bg-white/20 rounded-xl p-2 mr-2"></div>
              <span className="text-xl font-bold text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>AgriSight</span>
            </div>
            <p className="text-white/80">Smarter farming with AI insights.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Product</h4>
            <ul className="space-y-2 text-white/80">
              <li>Crop Health</li>
              <li>Market</li>
              <li>AI Recommendations</li>
              <li>Reports</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Company</h4>
            <ul className="space-y-2 text-white/80">
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Resources</h4>
            <ul className="space-y-2 text-white/80">
              <li>Help Center</li>
              <li>Docs</li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-white/80">
          © {new Date().getFullYear()} AgriSight. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;