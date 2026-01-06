import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, MapPin, Phone, Bell, Globe, Save } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const AccountSettings = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Pak Budi',
    phone: '+60 12-3456 7890',
    village: 'Kampung Baru',
    notifications: true,
    language: 'English'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/profile');
    }, 1500);
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex items-center gap-2 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Personal Info Section */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-gray-900 mb-2">Personal Information</h2>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full h-14 pl-12 pr-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none font-medium text-gray-900 transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="tel" 
                value={formData.phone}
                readOnly
                className="w-full h-14 pl-12 pr-4 rounded-xl border-2 border-gray-100 bg-gray-50 text-gray-500 font-medium outline-none cursor-not-allowed"
              />
            </div>
            <p className="text-xs text-gray-400 pl-1">Phone number cannot be changed.</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500 uppercase tracking-wide">Village</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                value={formData.village}
                onChange={(e) => setFormData({...formData, village: e.target.value})}
                className="w-full h-14 pl-12 pr-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none font-medium text-gray-900 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-gray-900 mb-2">Preferences</h2>
          
          <div className="flex items-center justify-between p-2">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                <Bell size={20} />
              </div>
              <span className="font-bold text-gray-700">Notifications</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={formData.notifications}
                onChange={(e) => setFormData({...formData, notifications: e.target.checked})}
                className="sr-only peer" 
              />
              <div className="w-14 h-8 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-2">
             <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-2 rounded-lg text-purple-600">
                <Globe size={20} />
              </div>
              <span className="font-bold text-gray-700">Language</span>
            </div>
            <select 
              value={formData.language}
              onChange={(e) => setFormData({...formData, language: e.target.value})}
              className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 font-bold outline-none"
            >
              <option>English</option>
              <option>Bahasa Melayu</option>
              <option>Bahasa Indo</option>
            </select>
          </div>
        </div>

        <div className="pt-4 pb-8">
          <Button 
            fullWidth 
            className="h-16 text-lg shadow-xl shadow-primary/20 flex items-center gap-2" 
            disabled={isLoading}
          >
            {isLoading ? 'Saving Changes...' : <><Save size={20} /> Save Changes</>}
          </Button>
        </div>
      </form>
    </div>
  );
};
