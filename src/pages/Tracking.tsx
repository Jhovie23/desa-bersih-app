import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Truck, MapPin, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export const Tracking = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  // Simulate truck movement
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 50); // Faster simulation for demo
    return () => clearInterval(interval);
  }, []);

  const isArrived = progress === 100;

  return (
    <div className="p-6 flex flex-col h-full bg-primary-50/50">
      {/* Success Header */}
      <div className="text-center py-8">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={48} className="text-primary" />
        </motion.div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Request Confirmed!</h1>
        <p className="text-gray-600 text-lg">Thank you for not burning your waste today.</p>
      </div>

      {/* Live Map Visualization */}
      <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100 mb-8 overflow-hidden relative">
        <div className="flex justify-between items-center mb-8 relative z-10">
          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Truck className="text-gray-600" />
            </div>
            <span className="text-sm font-bold text-gray-500">Depot</span>
          </div>
          <div className="text-center">
            <div className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 transition-colors duration-500",
              isArrived ? "bg-green-100 text-green-600" : "bg-primary/10 text-primary"
            )}>
              <Home className="currentColor" />
            </div>
            <span className={cn(
              "text-sm font-bold transition-colors",
              isArrived ? "text-green-600" : "text-primary"
            )}>Your Home</span>
          </div>
        </div>

        {/* Progress Bar / Road */}
        <div className="relative h-4 bg-gray-100 rounded-full mb-8">
          <motion.div 
            className="absolute left-0 top-0 bottom-0 bg-primary rounded-full"
            style={{ width: `${progress}%` }}
          />
          <motion.div 
            className="absolute top-1/2 -translate-y-1/2 -ml-6 bg-white p-2 rounded-full shadow-lg border border-primary z-20"
            style={{ left: `${progress}%` }}
          >
            <Truck size={24} className="text-primary" />
          </motion.div>
        </div>

        <div className="bg-primary/5 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm">Status</p>
            <motion.p 
              key={isArrived ? "arrived" : "coming"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "text-2xl font-bold",
                isArrived ? "text-green-600" : "text-primary"
              )}
            >
              {isArrived ? "Arrived!" : "15 Mins"}
            </motion.p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-sm">Truck Driver</p>
            <p className="font-bold text-gray-900">Pak Asep</p>
          </div>
        </div>
      </div>

      <div className="mt-auto space-y-4">
        <motion.div 
          animate={isArrived ? { scale: [1, 1.02, 1] } : {}}
          className={cn(
            "bg-white p-4 rounded-xl border shadow-sm flex gap-4 items-center transition-all duration-500",
            isArrived ? "bg-green-50 border-green-200" : "border-gray-200"
          )}
        >
          <div className={cn(
            "p-3 rounded-full transition-colors", 
            isArrived ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
          )}>
            <MapPin size={24} />
          </div>
          <div>
            <p className={cn(
              "font-bold text-lg transition-colors",
              isArrived ? "text-green-800" : "text-gray-900"
            )}>
              {isArrived ? "Driver has arrived!" : "Truck is nearby"}
            </p>
            <p className={cn(
              "text-base transition-colors",
              isArrived ? "text-green-600" : "text-gray-500"
            )}>
              {isArrived ? "Please meet Pak Asep outside." : "Prepare your waste bags."}
            </p>
          </div>
        </motion.div>

        <Button 
          variant="outline" 
          fullWidth 
          onClick={() => navigate('/')}
          className="h-16 text-lg"
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
};
