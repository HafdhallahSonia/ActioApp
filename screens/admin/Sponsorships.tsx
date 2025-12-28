import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { ArrowLeft, Search, CheckCircle, Clock, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';

const AdminSponsorships = () => {
  const navigate = useNavigate();
  const [sponsorships, setSponsorships] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const load = async () => {
          const data = await db.getSponsorships();
          setSponsorships(data);
          setLoading(false);
      };
      load();
  }, []);

  return (
    <Layout isAdmin>
      <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-800 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Manage Sponsorships</h1>
      </div>

      <div className="p-6 pb-24 space-y-4">
        <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
            type="text" 
            placeholder="Search partners..." 
            className="w-full bg-gray-100 rounded-xl py-3 pl-11 pr-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500/50"
            />
        </div>

        {loading ? (
            <div className="flex justify-center py-10"><Loader2 className="animate-spin text-green-500" /></div>
        ) : sponsorships.length > 0 ? (
            sponsorships.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                    <div>
                        <h3 className="font-bold text-gray-900">{item.sponsorName}</h3>
                        <p className="text-xs text-gray-500">{item.type} • {item.targetName}</p>
                        <p className="text-xs font-bold text-green-600 mt-1">{item.amount} TND</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${item.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {item.status === 'Active' ? <CheckCircle size={12} /> : <Clock size={12} />}
                        {item.status}
                    </div>
                </div>
            ))
        ) : (
            <p className="text-center text-gray-400 py-4">No sponsorships recorded yet.</p>
        )}
      </div>
    </Layout>
  );
};

export default AdminSponsorships;