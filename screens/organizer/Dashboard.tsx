import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { Calendar, Users, Trash2, PlusCircle, List, BarChart2, ChevronRight, Leaf, User, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';

const StatCard = ({ icon: Icon, label, value, unit = '' }: any) => (
  <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start justify-between h-full min-h-[110px]">
    <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-2">
      <Icon size={18} />
    </div>
    <div>
      <p className="text-xl font-bold text-gray-900 leading-none mb-1">{value}<span className="text-xs font-normal text-gray-400 ml-0.5">{unit}</span></p>
      <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wide leading-tight">{label}</p>
    </div>
  </div>
);

const ActionRow = ({ icon: Icon, label, sub, onClick, color = "green" }: any) => (
  <button onClick={onClick} className="w-full bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between active:scale-[0.99] transition-transform">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl ${color === 'green' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'} flex items-center justify-center`}>
        <Icon size={24} />
      </div>
      <div className="text-left">
        <h3 className="font-bold text-gray-900 text-sm">{label}</h3>
        <p className="text-xs text-gray-500">{sub}</p>
      </div>
    </div>
    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
      <ChevronRight size={18} />
    </div>
  </button>
);

const OrganizerDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ events: 0, volunteers: 0, trash: 0 });

  useEffect(() => {
    const fetchStats = async () => {
        const events = await db.getEvents();
        const totalVolunteers = events.reduce((acc, curr) => acc + curr.attendees, 0);
        setStats({
            events: events.length,
            volunteers: totalVolunteers,
            trash: totalVolunteers * 2.5 // Mock trash calculation per volunteer
        });
    };
    fetchStats();
  }, []);

  return (
    <Layout isOrganizer>
      <div className="px-6 pt-12 pb-6">
        <div className="flex justify-between items-center mb-6">
           <div>
              <div className="flex items-center gap-2 text-green-600 mb-1">
                 <Leaf size={16} fill="currentColor" />
                 <span className="font-bold text-xs uppercase tracking-wider">Dashboard</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome back!</h1>
              <p className="text-gray-500 text-sm mt-1">Let's make a difference today.</p>
           </div>
           <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <SettingsButton onClick={() => navigate('/organizer/settings')} />
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 mb-8">
           <StatCard icon={Calendar} label="Events" value={stats.events} />
           <StatCard icon={Users} label="Volunteers" value={stats.volunteers} />
           <StatCard icon={Trash2} label="Collected" value={stats.trash} unit="kg" />
        </div>

        {/* Switch to Participant Mode Banner */}
        <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 text-white shadow-lg shadow-blue-200 relative overflow-hidden">
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                    <User size={18} className="text-blue-200" />
                    <h3 className="font-bold text-lg">Want to volunteer?</h3>
                </div>
                <p className="text-blue-100 text-sm mb-4 pr-10 leading-relaxed">
                    Switch to participant view to join events, collect trash, and track your personal impact.
                </p>
                <button 
                    onClick={() => navigate('/home')}
                    className="bg-white text-blue-600 px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm active:scale-95 transition-transform flex items-center gap-2"
                >
                    Switch to Participant View <ChevronRight size={16} />
                </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12">
                <Users size={140} />
            </div>
        </div>

        {/* Quick Actions */}
        <h3 className="font-bold text-gray-900 mb-4 text-lg">Quick Actions</h3>
        <div className="space-y-3 pb-24">
           <ActionRow 
             icon={PlusCircle} 
             label="Create New Event" 
             sub="Organize a new clean-up activity" 
             onClick={() => navigate('/organizer/create-event')}
           />
           <ActionRow 
             icon={List} 
             label="View My Events" 
             sub="Manage your upcoming and past events" 
             color="blue"
             onClick={() => navigate('/organizer/events')}
           />
           <ActionRow 
             icon={BarChart2} 
             label="Detailed Event Stats" 
             sub="Analyze your impact over time" 
             color="blue"
             onClick={() => navigate('/organizer/stats')}
           />
           <ActionRow 
             icon={DollarSign} 
             label="My Sponsors" 
             sub="View active sponsorships" 
             color="blue"
             onClick={() => navigate('/organizer/sponsorships')}
           />
        </div>
      </div>
    </Layout>
  );
};

// Helper for the settings icon in header
const SettingsButton = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick} className="text-gray-600">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
      <circle cx="12" cy="12" r="3"></circle>
    </svg>
  </button>
);

export default OrganizerDashboard;