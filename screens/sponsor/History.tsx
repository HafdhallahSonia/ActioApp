import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { ArrowLeft, Download, CheckCircle, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';

const SponsorHistory = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const load = async () => {
          const user = db.getCurrentUser();
          if (user) {
              const data = await db.getSponsorshipsBySponsor(user.id);
              setHistory(data);
          }
          setLoading(false);
      };
      load();
  }, []);

  return (
    <Layout isSponsor>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Sponsorship History</h1>
       </div>

       <div className="p-6 space-y-4 pb-24">
          {loading ? (
              <div className="flex justify-center pt-10"><Loader2 className="animate-spin text-green-500" /></div>
          ) : history.length === 0 ? (
              <div className="text-center text-gray-400 py-10">No sponsorships yet. Start contributing!</div>
          ) : (
              history.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-bold text-gray-900 text-sm">{item.targetName}</h3>
                        <p className="text-xs text-gray-500">{item.type} • {item.date}</p>
                    </div>
                    <span className="font-bold text-green-600">{item.amount} TND</span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50 mt-2">
                    <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 px-2 py-1 rounded-md font-bold">
                        <CheckCircle size={12} /> {item.status}
                    </div>
                    <button className="text-xs text-blue-600 font-bold flex items-center gap-1">
                        <Download size={12} /> Invoice
                    </button>
                    </div>
                </div>
              ))
          )}
       </div>
    </Layout>
  );
};

export default SponsorHistory;