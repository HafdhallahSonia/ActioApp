import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { Search, ChevronLeft, MoreVertical, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { User } from '../../types';

const AdminUsers = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
        setLoading(true);
        const data = await db.getAllUsers();
        setUsers(data);
        setLoading(false);
    };
    fetchUsers();
  }, []);

  // Filter Logic
  const filteredUsers = users.filter(user => {
    // Map internal roles to Tab names if needed, or simple string match
    const matchesTab = 
      activeTab === 'All' ? true :
      activeTab === 'Users' ? user.role === 'user' :
      activeTab === 'Organizers' ? user.role === 'organizer' :
      activeTab === 'Admins' ? user.role === 'admin' : true;

    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <Layout isAdmin>
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-2 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-6 relative">
           <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full text-gray-800">
              <ChevronLeft size={24} strokeWidth={2.5} />
           </button>
           <h1 className="text-xl font-bold text-gray-900 absolute left-1/2 -translate-x-1/2">Manage Users</h1>
           <div className="w-10"></div>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by Name or Email" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-green-50/50 border border-transparent focus:bg-white focus:border-green-500 rounded-2xl py-3.5 pl-11 pr-4 text-gray-700 placeholder-gray-500 focus:outline-none transition-all"
          />
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
           {['All', 'Users', 'Organizers', 'Admins'].map(tab => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`px-5 py-2 rounded-full text-sm font-bold shrink-0 transition-colors ${
                 activeTab === tab 
                   ? 'bg-green-500 text-white shadow-md shadow-green-200' 
                   : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
               }`}
             >
               {tab}
             </button>
           ))}
        </div>
      </div>

      {/* User List */}
      <div className="px-6 py-4 space-y-4 pb-24 bg-gray-50 min-h-[calc(100vh-220px)]">
        {loading ? (
             <div className="flex justify-center py-10">
                 <Loader2 className="animate-spin text-green-500" size={32} />
             </div>
        ) : filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
            <div key={user.id} className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
                <img src={user.avatar} className="w-14 h-14 rounded-full object-cover border border-gray-100" alt={user.name} />
                
                <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-gray-900 truncate text-base">{user.name}</h3>
                    
                    {/* Role/Status Badges */}
                    {user.role === 'organizer' ? (
                        <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-md">Organizer</span>
                    ) : user.role === 'admin' ? (
                        <span className="bg-purple-100 text-purple-600 text-[10px] font-bold px-2 py-0.5 rounded-md">Admin</span>
                    ) : user.role === 'sponsor' ? (
                        <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded-md">Sponsor</span>
                    ) : null}
                </div>
                
                <p className="text-sm text-green-700/70 font-medium truncate">{user.email}</p>
                </div>

                <button className="p-2 text-gray-400 hover:bg-gray-50 hover:text-gray-600 rounded-full transition-colors">
                <MoreVertical size={20} />
                </button>
            </div>
            ))
        ) : (
            <div className="text-center py-10 text-gray-400">
                <p>No users found.</p>
            </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminUsers;