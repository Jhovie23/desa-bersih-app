import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, LogOut, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">My Profile</h1>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center border-4 border-white shadow-md">
          <User size={40} className="text-gray-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Pak Budi</h2>
          <p className="text-gray-500">Kampung Baru</p>
        </div>
      </div>

      <div className="space-y-2 mb-8">
        <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-4">
          <Phone className="text-gray-400" />
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase">Phone Number</p>
            <p className="text-lg font-medium text-gray-900">+60 12-3456 7890</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 flex items-center gap-4">
          <MapPin className="text-gray-400" />
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase">Village</p>
            <p className="text-lg font-medium text-gray-900">Kampung Baru, KL</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <Button 
          variant="outline" 
          fullWidth 
          className="justify-start gap-3 h-14"
          onClick={() => navigate('/settings')}
        >
          <Settings size={20} /> Account Settings
        </Button>
        <Button 
          variant="primary" 
          fullWidth 
          onClick={handleLogout}
          className="justify-start gap-3 h-14 bg-red-600 hover:bg-red-700 text-white"
        >
          <LogOut size={20} /> Keluar (Sign Out)
        </Button>
      </div>
    </div>
  );
};
