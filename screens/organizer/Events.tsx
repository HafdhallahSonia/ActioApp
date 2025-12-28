import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { Plus, Users, Scale, Trash, Calendar, Edit2, BarChart2, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { Event } from '../../types';

// Types for local use
type Tab = 'Upcoming' | 'In Progress' | 'Completed';

const OrganizerEvents = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('Upcoming');
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      setLoading(true);
      const user = db.getCurrentUser();
      if (user) {
          const data = await db.getEventsByOrganizer(user.id);
          setEvents(data);
      }
      setLoading(false);
    };
    loadEvents();
  }, []);

  const handleDelete = async (id: string) => {
      if (window.confirm('Are you sure you want to delete this event?')) {
          await db.deleteEvent(id);
          setEvents(events.filter(e => e.id !== id));
      }
  };

  const filteredEvents = events.filter(e => {
      if (activeTab === 'Upcoming') return e.status === 'upcoming';
      if (activeTab === 'In Progress') return e.status === 'ongoing';
      if (activeTab === 'Completed') return e.status === 'completed';
      return true;
  });

  return (
    <Layout isOrganizer>
      <div className="bg-white px-6 pt-12 pb-2 sticky top-0 z-10">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">My Events</h1>
          <button onClick={() => navigate('/organizer/create-event')} className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
             <Plus size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-4">
          {(['Upcoming', 'In Progress', 'Completed'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === tab ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 pb-24 space-y-4 bg-gray-50 min-h-[calc(100vh-180px)] pt-4">
        {loading ? (
             <div className="flex justify-center py-20">
                 <Loader2 className="animate-spin text-green-500" size={32} />
             </div>
        ) : filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-900 text-lg">{event.title}</h3>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                  event.status === 'upcoming' ? 'bg-green-100 text-green-600' :
                  event.status === 'ongoing' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                }`}>
                  • {event.status}
                </span>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">{event.date} • {event.time}</p>

              <div className="flex gap-6 mb-6">
                <div className="flex items-center gap-2">
                   <Users size={16} className="text-gray-400" />
                   <span className="text-sm font-medium text-gray-700">{event.attendees}/{event.maxAttendees} <span className="text-gray-400 text-xs">Participants</span></span>
                </div>
                <div className="flex items-center gap-2">
                   <Scale size={16} className="text-gray-400" />
                   <span className="text-sm font-medium text-gray-700">0kg <span className="text-gray-400 text-xs">Collected</span></span>
                </div>
              </div>

              {/* Action Grid */}
              <div className="grid grid-cols-4 gap-2 border-t border-gray-100 pt-4">
                 <ActionButton 
                    icon={Edit2} 
                    label="Edit" 
                    onClick={() => navigate('/organizer/create-event', { state: { event, isEdit: true } })} 
                 />
                 <ActionButton 
                    icon={Users} 
                    label="Participants" 
                    onClick={() => navigate(`/organizer/event/${event.id}/participants`)} 
                 />
                 <ActionButton 
                    icon={BarChart2} 
                    label="Stats" 
                    onClick={() => navigate('/organizer/stats')} 
                 />
                 <ActionButton 
                    icon={Trash} 
                    label="Delete" 
                    color="red" 
                    onClick={() => handleDelete(event.id)}
                 />
              </div>
            </div>
          ))
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-20 opacity-60">
             <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mb-4 text-gray-400">
                <Calendar size={32} />
             </div>
             <h3 className="font-bold text-gray-900 text-lg">No events here</h3>
             <p className="text-sm text-gray-500 mb-6">Create an event to see it here.</p>
             <button onClick={() => navigate('/organizer/create-event')} className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-green-200">
                <Plus size={18} /> Create Event
             </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

const ActionButton = ({ icon: Icon, label, color = 'gray', onClick }: any) => (
   <button onClick={onClick} className="flex flex-col items-center gap-1 group">
      <div className={`w-10 h-10 rounded-full ${color === 'red' ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-600'} flex items-center justify-center group-active:scale-95 transition-transform`}>
         <Icon size={18} />
      </div>
      <span className={`text-[10px] font-medium ${color === 'red' ? 'text-red-500' : 'text-gray-500'}`}>{label}</span>
   </button>
);

export default OrganizerEvents;