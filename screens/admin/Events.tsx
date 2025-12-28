import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { Search, MoreVertical, Check, X, Calendar, MapPin, Users, SlidersHorizontal, Bell, Loader2 } from 'lucide-react';
import { db } from '../../services/DatabaseService';
import { Event } from '../../types';

const AdminEvents = () => {
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
        setLoading(true);
        const data = await db.getEvents();
        setEvents(data);
        setLoading(false);
    };
    loadData();
  }, []);

  // Filter Logic
  // Note: For demo purposes, we will treat events without a specific 'pending' status in db as 'Upcoming'
  // Real implementation would have a 'status' field in DB with 'pending', 'approved', etc.
  // We'll simulate Pending events by filtering or just mocking for the 'Pending' tab if needed, 
  // but for now let's just show the main events list.
  
  const filteredEvents = events.filter(e => {
      if (activeTab === 'Upcoming') return e.status === 'upcoming';
      if (activeTab === 'Past') return e.status === 'completed';
      // For Pending, we might need a dedicated status. 
      // Assuming 'upcoming' events are approved.
      return false;
  });

  // Since our mock data doesn't have many past/pending, let's just show all for demo if filtered is empty 
  // or default to 'Upcoming' showing all active events.
  const displayEvents = filteredEvents.length > 0 ? filteredEvents : (activeTab === 'Upcoming' ? events : []);

  const StatusBadge = ({ status, attendees, max }: { status: string, attendees?: number, max?: number }) => {
    let colorClass = 'bg-gray-100 text-gray-600';
    let label = status;

    if (status === 'upcoming') {
        if (attendees && max && attendees >= max) {
            colorClass = 'bg-yellow-100 text-yellow-700';
            label = 'Full';
        } else {
            colorClass = 'bg-green-100 text-green-700';
            label = 'Active';
        }
    } else if (status === 'Pending') {
        colorClass = 'bg-orange-100 text-orange-700';
        label = 'Pending';
    } else if (status === 'completed') {
        colorClass = 'bg-gray-200 text-gray-600';
        label = 'Completed';
    }

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${colorClass} capitalize`}>
            {label}
        </span>
    );
  };

  return (
    <Layout isAdmin>
      <div className="bg-white px-6 pt-12 pb-2 sticky top-0 z-20 shadow-sm">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Manage Events</h1>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                <Bell size={24} />
            </button>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-4">
           {['Upcoming', 'Pending', 'Past'].map(tab => (
             <button 
               key={tab} 
               onClick={() => setActiveTab(tab)}
               className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${
                 activeTab === tab ? 'bg-green-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-800'
               }`}
             >
               {tab}
             </button>
           ))}
         </div>
         
         {/* Search & Filter */}
         <div className="flex gap-3 mb-4">
            <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                    type="text" 
                    placeholder="Search events..." 
                    className="w-full bg-gray-100 rounded-xl py-3 pl-11 pr-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500/50 text-sm font-medium"
                />
            </div>
            <button className="bg-gray-100 p-3 rounded-xl text-gray-600 hover:bg-gray-200">
                <SlidersHorizontal size={20} />
            </button>
         </div>
      </div>

      <div className="px-6 py-4 space-y-6 pb-24">
        {loading ? (
             <div className="flex justify-center py-10">
                 <Loader2 className="animate-spin text-green-500" size={32} />
             </div>
        ) : displayEvents.length > 0 ? (
            displayEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-[1.5rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                
                {/* Image Header */}
                <div className="h-48 relative w-full">
                    <img src={event.image} className="w-full h-full object-cover" alt={event.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                </div>
                
                <div className="p-5 pt-4 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                        <h3 className="font-bold text-xl text-gray-900 leading-tight pr-2">{event.title}</h3>
                        <div className="flex items-center gap-2 shrink-0">
                            <StatusBadge status={event.status} attendees={event.attendees} max={event.maxAttendees} />
                            <button className="text-gray-400 hover:bg-gray-50 p-1 rounded-full">
                                <MoreVertical size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2.5 mb-6">
                        <div className="flex items-center gap-3 text-gray-600">
                            <Calendar size={18} className="text-gray-400" />
                            <span className="text-sm font-medium">{event.date}, {event.time}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <MapPin size={18} className="text-gray-400" />
                            <span className="text-sm font-medium">{event.location} <span className="text-gray-400 mx-1">•</span> {event.organizer}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-600">
                            <Users size={18} className="text-gray-400" />
                            <span className="text-sm font-medium">{event.attendees}/{event.maxAttendees} participants</span>
                        </div>
                    </div>

                    {activeTab === 'Pending' && (
                        <div className="flex gap-3 mt-auto pt-4 border-t border-gray-100">
                            <button className="flex-1 bg-green-500 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-200 active:scale-95 transition-transform">
                                <Check size={18} strokeWidth={3} /> Approve
                            </button>
                            <button className="flex-1 bg-red-50 text-red-500 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-red-100 active:scale-95 transition-transform">
                                <X size={18} strokeWidth={3} /> Reject
                            </button>
                        </div>
                    )}
                </div>
            </div>
            ))
        ) : (
            <p className="text-center text-gray-500 py-10">No events found.</p>
        )}
      </div>
    </Layout>
  );
};

export default AdminEvents;