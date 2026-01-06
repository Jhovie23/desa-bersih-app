import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Home, Gift, User, Menu, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';

export const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Rewards', path: '/rewards' },
    { label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex justify-center">
      {/* Container Constraint for Mobile-First View, but styled as a website */}
      <div className="w-full max-w-md bg-white min-h-screen shadow-2xl relative flex flex-col">
        
        {/* Top Navigation Bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 sticky top-0 z-50 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
              G
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-none">GreenApps</h1>
              <span className="text-xs text-primary font-bold tracking-wider">TELKOM</span>
            </div>
          </div>
          
          <button onClick={() => navigate('/profile')} className="p-2 hover:bg-gray-100 rounded-full">
            <Menu size={28} className="text-gray-700" />
          </button>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto scroll-smooth">
          <Outlet />
        </main>

        {/* Desktop-like Footer for Mobile View */}
        <footer className="bg-gray-900 text-white py-8 px-6 text-center">
          <p className="text-sm opacity-60 mb-2">© 2025 GreenApps Telkom</p>
          <p className="text-xs opacity-40">Ubah Sampah Jadi Berkah</p>
        </footer>
      </div>
    </div>
  );
};
