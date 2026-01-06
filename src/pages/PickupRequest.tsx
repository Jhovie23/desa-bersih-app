import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Leaf, Trash2, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export const PickupRequest = () => {
  const navigate = useNavigate();
  const [wasteType, setWasteType] = useState<'organic' | 'inorganic' | null>(null);

  const handleRequest = () => {
    navigate('/tracking');
  };

  return (
    <div className="p-6 min-h-full flex flex-col">
      <div className="mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 font-bold mb-4"
        >
          <ArrowLeft size={24} /> Back
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Jemput Sampah</h1>
        <p className="text-gray-500 text-lg">Select waste type for free pickup.</p>
      </div>

      <div className="grid gap-6 flex-1">
        <button
          onClick={() => setWasteType('organic')}
          className={cn(
            "rounded-2xl border-2 p-6 flex items-center gap-6 transition-all text-left relative overflow-hidden",
            wasteType === 'organic' 
              ? "border-eco bg-eco/5 shadow-lg ring-2 ring-eco ring-offset-2" 
              : "border-gray-200 bg-white hover:border-eco/50"
          )}
        >
          <div className={cn(
            "p-4 rounded-full shrink-0",
            wasteType === 'organic' ? "bg-eco text-white" : "bg-gray-100 text-gray-500"
          )}>
            <Leaf size={40} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Sampah Daun</h3>
            <p className="text-gray-500 text-base">Dry leaves, garden waste</p>
          </div>
          {wasteType === 'organic' && (
            <div className="absolute top-4 right-4 text-eco">
              <CheckCircle size={24} fill="currentColor" className="text-white" />
            </div>
          )}
        </button>

        <button
          onClick={() => setWasteType('inorganic')}
          className={cn(
            "rounded-2xl border-2 p-6 flex items-center gap-6 transition-all text-left relative overflow-hidden",
            wasteType === 'inorganic' 
              ? "border-primary bg-primary/5 shadow-lg ring-2 ring-primary ring-offset-2" 
              : "border-gray-200 bg-white hover:border-primary/50"
          )}
        >
          <div className={cn(
            "p-4 rounded-full shrink-0",
            wasteType === 'inorganic' ? "bg-primary text-white" : "bg-gray-100 text-gray-500"
          )}>
            <Trash2 size={40} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Sampah Plastik</h3>
            <p className="text-gray-500 text-base">Bottles, bags, packaging</p>
          </div>
          {wasteType === 'inorganic' && (
            <div className="absolute top-4 right-4 text-primary">
              <CheckCircle size={24} fill="currentColor" className="text-white" />
            </div>
          )}
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <span className="text-gray-500 font-bold">Service Fee</span>
          <span className="text-eco font-bold text-xl">FREE / GRATIS</span>
        </div>
        <Button 
          fullWidth 
          variant="primary"
          onClick={handleRequest}
          disabled={!wasteType}
          className="h-16 text-xl"
        >
          Request Pickup Now
        </Button>
      </div>
    </div>
  );
};
