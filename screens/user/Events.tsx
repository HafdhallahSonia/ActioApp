import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { Search, MapPin, Filter, Calendar } from 'lucide-react';
import { BadgePill } from '../../components/UIComponents';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { Event } from '../../types';

const Events = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const loadEvents = async () => {
      const data = await db.getEvents();
      setEvents(data);
    };
    loadEvents();
  }, []);

  const categories = ['All', 'Beach', 'Park', 'Urban'];
  const filteredEvents = filter === 'All' ? events : events.filter(e => e.category === filter);

  return (
    <Layout>
      <div className="sticky top-0 bg-white z-10 pb-4 pt-12 px-6 rounded-b-3xl shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Clean-Up Events</h1>
        
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search events or cities..." 
            className="w-full bg-gray-100 rounded-xl py-3 pl-11 pr-4 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500/50"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button className="p-2 bg-gray-100 rounded-lg text-gray-600 shrink-0">
            <Filter size={20} />
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold shrink-0 transition-colors ${
                filter === cat ? 'bg-green-500 text-white shadow-md shadow-green-200' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {filteredEvents.length > 0 ? filteredEvents.map((event) => (
          <div key={event.id} onClick={() => navigate(`/events/${event.id}`)} className="bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.98] transition-transform duration-200 cursor-pointer">
            <div className="relative h-40">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3">
                 <BadgePill color="green">{event.category}</BadgePill>
              </div>
              <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 flex items-center gap-1">
                 <Calendar size={12} /> {event.date}
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold text-gray-900 mb-1">{event.title}</h3>
              <p className="text-gray-500 text-sm flex items-center gap-1 mb-3">
                <MapPin size={14} /> {event.location}
              </p>
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <img key={i} src={`https://picsum.photos/id/${100+i}/50/50`} className="w-8 h-8 rounded-full border-2 border-white" />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-500">
                    +{event.attendees}
                  </div>
                </div>
                <span className="text-green-600 font-semibold text-sm">Join Now</span>
              </div>
            </div>
          </div>
        )) : (
            <p className="text-center text-gray-400 py-10">No events found in this category.</p>
        )}
      </div>
    </Layout>
  );
};

export default Events;