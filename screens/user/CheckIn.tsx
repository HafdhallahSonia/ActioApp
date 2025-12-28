import React, { useEffect, useState } from 'react';
import { ArrowLeft, QrCode, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../../components/UIComponents';
import { db } from '../../services/DatabaseService';
import { User } from '../../types';

const CheckIn = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [event, setEvent] = useState<any>(location.state?.event || null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
     setUser(db.getCurrentUser());
     if (!event) {
         db.getEvents().then(events => {
             if(events.length > 0) setEvent(events[0]);
         });
     }
  }, []);

  if (!event || !user) return <div className="p-10 text-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-green-600 flex flex-col items-center justify-center p-6 relative">
       {/* Back Button */}
       <div className="absolute top-12 left-6 z-10">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/90 hover:text-white font-medium">
             <ArrowLeft size={24} /> Back
          </button>
       </div>

       <div className="w-full max-w-md mt-8">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl relative">
             
             {/* Ticket Header */}
             <div className="bg-gray-900 p-6 text-white text-center">
                <h2 className="text-xl font-bold mb-1">{event.title}</h2>
                <div className="flex justify-center items-center gap-4 text-sm text-gray-400">
                   <span className="flex items-center gap-1"><Calendar size={14} /> {event.date}</span>
                   <span className="flex items-center gap-1"><MapPin size={14} /> {event.category}</span>
                </div>
             </div>

             {/* QR Section */}
             <div className="p-8 flex flex-col items-center">
                <div className="relative mb-6">
                   <div className="absolute inset-0 bg-green-500/20 blur-xl rounded-full"></div>
                   <div className="bg-white p-4 rounded-2xl border-2 border-gray-100 relative z-10">
                      <QrCode size={180} className="text-gray-900" />
                   </div>
                </div>

                <div className="flex items-center gap-3 mb-2">
                   <img src={user.avatar} className="w-8 h-8 rounded-full" alt="User" />
                   <span className="font-bold text-gray-900">{user.name}</span>
                </div>
                <p className="text-sm text-gray-500 text-center max-w-[200px]">
                   Show this code to the Organizer to check in.
                </p>
             </div>

             {/* Dashed Line */}
             <div className="relative h-1 w-full my-2">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full border-t-2 border-dashed border-gray-200"></div>
                <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-6 h-6 bg-green-600 rounded-full"></div>
                <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-6 h-6 bg-green-600 rounded-full"></div>
             </div>

             {/* Action */}
             <div className="p-6">
                <div className="bg-green-50 rounded-xl p-4 flex items-start gap-3 mb-4">
                   <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={20} />
                   <div>
                      <h4 className="font-bold text-green-800 text-sm">Waiting for scan...</h4>
                      <p className="text-xs text-green-700 mt-1">Once scanned, your activity session will begin.</p>
                   </div>
                </div>

                {/* Simulation Button for Prototype */}
                <Button onClick={() => navigate('/active-event', { state: { eventName: event.title, eventId: event.id } })}>
                   I've been scanned (Start)
                </Button>
             </div>
          </div>
       </div>
    </div>
  );
};

export default CheckIn;