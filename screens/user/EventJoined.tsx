import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Share2, Download, ArrowLeft, QrCode } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../../components/UIComponents';
import { db } from '../../services/DatabaseService';

const EventJoined = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Use event passed from navigation state, or fallback
  const [event, setEvent] = useState<any>(location.state?.event || null);

  useEffect(() => {
     if (!event) {
        // Fallback: fetch latest event if nothing passed (e.g. page refresh)
        db.getEvents().then(events => {
            if(events.length > 0) setEvent(events[0]);
        });
     }
  }, []);

  if (!event) return <div className="p-10 text-center text-white">Loading ticket...</div>;

  return (
    <div className="min-h-screen bg-green-600 flex justify-center p-6 items-center">
      <div className="w-full max-w-md">
         
         <button onClick={() => navigate('/home')} className="mb-6 flex items-center gap-2 text-white/80 hover:text-white">
            <ArrowLeft size={20} /> Back to Home
         </button>

         <div className="bg-white rounded-3xl overflow-hidden shadow-2xl relative">
            {/* Ticket Header */}
            <div className="h-48 relative">
               <img src={event.image} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/50">
                     <span className="text-3xl">✅</span>
                  </div>
               </div>
            </div>

            {/* Ticket Body */}
            <div className="p-6 text-center">
               <h2 className="text-2xl font-bold text-gray-900 mb-1">You're Going!</h2>
               <p className="text-gray-500 text-sm mb-6">Your spot is confirmed.</p>

               <h3 className="font-bold text-lg text-gray-900 mb-4">{event.title}</h3>

               <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-xl">
                     <div className="text-green-600 mb-1 flex justify-center"><Calendar size={20} /></div>
                     <p className="font-bold text-sm text-gray-900">{event.date}</p>
                     <p className="text-xs text-gray-500">{event.time}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl">
                     <div className="text-green-600 mb-1 flex justify-center"><MapPin size={20} /></div>
                     <p className="font-bold text-sm text-gray-900">{event.location}</p>
                     <p className="text-xs text-gray-500">Location</p>
                  </div>
               </div>

               <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  We are excited to see you there! Use your ticket QR code to check in with the organizer when you arrive.
               </p>

               <Button onClick={() => navigate('/check-in', { state: { event } })} className="mb-4 shadow-green-200">
                  <QrCode size={18} className="mr-2" /> View Ticket
               </Button>

               <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 gap-2 border-gray-200 text-gray-600">
                     <Download size={18} /> Save
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2 border-gray-200 text-gray-600">
                     <Share2 size={18} /> Share
                  </Button>
               </div>
            </div>

            {/* Decorative circles for ticket effect */}
            <div className="absolute top-[192px] -left-3 w-6 h-6 bg-green-600 rounded-full"></div>
            <div className="absolute top-[192px] -right-3 w-6 h-6 bg-green-600 rounded-full"></div>
         </div>
      </div>
    </div>
  );
};

export default EventJoined;