import React from 'react';
import Layout from '../../components/Layout';
import { Settings, History, Users, Award, ChevronRight, Globe, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MenuRow = ({ icon: Icon, label, sub, onClick }: any) => (
  <button onClick={onClick} className="w-full bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group active:scale-[0.98] transition-all">
     <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-gray-600 group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
           <Icon size={24} />
        </div>
        <div className="text-left">
           <h3 className="font-bold text-gray-900 text-sm">{label}</h3>
           {sub && <p className="text-xs text-gray-500">{sub}</p>}
        </div>
     </div>
     <ChevronRight size={20} className="text-gray-300" />
  </button>
);

const SponsorProfile = () => {
  const navigate = useNavigate();

  return (
    <Layout isSponsor>
       <div className="bg-gray-50 min-h-screen pb-24">
          {/* Header */}
          <div className="bg-white px-6 pt-12 pb-8 rounded-b-[2.5rem] shadow-sm mb-6">
             <div className="flex justify-between items-start mb-6">
                <h1 className="text-xl font-bold text-gray-900">Profile</h1>
                <button onClick={() => navigate('/sponsor/settings')} className="p-2 -mr-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full">
                   <Settings size={24} />
                </button>
             </div>

             <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-blue-900 rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-blue-200 mb-4">
                   TC
                </div>
                <div className="flex items-center gap-2 mb-1">
                   <h2 className="text-2xl font-bold text-gray-900">TechCorp</h2>
                   <ShieldCheck size={20} className="text-green-500" />
                </div>
                <a href="#" className="text-sm text-blue-600 font-medium flex items-center gap-1 mb-6">
                   techcorp.com <Globe size={14} />
                </a>

                <div className="flex gap-4 w-full">
                   <div className="flex-1 bg-gray-50 rounded-2xl p-4 text-center border border-gray-100">
                      <p className="text-2xl font-bold text-gray-900">12</p>
                      <p className="text-xs text-gray-500 font-bold uppercase">Sponsorships</p>
                   </div>
                   <div className="flex-1 bg-gray-50 rounded-2xl p-4 text-center border border-gray-100">
                      <p className="text-2xl font-bold text-gray-900">$5k</p>
                      <p className="text-xs text-gray-500 font-bold uppercase">Contributed</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="px-6 space-y-3">
             <h3 className="font-bold text-gray-900 ml-1">Management</h3>
             
             <MenuRow 
                icon={History} 
                label="Sponsorship History" 
                sub="View past payments & invoices" 
                onClick={() => navigate('/sponsor/history')}
             />
             
             <MenuRow 
                icon={Users} 
                label="Team Members" 
                sub="Manage employee access" 
                onClick={() => navigate('/sponsor/team')}
             />
             
             <MenuRow 
                icon={Award} 
                label="Impact Certificates" 
                sub="Download verified reports" 
                onClick={() => navigate('/sponsor/certificates')}
             />
          </div>
       </div>
    </Layout>
  );
};

export default SponsorProfile;