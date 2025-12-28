import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { Settings, Award, ArrowLeft, Clock, Calendar, CheckCircle, Edit2, PlusCircle, Trash2, LayoutDashboard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { User } from '../../types';

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    // 1. Get Current User info from DB/Local Storage
    const currentUser = db.getCurrentUser();
    setUser(currentUser);

    // 2. Fetch History
    const loadHistory = async () => {
        const h = await db.getUserHistory();
        setHistory(h);
    };
    loadHistory();
  }, []);

  if (!user) return <div className="p-10 text-center">Loading Profile...</div>;

  const isOrganizer = user.role === 'organizer';

  return (
    <Layout>
      <div className="bg-white pb-6 pt-12 px-6">
         <div className="flex justify-between items-start mb-6">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
               <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold">Profile</h1>
            <button onClick={() => navigate('/user/settings')}>
               <Settings className="text-gray-400" />
            </button>
         </div>

         <div className="flex flex-col items-center mb-6">
            <div className="relative">
               <img src={user.avatar} className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg" />
               <div className="absolute bottom-0 right-0 bg-green-500 p-1.5 rounded-full border-2 border-white">
                  <Award className="text-white w-4 h-4" />
               </div>
            </div>
            <h2 className="text-xl font-bold mt-4 text-gray-900">{user.name}</h2>
            <p className="text-gray-500 text-sm mb-4">{user.level} • {user.points} pts</p>
            
            <div className="flex gap-2">
               <button 
                  onClick={() => navigate('/user/edit-profile')}
                  className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-xs font-bold transition-colors flex items-center gap-2"
               >
                  <Edit2 size={14} /> Edit Profile
               </button>
               
               {/* Organizer Switch Button */}
               {isOrganizer && (
                  <button 
                     onClick={() => navigate('/organizer')}
                     className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full text-xs font-bold transition-colors flex items-center gap-2 shadow-md shadow-blue-200"
                  >
                     <LayoutDashboard size={14} /> Dashboard
                  </button>
               )}
            </div>
         </div>

         <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-green-50 rounded-2xl p-3 flex flex-col items-center text-center">
               <Calendar size={18} className="text-green-600 mb-1" />
               <span className="text-lg font-bold text-gray-900">{history.length}</span>
               <span className="text-[10px] text-gray-500 font-medium">Events</span>
            </div>
            <div className="bg-blue-50 rounded-2xl p-3 flex flex-col items-center text-center">
               <CheckCircle size={18} className="text-blue-600 mb-1" />
               <span className="text-lg font-bold text-gray-900">{user.stats.trashCollected}</span>
               <span className="text-[10px] text-gray-500 font-medium">Kg Trash</span>
            </div>
            <div className="bg-orange-50 rounded-2xl p-3 flex flex-col items-center text-center">
               <Clock size={18} className="text-orange-600 mb-1" />
               <span className="text-lg font-bold text-gray-900">{user.stats.volunteerHours}</span>
               <span className="text-[10px] text-gray-500 font-medium">Hours</span>
            </div>
         </div>

         {/* Level Progress */}
         <div className="mb-4 bg-white border border-gray-100 p-4 rounded-2xl shadow-sm">
            <div className="flex justify-between text-sm mb-2">
               <span className="font-bold text-gray-700">Next Level: Earth Guardian</span>
               <span className="text-green-600 font-bold">{user.points} / 5000 pts</span>
            </div>
            <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
               <div className="h-full bg-green-500 w-[62%] rounded-full relative">
                  <div className="absolute inset-0 bg-white/20 animate-[pulse_2s_infinite]"></div>
               </div>
            </div>
         </div>

         {/* Manual Log Button */}
         <button 
            onClick={() => navigate('/user/log-activity')}
            className="w-full py-3 bg-green-600 text-white rounded-xl font-bold text-sm shadow-md shadow-green-200 active:scale-95 transition-all flex items-center justify-center gap-2"
         >
            <PlusCircle size={18} /> Log Trash Collection
         </button>
      </div>

      <div className="px-6 space-y-3 pb-8">
         <h3 className="font-bold text-gray-900 mb-2">Badges</h3>
         <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {[1, 2, 3, 4].map(i => (
               <div key={i} className="flex flex-col items-center min-w-[80px]">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2 ${i === 1 ? 'bg-yellow-100' : 'bg-gray-100 grayscale'}`}>
                     {i === 1 ? '🏆' : '🌱'}
                  </div>
                  <span className="text-xs text-center text-gray-600 font-medium">Badge {i}</span>
               </div>
            ))}
         </div>

         <h3 className="font-bold text-gray-900 mb-2 mt-4">History & Impact</h3>
         {history.length > 0 ? history.map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
               <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <Award size={20} />
                     </div>
                     <div>
                        <p className="font-bold text-sm text-gray-900">{item.title}</p>
                        <p className="text-xs text-gray-400">{item.date}</p>
                     </div>
                  </div>
                  <span className="text-green-600 font-bold text-xs bg-green-50 px-2 py-1 rounded-lg">+{item.points} pts</span>
               </div>
               
               {/* Event Details Row */}
               <div className="flex items-center gap-4 pl-[52px]">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
                     <Clock size={12} />
                     <span>{item.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
                     <Trash2 size={12} />
                     <span>{item.collected}</span>
                  </div>
               </div>
            </div>
         )) : (
             <p className="text-gray-400 text-center py-4 text-sm">No events joined yet.</p>
         )}
      </div>
    </Layout>
  );
};

export default UserProfile;