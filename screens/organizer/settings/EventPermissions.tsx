import React, { useState } from 'react';
import Layout from '../../../components/Layout';
import { ArrowLeft, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
   <button 
     onClick={onChange}
     className={`w-11 h-6 flex items-center rounded-full transition-colors ${enabled ? 'bg-green-500' : 'bg-gray-300'}`}
   >
     <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
   </button>
 );

const PermissionRow = ({ title, desc, enabled, onChange }: any) => (
   <div className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
      <div className="pr-4">
         <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
         <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
      </div>
      <Toggle enabled={enabled} onChange={onChange} />
   </div>
);

const EventPermissions = () => {
  const navigate = useNavigate();
  const [perms, setPerms] = useState({
     createEvents: true,
     publishEvents: false,
     editEvents: true,
     deleteEvents: false,
     manageVolunteers: true,
     scanTickets: true
  });

  const toggle = (key: keyof typeof perms) => {
     setPerms(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Layout isOrganizer>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Event Permissions</h1>
       </div>

       <div className="p-6 space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
             <p className="text-xs text-blue-700 leading-relaxed">
                <span className="font-bold">Note:</span> These settings apply to all team members with the "Editor" role. Admins always have full access.
             </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider py-4 border-b border-gray-100">Event Management</h3>
             <PermissionRow 
                title="Create New Events" 
                desc="Allow editors to draft new events."
                enabled={perms.createEvents} 
                onChange={() => toggle('createEvents')} 
             />
             <PermissionRow 
                title="Publish Events" 
                desc="Allow editors to make events public without approval."
                enabled={perms.publishEvents} 
                onChange={() => toggle('publishEvents')} 
             />
             <PermissionRow 
                title="Edit Details" 
                desc="Allow editors to modify event details."
                enabled={perms.editEvents} 
                onChange={() => toggle('editEvents')} 
             />
             <PermissionRow 
                title="Delete Events" 
                desc="Allow editors to permanently delete events."
                enabled={perms.deleteEvents} 
                onChange={() => toggle('deleteEvents')} 
             />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider py-4 border-b border-gray-100">Operations</h3>
             <PermissionRow 
                title="Manage Volunteers" 
                desc="View participant lists and contact info."
                enabled={perms.manageVolunteers} 
                onChange={() => toggle('manageVolunteers')} 
             />
             <PermissionRow 
                title="Scan Tickets" 
                desc="Access the QR scanner for check-ins."
                enabled={perms.scanTickets} 
                onChange={() => toggle('scanTickets')} 
             />
          </div>
       </div>
    </Layout>
  );
};

export default EventPermissions;