import React from 'react';
import Layout from '../../components/Layout';
import { Users, Calendar, CheckCircle, MessageSquare, HelpCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/UIComponents';

const ExportRow = ({ icon: Icon, label }: { icon: any, label: string }) => (
    <div className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-600">
                <Icon size={20} />
            </div>
            <span className="font-semibold text-gray-900 text-sm">{label}</span>
        </div>
        <button className="text-green-500 font-bold text-xs hover:text-green-600 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors">
            Export CSV
        </button>
    </div>
);

const TopEventRow = ({ rank, title, waste }: { rank: number, title: string, waste: string }) => (
    <div className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
        <div className="flex items-center gap-4">
            <span className={`w-6 text-center font-bold ${rank === 1 ? 'text-yellow-500' : rank === 2 ? 'text-gray-400' : rank === 3 ? 'text-orange-400' : 'text-gray-300'}`}>
                {rank}
            </span>
            <div>
                <h4 className="font-bold text-gray-900 text-sm">{title}</h4>
                <p className="text-xs text-gray-400">{waste}</p>
            </div>
        </div>
        <ChevronRight size={18} className="text-gray-300" />
    </div>
);

const AdminReports = () => {
  const navigate = useNavigate();

  return (
    <Layout isAdmin>
      <div className="bg-white min-h-screen pb-24">
        {/* Header */}
        <div className="px-6 pt-12 pb-4 flex items-center justify-between bg-white sticky top-0 z-10">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-800 hover:bg-gray-100 rounded-full">
                <ChevronLeft size={24} />
            </button>
            <h1 className="text-xl font-bold text-gray-900">Reports</h1>
            <button className="p-2 -mr-2 text-gray-400 hover:bg-gray-100 rounded-full">
                <HelpCircle size={24} />
            </button>
        </div>

        <div className="px-6 space-y-8">
            {/* Data Exports Section */}
            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">Data Exports</h2>
                <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
                    <ExportRow icon={Users} label="Users Data" />
                    <ExportRow icon={Calendar} label="Events Data" />
                    <ExportRow icon={CheckCircle} label="Participation Data" />
                    <ExportRow icon={MessageSquare} label="Comments Data" />
                </div>
            </div>

            {/* Monthly Summary Section */}
            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">November Summary</h2>
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-sm font-medium mb-6">This Month's Impact</p>
                    
                    <div className="flex justify-between items-end mb-8">
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900 mb-1">1,245</p>
                            <p className="text-xs text-gray-500">Volunteers</p>
                        </div>
                        <div className="text-center border-l border-r border-gray-100 px-8">
                            <p className="text-2xl font-bold text-gray-900 mb-1">82</p>
                            <p className="text-xs text-gray-500">Events</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-bold text-gray-900 mb-1">5.3T</p>
                            <p className="text-xs text-gray-500">Waste Collected</p>
                        </div>
                    </div>

                    <Button className="w-full" onClick={() => navigate('/admin/reports/full')}>
                        View Full Report
                    </Button>
                </div>
            </div>

            {/* Top Performing Events */}
            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">Top Performing Events</h2>
                <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100">
                    <TopEventRow rank={1} title="Coastal Cleanup Challenge" waste="1.8T Waste Collected" />
                    <TopEventRow rank={2} title="Park Restoration Project" waste="1.2T Waste Collected" />
                    <TopEventRow rank={3} title="River Refresh Initiative" waste="980kg Waste Collected" />
                </div>
            </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminReports;