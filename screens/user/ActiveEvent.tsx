import React, { useState, useEffect } from 'react';
import { ArrowLeft, Minus, Plus, Clock, Pause, Play, StopCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../../components/UIComponents';

const ActiveEvent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { eventName?: string, eventId?: string } || {};
  const eventName = state.eventName || 'Current Event'; 
  
  const [bags, setBags] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFinish = () => {
    // Pass the session data to the submit screen
    const durationHrs = Math.max(0.1, parseFloat((seconds / 3600).toFixed(2)));
    navigate('/user/log-activity', { 
        state: { 
            eventName: eventName,
            eventId: state.eventId,
            bagsCollected: bags,
            duration: formatTime(seconds),
            durationHrs: durationHrs
        } 
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
       <div className="bg-white px-6 pt-12 pb-4 border-b border-gray-50">
          <div className="flex items-center gap-4">
             <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
             </button>
             <div>
                <p className="text-xs font-bold text-green-600 uppercase tracking-wider">In Progress</p>
                <h1 className="text-lg font-bold text-gray-900 truncate max-w-[250px]">{eventName}</h1>
             </div>
          </div>
       </div>

       <div className="flex-1 px-6 flex flex-col items-center pt-8">
          
          {/* Timer Card */}
          <div className="w-full bg-gray-900 rounded-3xl p-8 shadow-xl text-center mb-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-3 opacity-10">
                <Clock size={100} color="white" />
             </div>
             <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Duration</p>
             <div className="text-5xl font-mono font-bold text-white mb-6 tracking-wider">
                {formatTime(seconds)}
             </div>
             
             <div className="flex justify-center gap-4">
                <button 
                    onClick={() => setIsActive(!isActive)}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm transition-colors ${isActive ? 'bg-yellow-500 text-black hover:bg-yellow-400' : 'bg-green-500 text-white hover:bg-green-600'}`}
                >
                    {isActive ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Resume</>}
                </button>
             </div>
          </div>

          {/* Counter Card */}
          <div className="w-full bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 mb-8">
             <p className="text-center text-gray-900 font-bold mb-6">Trash Bags Filled</p>
             
             <div className="flex items-center justify-center gap-8">
                <button 
                  onClick={() => setBags(Math.max(0, bags - 1))}
                  className="w-16 h-16 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 active:scale-95 transition-all"
                >
                   <Minus size={28} />
                </button>
                <span className="text-6xl font-bold text-gray-900 w-24 text-center tabular-nums">{bags}</span>
                <button 
                   onClick={() => setBags(bags + 1)}
                   className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center text-green-600 hover:bg-green-100 active:scale-95 transition-all"
                >
                   <Plus size={28} />
                </button>
             </div>
             <p className="text-center text-gray-400 text-xs mt-4">Estimated 5-7kg per bag</p>
          </div>

          <div className="w-full mt-auto mb-8 space-y-3">
             <Button onClick={handleFinish} className="py-4 text-lg shadow-lg shadow-green-200">
                <StopCircle size={20} className="mr-2" /> Finish & Log Activity
             </Button>
             <p className="text-center text-xs text-gray-400">
                Log your collection data to checkout.
             </p>
          </div>
       </div>
    </div>
  );
};

export default ActiveEvent;