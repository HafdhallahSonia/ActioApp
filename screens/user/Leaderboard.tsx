import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { CURRENT_USER } from '../../constants';
import { db } from '../../services/DatabaseService';
import { LeaderboardEntry } from '../../types';
import { Loader2 } from 'lucide-react';

const Leaderboard = () => {
  const [period, setPeriod] = useState('This Month');
  const [data, setData] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const entries = await db.getLeaderboard();
      setData(entries);
      setLoading(false);
    };
    loadData();
  }, []);

  const top3 = data.slice(0, 3);
  const rest = data.slice(3);

  // Reorder top3 for visual presentation: 2, 1, 3
  const podium = top3.length === 3 ? [top3[1], top3[0], top3[2]] : top3;

  return (
    <Layout>
       <div className="bg-white pt-12 pb-4 px-6 sticky top-0 z-10">
         <div className="flex items-center justify-center relative mb-6">
            <h1 className="text-xl font-bold">Leaderboard</h1>
         </div>
         <div className="flex p-1 bg-gray-100 rounded-xl">
           {['This Week', 'This Month', 'All Time'].map(p => (
             <button 
               key={p} 
               onClick={() => setPeriod(p)}
               className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                 period === p ? 'bg-green-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
               }`}
             >
               {p}
             </button>
           ))}
         </div>
       </div>

       <div className="px-6 pb-20">
         {loading ? (
             <div className="py-20 flex justify-center">
                 <Loader2 className="animate-spin text-green-500" size={32} />
             </div>
         ) : (
            <>
                {/* Podium */}
                {podium.length > 0 && (
                    <div className="flex justify-center items-end gap-4 mb-8 mt-4">
                        {podium.map((user, index) => {
                            // Logic handles reordering for display: if 3 items, they are [2nd, 1st, 3rd]
                            // The true rank comes from the user object
                            const isFirst = user.rank === 1;
                            const ringColor = isFirst ? 'border-yellow-400' : user.rank === 2 ? 'border-gray-300' : 'border-orange-300';
                            const badgeBg = isFirst ? 'bg-yellow-400' : user.rank === 2 ? 'bg-gray-300' : 'bg-orange-300';
                            
                            return (
                                <div key={user.userId} className="flex flex-col items-center">
                                    <div className="relative mb-2">
                                        <img src={user.avatar} className={`rounded-full object-cover border-4 ${ringColor} ${isFirst ? 'w-20 h-20' : 'w-16 h-16'}`} />
                                        <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full ${badgeBg} flex items-center justify-center text-white text-xs font-bold border-2 border-white`}>
                                            {user.rank}
                                        </div>
                                    </div>
                                    <p className="font-bold text-sm text-gray-900 mb-0.5">{user.name.split(' ')[0]}</p>
                                    <p className="text-xs text-green-600 font-semibold">{user.points.toLocaleString()}</p>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* List */}
                <div className="space-y-3">
                    {rest.map((user) => (
                    <div key={user.userId} className="bg-white p-3 rounded-xl flex items-center shadow-sm">
                        <span className="w-8 text-center font-bold text-gray-400 text-sm">{user.rank}</span>
                        <img src={user.avatar} className="w-10 h-10 rounded-full mx-3" />
                        <div className="flex-1">
                            <p className="font-bold text-sm text-gray-900">{user.name}</p>
                        </div>
                        <div className="flex items-center gap-1 text-green-600 text-sm font-bold bg-green-50 px-2 py-1 rounded-lg">
                            {user.points.toLocaleString()}
                        </div>
                    </div>
                    ))}
                </div>
            </>
         )}
       </div>

       {/* User Rank Sticky */}
       <div className="fixed bottom-16 left-0 right-0 max-w-md mx-auto bg-green-500 p-4 flex items-center justify-between text-white rounded-t-2xl shadow-lg z-40">
          <div className="flex items-center gap-4">
             <span className="font-bold">124</span>
             <img src={CURRENT_USER.avatar} className="w-10 h-10 rounded-full border-2 border-white" />
             <span className="font-bold">You</span>
          </div>
          <span className="font-bold bg-white/20 px-3 py-1 rounded-lg">{CURRENT_USER.points.toLocaleString()} pts</span>
       </div>
    </Layout>
  );
};

export default Leaderboard;