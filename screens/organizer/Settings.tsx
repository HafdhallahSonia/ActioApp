import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { Bell, Lock, Globe, User, HelpCircle, ChevronRight, Moon, LogOut, ArrowLeft, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SettingRow = ({ icon: Icon, label, type = 'link', value = false, onClick }: any) => {
   const [enabled, setEnabled] = useState(value);
   
   return (
      <button 
         onClick={type === 'toggle' ? () => setEnabled(!enabled) : onClick}
         className="w-full flex items-center justify-between py-4 border-b border-gray-100 last:border-0"
      >
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600">
               <Icon size={20} />
            </div>
            <span className="font-semibold text-gray-900">{label}</span>
         </div>
         
         {type === 'toggle' ? (
            <div 
              className={`w-12 h-7 rounded-full transition-colors flex items-center p-1 ${enabled ? 'bg-green-500' : 'bg-gray-300'}`}
            >
               <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
            </div>
         ) : (
            <ChevronRight size={20} className="text-gray-400" />
         )}
      </button>
   );
};

const OrganizerSettings = () => {
  const navigate = useNavigate();

  return (
    <Layout isOrganizer>
       <div className="bg-white px-6 pt-12 pb-4 sticky top-0 z-10 shadow-sm flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Organizer Settings</h1>
       </div>

       <div className="px-6 py-4 space-y-6 pb-24">
          <section>
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Organization</h3>
             <div className="bg-white rounded-2xl p-4 shadow-sm">
                <SettingRow icon={Shield} label="Organization Profile" onClick={() => navigate('/organizer/settings/profile')} />
                <SettingRow icon={User} label="Team Members" onClick={() => navigate('/organizer/settings/team')} />
                <SettingRow icon={Lock} label="Event Permissions" onClick={() => navigate('/organizer/settings/permissions')} />
             </div>
          </section>

          <section>
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Account</h3>
             <div className="bg-white rounded-2xl p-4 shadow-sm">
                <SettingRow icon={User} label="Personal Information" onClick={() => navigate('/profile')} />
                <SettingRow icon={Lock} label="Security" />
                <SettingRow icon={Bell} label="Notifications" type="toggle" value={true} />
             </div>
          </section>

          <section>
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Support</h3>
             <div className="bg-white rounded-2xl p-4 shadow-sm">
                <SettingRow icon={HelpCircle} label="Organizer Help" />
             </div>
          </section>
          
          <button 
             onClick={() => navigate('/')} 
             className="w-full py-4 text-red-500 font-bold bg-red-50 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
             <LogOut size={20} /> Log Out
          </button>

          <p className="text-center text-xs text-gray-400">Organizer Version 2.1.0</p>
       </div>
    </Layout>
  );
};

export default OrganizerSettings;