import React from 'react';
import Layout from '../../../components/Layout';
import { ArrowLeft, UserPlus, MoreVertical, Shield, Trash2, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TeamMembers = () => {
  const navigate = useNavigate();

  const members = [
    { id: 1, name: 'Alex Chen', role: 'Owner', email: 'alex@greenwarriors.org', avatar: 'https://picsum.photos/id/64/100/100', isMe: true },
    { id: 2, name: 'Sarah Miller', role: 'Admin', email: 'sarah@greenwarriors.org', avatar: 'https://picsum.photos/id/65/100/100', isMe: false },
    { id: 3, name: 'David Kim', role: 'Editor', email: 'david@greenwarriors.org', avatar: 'https://picsum.photos/id/61/100/100', isMe: false },
  ];

  return (
    <Layout isOrganizer>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
             <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
             </button>
             <h1 className="text-xl font-bold text-gray-900">Team Members</h1>
          </div>
          <button className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center shadow-md shadow-green-200 active:scale-95 transition-transform">
             <UserPlus size={20} />
          </button>
       </div>

       <div className="p-6 space-y-4">
          <p className="text-sm text-gray-500 mb-2">Manage who can access your organization dashboard.</p>

          {members.map(member => (
             <div key={member.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <img src={member.avatar} className="w-12 h-12 rounded-full object-cover" />
                
                <div className="flex-1">
                   <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900">{member.name}</h3>
                      {member.role === 'Owner' && <Shield size={14} className="text-yellow-500 fill-current" />}
                   </div>
                   <p className="text-xs text-gray-500">{member.email}</p>
                </div>

                <div className="flex items-center gap-2">
                   <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                      member.role === 'Owner' ? 'bg-yellow-100 text-yellow-700' :
                      member.role === 'Admin' ? 'bg-purple-100 text-purple-700' :
                      'bg-gray-100 text-gray-600'
                   }`}>
                      {member.role}
                   </span>
                   
                   {!member.isMe && (
                      <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
                         <Trash2 size={18} />
                      </button>
                   )}
                </div>
             </div>
          ))}

          <div className="border-t border-gray-100 pt-6 mt-4">
             <h3 className="font-bold text-gray-900 mb-4">Pending Invites</h3>
             <div className="bg-gray-50 p-4 rounded-2xl flex items-center justify-between border border-gray-200 border-dashed">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 border border-gray-200">
                      <Mail size={18} />
                   </div>
                   <div>
                      <p className="text-sm font-bold text-gray-700">emma.w@example.com</p>
                      <p className="text-xs text-gray-400">Invited 2 days ago</p>
                   </div>
                </div>
                <button className="text-xs font-bold text-red-500">Revoke</button>
             </div>
          </div>
       </div>
    </Layout>
  );
};

export default TeamMembers;