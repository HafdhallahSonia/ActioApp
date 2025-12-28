import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { Search, Plus, Edit2, Trash2, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { Badge } from '../../types';

const AdminBadges = () => {
  const navigate = useNavigate();
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const load = async () => {
          const data = await db.getBadges();
          setBadges(data);
          setLoading(false);
      };
      load();
  }, []);

  return (
    <Layout isAdmin>
      <div className="bg-white px-6 pt-12 pb-4 sticky top-0 z-10 shadow-sm">
        <div className="flex justify-between items-center mb-4">
           <h1 className="text-2xl font-bold text-gray-900">Manage Badges</h1>
           <button 
             onClick={() => navigate('/admin/badges/create')}
             className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg active:scale-90 transition-transform"
           >
              <Plus size={24} />
           </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="Search badges..." 
            className="w-full bg-gray-100 rounded-xl py-3 pl-11 pr-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500/50"
          />
        </div>
      </div>

      <div className="p-6 grid grid-cols-2 gap-4 pb-24">
         {loading ? (
             <div className="col-span-2 flex justify-center py-10"><Loader2 className="animate-spin text-green-500" /></div>
         ) : (
             badges.map((badge) => (
                <div key={badge.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center relative group">
                   <div className="w-16 h-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-3xl mb-3">
                      {badge.icon}
                   </div>
                   <h3 className="font-bold text-gray-900 text-sm">{badge.name}</h3>
                   <p className="text-xs text-gray-500 mt-1">{badge.description}</p>
                   
                   {/* Actions Overlay */}
                   <div className="absolute inset-0 bg-white/90 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 rounded-2xl">
                      <button 
                        onClick={() => navigate(`/admin/badges/edit/${badge.id}`)}
                        className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"
                      >
                         <Edit2 size={16} />
                      </button>
                      <button className="p-2 bg-red-50 rounded-full text-red-500 hover:bg-red-100">
                         <Trash2 size={16} />
                      </button>
                   </div>
                </div>
             ))
         )}
         
         {/* Add New Placeholder Card */}
         {!loading && (
             <button 
               onClick={() => navigate('/admin/badges/create')}
               className="border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center p-4 min-h-[160px] text-gray-400 hover:border-green-400 hover:text-green-500 transition-colors"
             >
                <Plus size={32} className="mb-2" />
                <span className="text-xs font-bold">Create New</span>
             </button>
         )}
      </div>
    </Layout>
  );
};

export default AdminBadges;