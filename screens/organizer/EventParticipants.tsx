import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { ArrowLeft, Search, MoreVertical, Check, MessageCircle, Phone, Loader2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { Event } from '../../types';

const EventParticipants = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [participants, setParticipants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const load = async () => {
          if (!id) return;
          const e = await db.getEventById(id);
          const p = await db.getParticipantsForEvent(id);
          if (e) setEvent(e);
          setParticipants(p);
          setLoading(false);
      };
      load();
  }, [id]);

  if (!event) return <div className="p-10 text-center">Loading...</div>;

  return (
    <Layout isOrganizer>
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-4">
           <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft size={24} />
           </button>
           <div className="flex-1">
              <h1 className="text-xl font-bold text-gray-900">Participants</h1>
              <p className="text-xs text-gray-500 truncate">{event.title}</p>
           </div>
           <button className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-600">
              <MoreVertical size={20} />
           </button>
        </div>

        <div className="relative">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
           <input 
              type="text" 
              placeholder="Search volunteers..." 
              className="w-full bg-gray-100 rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-green-500/50"
           />
        </div>
      </div>

      <div className="p-6 space-y-4 pb-20">
         {loading ? (
             <div className="flex justify-center"><Loader2 className="animate-spin text-green-500" /></div>
         ) : participants.length === 0 ? (
             <div className="text-center text-gray-400 py-10">No participants yet.</div>
         ) : (
             <>
                <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-700">Total: {participants.length}</span>
                    <div className="flex gap-4">
                    <span className="text-green-600 font-semibold">{participants.filter(p => p.status === 'Checked In').length} Checked In</span>
                    </div>
                </div>

                {participants.map((p) => (
                    <div key={p.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="relative">
                        <img src={p.avatar} className="w-12 h-12 rounded-full object-cover" alt={p.name} />
                        {p.status === 'Checked In' && (
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center text-white">
                                <Check size={10} strokeWidth={4} />
                            </div>
                        )}
                    </div>
                    
                    <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{p.name}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{p.role}</span>
                            {p.status === 'Checked In' ? 
                                <span className="text-xs text-green-600 font-medium">Arrived</span> : 
                                <span className="text-xs text-gray-400">Pending</span>
                            }
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <button className="w-9 h-9 bg-gray-50 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-green-600 transition-colors">
                            <MessageCircle size={18} />
                        </button>
                        <button className="w-9 h-9 bg-gray-50 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-green-600 transition-colors">
                            <Phone size={18} />
                        </button>
                    </div>
                    </div>
                ))}
             </>
         )}
      </div>
    </Layout>
  );
};

export default EventParticipants;