import React from 'react';
import Layout from '../../components/Layout';
import { User, Bell, CreditCard, Shield, HelpCircle, LogOut, ChevronRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SettingRow = ({ icon: Icon, label, onClick }: any) => (
  <button onClick={onClick} className="w-full flex items-center justify-between p-4 bg-white border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
     <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600">
           <Icon size={20} />
        </div>
        <span className="font-semibold text-gray-900">{label}</span>
     </div>
     <ChevronRight size={20} className="text-gray-400" />
  </button>
);

const SponsorSettings = () => {
  const navigate = useNavigate();

  return (
    <Layout isSponsor>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Settings</h1>
       </div>

       <div className="p-6 pb-24 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
             <SettingRow icon={User} label="Brand Profile" onClick={() => {}} />
             <SettingRow icon={CreditCard} label="Payment Methods" onClick={() => {}} />
             <SettingRow icon={Bell} label="Notifications" onClick={() => {}} />
             <SettingRow icon={Shield} label="Security & Privacy" onClick={() => {}} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
             <SettingRow icon={HelpCircle} label="Help & Support" onClick={() => {}} />
          </div>

          <button 
             onClick={() => navigate('/')} 
             className="w-full py-4 text-red-500 font-bold bg-white border border-red-100 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-sm"
          >
             <LogOut size={20} /> Sign Out
          </button>
       </div>
    </Layout>
  );
};

export default SponsorSettings;