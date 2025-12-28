import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { Bell, Search, MapPin, ArrowRight, TrendingUp, Trophy, Loader2 } from 'lucide-react';
import { Card } from '../../components/UIComponents';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { Event, User } from '../../types';

const Home = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const eventData = await db.getEvents();
      setEvents(eventData);
      const userData = db.getCurrentUser();
      setUser(userData);
    };
    loadData();
  }, []);

  if (!user) return (
    <Layout>
        <div className="flex justify-center items-center h-screen">
            <Loader2 className="animate-spin text-green-500" size={32} />
        </div>
    </Layout>
  );

  // Safely handle name splitting
  const firstName = user.name ? user.name.split(' ')[0] : 'Volunteer';

  return (
    <Layout>
      <div className="bg-white px-6 pt-12 pb-6 rounded-b-[2.5rem] shadow-sm z-10 relative">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Hello, {firstName}!</h1>
            <div className="flex items-center text-yellow-500 mt-1 space-x-1">
              <span className="text-sm font-semibold">{user.level || 'Newbie'}</span>
            </div>
          </div>
          <button 
            onClick={() => navigate('/notifications')}
            className="relative p-2 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"
          >
            <Bell className="text-gray-600" size={24} />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>

        {/* Points Card */}
        <div className="bg-gradient-to-r from-green-400 to-green-500 rounded-2xl p-6 text-white shadow-lg shadow-green-200 mb-6 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-green-50 font-medium mb-1">Your Impact Score</p>
            <h2 className="text-4xl font-bold mb-4">{(user.points || 0).toLocaleString()}</h2>
            <div className="w-full bg-green-700/30 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-white w-[62%] rounded-full"></div>
            </div>
            <p className="text-xs mt-2 text-green-50">250 points to next level</p>
          </div>
          <Trophy className="absolute -bottom-4 -right-4 text-green-600/20 w-32 h-32 rotate-12" />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => navigate('/events')} className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Search size={20} />
            </div>
            <span className="text-sm font-semibold text-gray-700">Find Events</span>
          </button>
          <button onClick={() => navigate('/leaderboard')} className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
              <TrendingUp size={20} />
            </div>
            <span className="text-sm font-semibold text-gray-700">Leaderboard</span>
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Upcoming Events</h3>
          <button onClick={() => navigate('/events')} className="text-green-600 text-sm font-semibold hover:text-green-700">See All</button>
        </div>

        <div className="space-y-4">
          {events.length > 0 ? events.slice(0, 3).map(event => (
            <Card key={event.id} onClick={() => navigate(`/events/${event.id}`)}>
              <div className="flex gap-4">
                <img src={event.image} alt={event.title} className="w-24 h-24 rounded-xl object-cover" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900 line-clamp-2 leading-tight mb-1">{event.title}</h4>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin size={12} /> {event.location}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-md">
                      {event.date}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                       <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )) : (
             <p className="text-gray-500 text-sm text-center py-4">Loading events...</p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Home;