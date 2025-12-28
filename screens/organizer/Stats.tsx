import React from 'react';
import { ArrowLeft, Users, Recycle, Clock, Award, Share2, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/UIComponents';

const StatBox = ({ icon: Icon, value, label, unit = '' }: any) => (
   <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-start h-full">
      <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center mb-3">
         <Icon size={18} />
      </div>
      <h3 className="text-2xl font-bold text-gray-900">{value} <span className="text-sm text-gray-500 font-normal">{unit}</span></h3>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
   </div>
);

const OrganizerStats = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
       <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
             <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
             </button>
             <h1 className="text-xl font-bold text-gray-900">Riverfront Park Cleanup</h1>
          </div>
       </div>

       <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
             <StatBox icon={Users} value="128" label="Total Volunteers" />
             <StatBox icon={Recycle} value="250" unit="kg" label="Trash Collected" />
             <StatBox icon={Clock} value="384" label="Volunteer Hours" />
             <StatBox icon={Award} value="1,280" label="Points Awarded" />
          </div>

          {/* Performance Snapshot */}
          <div>
             <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Snapshot</h2>
             
             <button className="w-full bg-green-100 text-green-700 py-3 px-4 rounded-xl flex items-center justify-between font-semibold text-sm mb-6">
                <span>Compare: All Past Events</span>
                <ChevronDown size={18} />
             </button>

             <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-1">Comparison with Past Events</h3>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">250 <span className="text-lg text-gray-500 font-normal">kg</span></h2>
                <p className="text-sm text-gray-500 mb-8">This Event <span className="text-green-500 font-bold ml-2">↑ 15%</span></p>

                <div className="flex items-end justify-center gap-8 h-48 px-8">
                   <div className="flex flex-col items-center gap-3 w-full">
                      <div className="w-full bg-green-200 rounded-t-2xl h-32 relative"></div>
                      <span className="text-xs font-semibold text-gray-500">This Event</span>
                   </div>
                   <div className="flex flex-col items-center gap-3 w-full">
                      <div className="w-full bg-green-100/50 rounded-t-2xl h-48 relative"></div>
                      <span className="text-xs font-semibold text-gray-500">Avg. Past Events</span>
                   </div>
                </div>
             </div>
          </div>

          <Button className="gap-2 mt-4" onClick={() => {}}>
             <Share2 size={20} /> Share Success
          </Button>
       </div>
    </div>
  );
};

export default OrganizerStats;