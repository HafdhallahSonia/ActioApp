import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { Bell, Users, Trophy, Globe, Shield, FileText, Info, Star, HelpCircle, ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Toggle = ({ isOn, onToggle }: { isOn: boolean; onToggle: () => void }) => (
  <button 
    onClick={onToggle}
    className={`w-12 h-7 rounded-full transition-colors relative ${isOn ? 'bg-green-500' : 'bg-gray-200'}`}
  >
    <div className={`w-6 h-6 bg-white rounded-full shadow-md absolute top-0.5 transition-transform duration-200 ${isOn ? 'left-[22px]' : 'left-0.5'}`} />
  </button>
);

const SettingItem = ({ icon: Icon, label, value, type = 'arrow', onClick, color = 'bg-green-50 text-green-600' }: any) => {
  return (
    <div 
      onClick={type === 'arrow' ? onClick : undefined}
      className={`flex items-center justify-between p-4 bg-white ${type === 'arrow' ? 'cursor-pointer active:bg-gray-50' : ''}`}
    >
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}`}>
          <Icon size={20} />
        </div>
        <span className="font-semibold text-gray-900">{label}</span>
      </div>
      
      {type === 'toggle' ? (
        <Toggle isOn={value} onToggle={onClick} />
      ) : (
        <div className="flex items-center gap-2">
          {value && <span className="text-gray-500 text-sm">{value}</span>}
          <ChevronRight size={20} className="text-gray-400" />
        </div>
      )}
    </div>
  );
};

const SectionHeader = ({ title }: { title: string }) => (
  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 mt-6 px-4">{title}</h3>
);

const UserSettings = () => {
  const navigate = useNavigate();
  const [toggles, setToggles] = useState({
    newEvents: true,
    community: true,
    milestones: false,
  });

  const handleToggle = (key: keyof typeof toggles) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
         <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full text-gray-800">
            <ChevronLeft size={24} strokeWidth={2.5} />
         </button>
         <h1 className="text-xl font-bold text-gray-900">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        
        {/* Notifications Section */}
        <SectionHeader title="Notifications" />
        <div className="bg-white mx-4 rounded-2xl overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-100">
           <SettingItem 
              icon={Bell} 
              label="New Event Alerts" 
              type="toggle" 
              value={toggles.newEvents} 
              onClick={() => handleToggle('newEvents')}
           />
           <SettingItem 
              icon={Users} 
              label="Community Updates" 
              type="toggle" 
              value={toggles.community} 
              onClick={() => handleToggle('community')} 
           />
           <SettingItem 
              icon={Trophy} 
              label="Milestone Reminders" 
              type="toggle" 
              value={toggles.milestones} 
              onClick={() => handleToggle('milestones')} 
           />
        </div>

        {/* General Section */}
        <SectionHeader title="General" />
        <div className="bg-white mx-4 rounded-2xl overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-100">
           <SettingItem 
              icon={Globe} 
              label="Language" 
              value="English"
              onClick={() => {}} 
           />
           <SettingItem 
              icon={Shield} 
              label="Privacy Policy" 
              onClick={() => navigate('/info/privacy')} 
           />
           <SettingItem 
              icon={FileText} 
              label="Terms of Service" 
              onClick={() => navigate('/info/terms')} 
           />
        </div>

        {/* About Section */}
        <SectionHeader title="About" />
        <div className="bg-white mx-4 rounded-2xl overflow-hidden shadow-sm border border-gray-100 divide-y divide-gray-100">
           <SettingItem 
              icon={Info} 
              label="About Actio" 
              onClick={() => navigate('/info/about')} 
           />
           <SettingItem 
              icon={Star} 
              label="Rate Our App" 
              onClick={() => alert('Thank you for rating!')} 
           />
           <SettingItem 
              icon={HelpCircle} 
              label="Help & Feedback" 
              onClick={() => navigate('/info/help')} 
           />
        </div>

        {/* Logout Button */}
        <div className="mx-4 mt-6">
           <button 
             onClick={() => navigate('/')} 
             className="w-full bg-red-50 text-red-500 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform border border-red-100 shadow-sm"
           >
             <LogOut size={20} /> Log Out
           </button>
        </div>

        <div className="text-center mt-8 mb-4">
           <p className="text-xs text-gray-400">Version 1.0.2</p>
           <p className="text-xs text-gray-400 flex items-center justify-center gap-1 mt-1">
             Made with <span className="text-red-400">❤</span> by Eco Warriors
           </p>
        </div>

      </div>
    </div>
  );
};

export default UserSettings;