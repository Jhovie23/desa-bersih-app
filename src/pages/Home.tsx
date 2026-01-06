import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Truck, 
  Gift, 
  Zap, 
  ShoppingBag, 
  ArrowRight,
  Leaf,
  Recycle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-8">
      {/* Hero Section */}
      <div className="bg-primary px-6 pt-8 pb-16 rounded-b-[40px] relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-10">
          <Recycle size={200} />
        </div>
        
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2 leading-tight tracking-tight">
            GreenApps Telkom
          </h1>
          <p className="text-white/90 text-xl font-medium mb-6">
            "Ubah Sampah Jadi Berkah"
          </p>
          
          {/* Points Card */}
          <div className="bg-white rounded-2xl p-6 shadow-xl flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-bold uppercase tracking-wide">My Green Points</p>
              <p className="text-4xl font-bold text-primary tracking-tight">1,250</p>
            </div>
            <Button 
              onClick={() => navigate('/rewards')}
              variant="outline" 
              className="h-12 px-4 text-sm border-primary text-primary hover:bg-primary/5 font-bold"
            >
              Tukar Poin
            </Button>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-8 relative z-20 space-y-8">
        
        {/* Main Action - Waste Pickup */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-2xl p-6 shadow-card border-l-8 border-primary"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-primary/10 p-3 rounded-xl text-primary">
              <Truck size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">Jemput Sampah Gratis</h2>
              <p className="text-gray-500 text-base leading-snug">
                We pick up your waste for free. Keep the village clean!
              </p>
            </div>
          </div>
          <Button 
            variant="primary" 
            fullWidth 
            onClick={() => navigate('/request')}
            className="flex items-center gap-2"
          >
            Request Pickup <ArrowRight size={20} />
          </Button>
        </motion.div>

        {/* Quick Rewards Categories */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900 tracking-tight">Popular Rewards</h3>
            <span className="text-primary font-bold text-sm cursor-pointer hover:text-primary-hover" onClick={() => navigate('/rewards')}>View All</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div 
              onClick={() => navigate('/rewards')}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-3 text-center cursor-pointer hover:border-primary/30 transition-colors"
            >
              <div className="bg-yellow-100 p-3 rounded-full text-yellow-600">
                <Zap size={28} />
              </div>
              <span className="font-bold text-gray-800 text-base tracking-tight">TNB Token <br/><span className="text-xs text-gray-500">RM 50</span></span>
            </div>

            <div 
              onClick={() => navigate('/rewards')}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-3 text-center cursor-pointer hover:border-primary/30 transition-colors"
            >
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <ShoppingBag size={28} />
              </div>
              <span className="font-bold text-gray-800 text-base tracking-tight">Tesco Voucher <br/><span className="text-xs text-gray-500">RM 100</span></span>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-gray-100 rounded-2xl p-6 flex items-center gap-4">
          <Leaf className="text-primary shrink-0" size={32} />
          <div>
            <h4 className="font-bold text-gray-900 tracking-tight">Did you know?</h4>
            <p className="text-gray-600 text-base">Burning 1kg of plastic releases toxic chemicals into our air.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
