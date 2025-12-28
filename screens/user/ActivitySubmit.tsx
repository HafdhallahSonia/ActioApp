import React, { useState } from 'react';
import { ArrowLeft, Upload, Minus, Plus, Scale, Trash, CheckCircle, Loader2 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button, Input } from '../../components/UIComponents';
import { db } from '../../services/DatabaseService';

const ActivitySubmit = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { eventName?: string, eventId?: string, bagsCollected?: number, duration?: string, durationHrs?: number } || {};

  const [bags, setBags] = useState(state.bagsCollected || 1);
  const [weight, setWeight] = useState('');
  const [loading, setLoading] = useState(false);
  const [eventName] = useState(state.eventName || 'Volunteering Event');

  const handleSubmit = async () => {
      setLoading(true);
      const weightVal = parseFloat(weight) || (bags * 5); // Default estimate if weight not provided
      const eventId = state.eventId;
      
      if (eventId) {
          await db.submitActivityLog(eventId, {
              bags: bags,
              weight: weightVal,
              durationHrs: state.durationHrs || 1
          });
      }
      
      setLoading(false);
      navigate('/home');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
       <div className="px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 bg-white z-10">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
             <p className="text-xs text-gray-500 font-bold uppercase">Checkout</p>
             <h1 className="text-xl font-bold text-gray-900 truncate">{eventName}</h1>
          </div>
       </div>

       <div className="flex-1 px-6 pb-8 overflow-y-auto">
          
          <div className="bg-green-50 rounded-2xl p-4 mb-6 flex items-start gap-3">
             <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 shrink-0">
                <CheckCircle size={20} />
             </div>
             <div>
                <h3 className="font-bold text-green-900 text-sm">Almost Done!</h3>
                <p className="text-green-700 text-xs mt-1">
                   Great job! You volunteered for <span className="font-bold">{state.duration || '2 hrs'}</span>. Please confirm your collection details to complete the event.
                </p>
             </div>
          </div>

          <h3 className="font-bold text-gray-900 mb-4">1. Collection Evidence</h3>
          <div className="border-2 border-dashed border-gray-200 rounded-2xl h-48 flex flex-col items-center justify-center mb-8 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
             <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm mb-3 group-hover:scale-110 transition-transform">
                <Upload size={24} />
             </div>
             <p className="text-sm font-bold text-gray-600">Tap to upload photo</p>
             <p className="text-xs text-gray-400 mt-1">Required for verification</p>
          </div>

          <h3 className="font-bold text-gray-900 mb-4">2. Collection Stats</h3>
          
          <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 mb-4">
             <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-gray-700 flex items-center gap-2">
                   <Trash size={18} className="text-gray-400" /> Bags Collected
                </span>
             </div>
             <div className="flex items-center justify-between">
                <button 
                  onClick={() => setBags(Math.max(1, bags - 1))}
                  className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 active:scale-95"
                >
                   <Minus size={20} />
                </button>
                <span className="text-3xl font-bold text-gray-900">{bags}</span>
                <button 
                   onClick={() => setBags(bags + 1)}
                   className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 active:scale-95"
                >
                   <Plus size={20} />
                </button>
             </div>
          </div>

          <div className="space-y-2">
             <label className="font-semibold text-gray-700 flex items-center gap-2">
                <Scale size={18} className="text-gray-400" /> Total Weight (Optional)
             </label>
             <Input 
                type="number" 
                placeholder="0.0" 
                value={weight} 
                onChange={(e) => setWeight(e.target.value)}
                className="text-lg font-bold"
             />
             <p className="text-xs text-gray-400 text-right">in Kilograms (kg)</p>
          </div>
       </div>

       <div className="p-6 border-t border-gray-100">
          <Button onClick={handleSubmit} disabled={loading}>
             {loading ? <Loader2 className="animate-spin mx-auto" /> : 'Submit & Check Out'}
          </Button>
       </div>
    </div>
  );
};

export default ActivitySubmit;