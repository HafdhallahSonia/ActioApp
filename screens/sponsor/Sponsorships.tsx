import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { Search, MapPin, Calendar, CheckCircle, Package, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { Event } from '../../types';

const SponsorSponsorships = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
      const fetchEvents = async () => {
          const data = await db.getEvents();
          setEvents(data);
      };
      fetchEvents();
  }, []);

  const categories = ['All', 'Events', 'Organizations', 'Supplies'];

  return (
    <Layout isSponsor>
      <div className="bg-white px-6 pt-12 pb-2 sticky top-0 z-10 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Sponsorships</h1>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search opportunities..." 
            className="w-full bg-gray-100 rounded-xl py-3 pl-11 pr-4 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold shrink-0 transition-colors ${
                filter === cat ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-4 space-y-4 pb-24 bg-gray-50 min-h-screen">
         
         <div className="flex justify-between items-center px-1">
            <h3 className="font-bold text-gray-900">Opportunities</h3>
         </div>

         {/* Events */}
         {(filter === 'All' || filter === 'Events') && events.slice(0, 5).map((event) => (
            <div key={event.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
               <div className="flex gap-4">
                  <img src={event.image} className="w-20 h-20 rounded-xl object-cover" />
                  <div className="flex-1">
                     <div className="flex justify-between items-start">
                        <h4 className="font-bold text-gray-900 text-sm leading-tight mb-1">{event.title}</h4>
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">Event</span>
                     </div>
                     <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                        <MapPin size={10} /> {event.location}
                     </p>
                     <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
                        <Calendar size={10} /> {event.date}
                     </p>
                  </div>
               </div>
               
               <div className="mt-3 flex gap-2">
                  <button 
                    onClick={() => navigate(`/sponsor/sponsorships/event/${event.id}`)}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-xs font-bold shadow-md shadow-blue-200 active:scale-95 transition-transform"
                  >
                     Sponsor Event
                  </button>
               </div>
            </div>
         ))}

         {/* Supplies - Static Mock for now as DB doesn't have Supply Entities yet */}
         {(filter === 'All' || filter === 'Supplies') && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex gap-4 items-center mb-3">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                    <Package size={24} />
                </div>
                <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-sm">Provide Cleaning Kits</h4>
                    <p className="text-xs text-gray-500">Need 50 kits for City Park Cleanup</p>
                </div>
                <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded-full self-start">Supplies</span>
                </div>
                <button 
                    onClick={() => navigate('/sponsor/sponsorships/supplies/s1')}
                    className="w-full bg-white border-2 border-orange-500 text-orange-600 py-2 rounded-lg text-xs font-bold active:scale-95 transition-transform hover:bg-orange-50"
                >
                Sponsor Supplies
                </button>
            </div>
         )}

         {/* Organizations - Static Mock */}
         {(filter === 'All' || filter === 'Organizations') && (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex gap-4 items-center mb-3">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                    <User size={24} />
                </div>
                <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-sm">Green Warriors Org</h4>
                    <p className="text-xs text-gray-500">Monthly operational support</p>
                </div>
                <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full self-start">Org</span>
                </div>
                <button 
                    onClick={() => navigate('/sponsor/sponsorships/org/o1')}
                    className="w-full bg-purple-600 text-white py-2 rounded-lg text-xs font-bold shadow-md shadow-purple-200 active:scale-95 transition-transform"
                >
                Become Monthly Partner
                </button>
            </div>
         )}

         <div className="pt-4">
            <h3 className="font-bold text-gray-900 mb-3">Your Active Sponsorships</h3>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                     <CheckCircle size={20} />
                  </div>
                  <div>
                     <p className="font-bold text-sm text-gray-900">Beach Cleanup 2024</p>
                     <p className="text-xs text-gray-500">$1,000 Contributed</p>
                  </div>
               </div>
               <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">Live</span>
            </div>
         </div>

      </div>
    </Layout>
  );
};

export default SponsorSponsorships;