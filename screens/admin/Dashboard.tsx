import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import { Users, Calendar, Trash2, Clock, CheckCircle, BarChart, Settings, Award, DollarSign, Loader2 } from 'lucide-react';
import { Card } from '../../components/UIComponents';
import { useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const loadStats = async () => {
          const data = await db.getGlobalStats();
          setStats(data);
          setLoading(false);
      };
      loadStats();
  }, []);

  const actions = [
    { icon: Calendar, label: 'Manage Events', sub: 'Edit & view', path: '/admin/events' },
    { icon: Users, label: 'Manage Users', sub: 'View & update', path: '/admin/users' },
    { icon: CheckCircle, label: 'Approve Events', sub: 'Action required', badge: true, path: '/admin/events/approve' },
    { icon: DollarSign, label: 'Sponsorships', sub: 'Manage Partners', path: '/admin/sponsorships' },
    { icon: BarChart, label: 'View Reports', sub: 'Analytics', path: '/admin/reports' },
    { icon: Award, label: 'Manage Badges', sub: 'Create new', path: '/admin/badges' },
    { icon: Settings, label: 'Settings', sub: 'Configure app', path: '/admin/settings' },
  ];

  return (
    <Layout isAdmin>
      <div className="px-6 pt-12 pb-24">
        <div className="flex justify-between items-center mb-8">
           <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
           <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
             <img src="https://picsum.photos/id/64/100/100" />
           </div>
        </div>

        {loading ? (
            <div className="flex justify-center py-10">
                <Loader2 className="animate-spin text-green-500" size={32} />
            </div>
        ) : (
            <div className="grid grid-cols-2 gap-4 mb-8">
                <Card className="flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                        <Calendar size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-medium">Total Events</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalEvents}</p>
                    </div>
                </Card>
                <Card className="flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                        <Users size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-medium">Total Users</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                    </div>
                </Card>
                <Card className="flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                        <Trash2 size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-medium">Trash Collected</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.trashCollected}kg</p>
                    </div>
                </Card>
                <Card className="flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                        <Clock size={20} />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-medium">Vol. Hours</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.volunteerHours}</p>
                    </div>
                </Card>
            </div>
        )}

        <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4">
           {actions.map((a, i) => (
             <Card 
                key={i} 
                className="flex flex-col gap-2 relative cursor-pointer active:scale-95 transition-transform"
                onClick={() => navigate(a.path)}
             >
                {a.badge && (
                  <div className="absolute top-3 right-3 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    !
                  </div>
                )}
                <div className="text-blue-500 mb-1">
                  <a.icon size={24} />
                </div>
                <div>
                   <h4 className="font-bold text-gray-900 text-sm">{a.label}</h4>
                   <p className="text-xs text-gray-500">{a.sub}</p>
                </div>
             </Card>
           ))}
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;