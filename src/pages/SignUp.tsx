import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const SignUp = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-md p-8 flex flex-col h-screen overflow-y-auto">
        
        <div className="pt-4 mb-8">
          <Link to="/login" className="text-gray-500 font-bold mb-6 inline-block text-lg">
            ← Back
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p className="text-xl text-primary font-medium">Join the Green Movement</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6 flex-1">
          <div className="space-y-2">
            <label className="text-gray-700 font-bold ml-1">Phone Number</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-gray-200 pr-3">
                <img 
                  src="https://flagcdn.com/w20/my.png" 
                  srcSet="https://flagcdn.com/w40/my.png 2x" 
                  width="24" 
                  alt="Malaysia" 
                  className="rounded-sm"
                />
                <span className="font-bold text-gray-700">+60</span>
              </div>
              <input 
                type="tel" 
                placeholder="12 3456 7890" 
                className="w-full h-16 pl-[110px] pr-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none text-xl font-medium"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-gray-700 font-bold ml-1">Village Name</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
              <input 
                type="text" 
                placeholder="e.g. Kampung Baru" 
                className="w-full h-16 pl-14 pr-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none text-xl font-medium"
                required
              />
            </div>
          </div>

          <div className="pt-8">
            <Button 
              fullWidth 
              className="h-16 text-xl shadow-xl shadow-primary/20" 
              disabled={isLoading}
            >
              {isLoading ? 'Creating...' : 'Sign Up Free'}
            </Button>
            <p className="text-center text-gray-400 text-base mt-6">
              By signing up, you agree to our Terms & Conditions.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
