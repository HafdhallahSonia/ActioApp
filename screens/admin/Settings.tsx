import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { Bell, Lock, Globe, MessageSquare, Database, LogOut, ChevronRight } from 'lucide-react';
import { Button } from '../../components/UIComponents';
import { useNavigate } from 'react-router-dom';

const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
  <button 
    onClick={onChange}
    className={`w-11 h-6 flex items-center rounded-full transition-colors ${enabled ? 'bg-green-500' : 'bg-gray-300'}`}
  >
    <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
  </button>
);

const SettingItem = ({ icon: Icon, label, sub, type = 'arrow', value, onChange }: any) => (
  <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-600">
        <Icon size={20} />
      </div>
      <div>
        <p className="font-semibold text-gray-900 text-sm">{label}</p>
        {sub && <p className="text-xs text-gray-500">{sub}</p>}
      </div>
    </div>
    {type === 'toggle' ? (
      <Toggle enabled={value} onChange={onChange} />
    ) : (
      <ChevronRight size={20} className="text-gray-400" />
    )}
  </div>
);

const AdminSettings = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    registrations: true,
    notifications: true,
    maintenance: false
  });

  const toggle = (key: keyof typeof settings) => setSettings(p => ({ ...p, [key]: !p[key] }));

  return (
    <Layout isAdmin>
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

        <div className="space-y-6">
          <section>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">General</h3>
            <div className="space-y-2">
               <SettingItem 
                 icon={Globe} 
                 label="Allow New Registrations" 
                 sub="Pause signups temporarily"
                 type="toggle" 
                 value={settings.registrations} 
                 onChange={() => toggle('registrations')} 
               />
               <SettingItem 
                 icon={Bell} 
                 label="Push Notifications" 
                 sub="System-wide alerts"
                 type="toggle" 
                 value={settings.notifications} 
                 onChange={() => toggle('notifications')} 
               />
               <SettingItem 
                 icon={Lock} 
                 label="Maintenance Mode" 
                 sub="Only admins can access"
                 type="toggle" 
                 value={settings.maintenance} 
                 onChange={() => toggle('maintenance')} 
               />
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Data & System</h3>
            <div className="space-y-2">
               <SettingItem icon={MessageSquare} label="Announcement Banner" />
               <SettingItem icon={Database} label="Export Data" />
            </div>
          </section>

          <Button 
            variant="outline" 
            className="border-red-200 text-red-500 bg-red-50 hover:bg-red-100 mt-4 gap-2"
            onClick={() => navigate('/')}
          >
             <LogOut size={18} /> Logout Admin
          </Button>

          <p className="text-center text-xs text-gray-400 mt-4">Version 1.0.2 (Build 2024.10.26)</p>
        </div>
      </div>
    </Layout>
  );
};

export default AdminSettings;