import React, { useState } from 'react';
import { Gift, ShoppingBag, Zap, Smartphone, ArrowLeft, CheckCircle, X, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface RewardItem {
  id: string;
  title: string;
  value: string;
  points: number;
  icon: any;
  color: string;
}

export const Rewards = () => {
  const navigate = useNavigate();
  const [claimedItem, setClaimedItem] = useState<RewardItem | null>(null);

  const rewards: RewardItem[] = [
    {
      id: '1',
      title: 'Mobile Reload',
      value: 'RM 30',
      points: 300,
      icon: Smartphone,
      color: 'bg-green-100 text-green-600'
    },
    {
      id: '2',
      title: "Touch 'n Go eWallet",
      value: 'RM 20',
      points: 200,
      icon: CreditCard,
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      id: '3',
      title: 'TNB Bill',
      value: 'RM 50',
      points: 500,
      icon: Zap,
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      id: '4',
      title: "Lotus's Voucher",
      value: 'RM 100',
      points: 1000,
      icon: ShoppingBag,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: '5',
      title: 'Mystery Box',
      value: 'Worth RM 500',
      points: 2000,
      icon: Gift,
      color: 'bg-purple-100 text-purple-600'
    },
  ];

  const handleClaim = (item: RewardItem) => {
    setClaimedItem(item);
  };

  return (
    <div className="p-6 relative min-h-screen bg-gray-50/50">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-gray-700" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Reward Catalog</h1>
      </div>

      {/* Points Card */}
      <div className="bg-gradient-to-br from-primary to-emerald-700 rounded-3xl p-6 text-white mb-8 shadow-xl shadow-primary/20 relative overflow-hidden">
        <div className="relative z-10">
          <p className="font-medium opacity-90 mb-1 text-sm tracking-wide uppercase">Available Balance</p>
          <h2 className="text-4xl font-extrabold tracking-tight">1,250 <span className="text-2xl font-bold opacity-80">Pts</span></h2>
          <div className="mt-4 inline-flex items-center bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
            <span className="text-sm font-medium">≈ RM 12.50 Value</span>
          </div>
        </div>
        <Gift className="absolute -right-6 -bottom-6 text-white opacity-10 rotate-12" size={140} />
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-2 gap-4 pb-8">
        {rewards.map((item) => (
          <div 
            key={item.id}
            className="bg-white border border-gray-100 rounded-[20px] p-5 flex flex-col justify-between shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-lg transition-all duration-300"
          >
            <div>
              {/* Icon Box */}
              <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-4`}>
                <item.icon size={26} strokeWidth={2.5} />
              </div>
              
              {/* Title & Badge */}
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                <h3 className="font-bold text-gray-900 text-[17px] leading-tight w-full tracking-tight">
                  {item.title}
                </h3>
                <span className="inline-flex items-center justify-center bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-md min-w-[60px]">
                  {item.value}
                </span>
              </div>
              
              {/* Points Text - Changed from Red to Primary Green */}
              <p className="text-primary font-bold text-sm mt-1 mb-4">
                {item.points} Pts
              </p>
            </div>

            {/* Claim Button */}
            <Button 
              variant="outline" 
              className="w-full h-11 text-base font-bold border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary hover:bg-primary-50 rounded-xl transition-all active:scale-[0.98]"
              onClick={() => handleClaim(item)}
            >
              Claim
            </Button>
          </div>
        ))}
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {claimedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
              onClick={() => setClaimedItem(null)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[32px] p-8 w-full max-w-sm relative z-10 text-center shadow-2xl"
            >
              <button 
                onClick={() => setClaimedItem(null)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"
              >
                <X size={24} />
              </button>

              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-primary" strokeWidth={2.5} />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-2 tracking-tight">Claim Successful!</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                You've successfully redeemed<br/>
                <strong className="text-gray-900">{claimedItem.title}</strong>
              </p>

              <div className="bg-gray-50 rounded-2xl p-5 mb-8 border border-gray-100 dashed-border">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Voucher Code</p>
                <p className="text-2xl font-mono font-bold text-primary tracking-widest select-all">
                  MY-{Math.random().toString(36).substring(2, 7).toUpperCase()}
                </p>
              </div>

              <Button fullWidth onClick={() => setClaimedItem(null)} className="h-14 text-lg rounded-xl">
                Done
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
