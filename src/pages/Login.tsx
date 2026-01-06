import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Login = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-md p-8 flex flex-col justify-center h-screen">
        
        <div className="mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-3xl mb-6 shadow-lg shadow-primary/30">
            G
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-500 text-xl">Sign in to GreenApps Telkom</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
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
                className="w-full h-16 pl-[110px] pr-4 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none text-xl font-medium transition-all"
                required
              />
            </div>
          </div>

          <Button 
            fullWidth 
            className="h-16 text-xl mt-4" 
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Sign In'}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-500 mb-4 text-lg">New to GreenApps?</p>
          <Link to="/signup">
            <Button variant="outline" fullWidth className="h-14 text-lg border-2">
              Create Free Account
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
