import React from 'react';
import Layout from '../../components/Layout';
import { Settings, Plus, Calendar, ChevronRight, ArrowLeft, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OrganizerProfile = () => {
  const navigate = useNavigate();

  return (
    <Layout isOrganizer>
      <div className="bg-gray-50/50 min-h-screen pb-24">
         {/* Header */}
         <div className="bg-white px-6 pt-12 pb-6 flex justify-between items-center sticky top-0 z-10">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
               <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Profile</h1>
            <button onClick={() => navigate('/organizer/settings')} className="p-2 -mr-2 text-gray-600">
               <Settings size={24} />
            </button>
         </div>

         <div className="flex flex-col items-center px-6 pt-2 pb-8 bg-white rounded-b-[2rem] shadow-sm mb-6">
            <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white shadow-xl">
               <img src="https://picsum.photos/id/64/200/200" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Alex Chen</h2>
            <p className="text-gray-500 text-sm mb-6">Community Leader in San Francisco</p>
            
            <div className="flex gap-3">
               <button className="bg-green-100/50 text-green-800 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-green-100 transition-colors">
                  Edit Profile
               </button>
               <button 
                  onClick={() => navigate('/participant/profile')}
                  className="bg-blue-50 text-blue-600 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-blue-100 transition-colors flex items-center gap-2"
               >
                  <User size={16} /> My Volunteer Stats
               </button>
            </div>
         </div>

         <div className="px-6 space-y-4">
            {/* Main Stats */}
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <span className="text-3xl font-bold text-gray-900 mb-1">15</span>
                  <span className="text-xs text-gray-500">Events Created</span>
               </div>
               <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <span className="text-3xl font-bold text-gray-900 mb-1">250+</span>
                  <span className="text-xs text-gray-500">Total Volunteers</span>
               </div>
            </div>

            {/* Rating */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
               <div className="flex items-center gap-1 mb-1">
                  <span className="text-3xl font-bold text-gray-900">4.8</span>
                  <span className="text-2xl">★</span>
               </div>
               <span className="text-xs text-gray-500">Average Rating</span>
            </div>

            {/* Collective Impact */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
               <h3 className="font-bold text-gray-900 mb-6">Your Collective Impact</h3>
               
               <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                     <span className="font-medium text-gray-900">Total Trash Collected</span>
                     <span className="text-gray-500">1,200 lbs</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                     <div className="w-[70%] h-full bg-green-500 rounded-full"></div>
                  </div>
               </div>

               <div>
                  <div className="flex justify-between text-sm mb-2">
                     <span className="font-medium text-gray-900">Total Volunteer Hours</span>
                     <span className="text-gray-500">450 hrs</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                     <div className="w-[50%] h-full bg-green-500 rounded-full"></div>
                  </div>
               </div>
            </div>

            {/* My Events List */}
            <div>
               <h3 className="font-bold text-gray-900 mb-4 mt-4">My Events</h3>
               
               <div className="flex bg-gray-200 p-1 rounded-xl mb-4">
                  <button className="flex-1 py-2 bg-white rounded-lg shadow-sm text-xs font-bold text-gray-900">Upcoming</button>
                  <button className="flex-1 py-2 text-xs font-bold text-gray-500">Past</button>
               </div>

               <div className="space-y-3">
                  <EventRow title="Lakeside Park Cleanup" date="Sat, Oct 26, 9:00 AM" />
                  <EventRow title="Coastal Restoration Day" date="Sat, Nov 9, 10:00 AM" />
               </div>
            </div>

            {/* Create Button */}
            <button onClick={() => navigate('/organizer/create-event')} className="w-full bg-green-800 text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-xl active:scale-[0.98] transition-transform mt-4">
               <Plus size={20} strokeWidth={3} /> Create New Event
            </button>
         </div>
      </div>
    </Layout>
  );
};

const EventRow = ({ title, date }: { title: string, date: string }) => (
   <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-100">
      <div className="flex items-center gap-4">
         <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-green-700">
            <Calendar size={20} />
         </div>
         <div>
            <h4 className="font-bold text-gray-900 text-sm">{title}</h4>
            <p className="text-xs text-gray-500">{date}</p>
         </div>
      </div>
      <ChevronRight size={20} className="text-gray-400" />
   </div>
);

export default OrganizerProfile;