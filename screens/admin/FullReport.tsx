import React from 'react';
import Layout from '../../components/Layout';
import { ArrowLeft, Download, Printer, BarChart2, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/UIComponents';

const FullReport = () => {
  const navigate = useNavigate();

  return (
    <Layout isAdmin>
      <div className="bg-white min-h-screen pb-24">
        {/* Header */}
        <div className="px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 bg-white z-10 shadow-sm">
           <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
              <ArrowLeft size={24} />
           </button>
           <h1 className="text-xl font-bold text-gray-900">Full Impact Report</h1>
        </div>

        <div className="px-6 py-6 space-y-6">
           {/* Date Range Picker Mock */}
           <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <div>
                 <p className="text-xs text-gray-500 font-bold uppercase mb-1">Date Range</p>
                 <p className="font-semibold text-gray-900 text-sm">Nov 1 - Nov 30, 2024</p>
              </div>
              <button className="text-green-600 text-sm font-bold">Change</button>
           </div>

           {/* Charts Grid */}
           <div className="grid grid-cols-1 gap-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                 <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><BarChart2 size={18} /></div>
                    <h3 className="font-bold text-gray-900">Waste Collection</h3>
                 </div>
                 {/* Mock Bar Chart Representation */}
                 <div className="flex items-end justify-between h-40 gap-2 px-2">
                    {[40, 65, 30, 80, 55, 90, 45].map((h, i) => (
                       <div key={i} className="w-full bg-blue-100 rounded-t-lg relative group">
                          <div style={{ height: `${h}%` }} className="absolute bottom-0 w-full bg-blue-500 rounded-t-lg transition-all group-hover:bg-blue-600"></div>
                       </div>
                    ))}
                 </div>
                 <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                 </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                 <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 bg-green-50 text-green-600 rounded-lg"><TrendingUp size={18} /></div>
                    <h3 className="font-bold text-gray-900">Volunteer Growth</h3>
                 </div>
                 <div className="flex items-end h-32 relative">
                    <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                       <path d="M0 40 L10 35 L20 38 L30 25 L40 28 L50 15 L60 20 L70 10 L80 12 L90 5 L100 0" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                       <path d="M0 40 L10 35 L20 38 L30 25 L40 28 L50 15 L60 20 L70 10 L80 12 L90 5 L100 0 V40 H0Z" fill="url(#gradient)" opacity="0.2" />
                       <defs>
                          <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="0%" stopColor="#22c55e" />
                             <stop offset="100%" stopColor="#ffffff" />
                          </linearGradient>
                       </defs>
                    </svg>
                 </div>
                 <div className="flex justify-between items-center mt-4">
                    <div>
                       <p className="text-2xl font-bold text-gray-900">1,245</p>
                       <p className="text-xs text-gray-500">Active Volunteers</p>
                    </div>
                    <div className="text-right">
                       <p className="text-green-600 font-bold text-sm">+12.5%</p>
                       <p className="text-xs text-gray-500">vs last month</p>
                    </div>
                 </div>
              </div>
           </div>
           
           {/* Detailed Table Mock */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-100">
                    <h3 className="font-bold text-gray-900 text-sm">Top Contributors</h3>
                </div>
                <div className="p-4 space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">#{i}</div>
                                <span className="text-sm font-medium text-gray-700">Volunteer Name</span>
                            </div>
                            <span className="text-sm font-bold text-green-600">420 pts</span>
                        </div>
                    ))}
                </div>
            </div>

           {/* Export Actions */}
           <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 max-w-md mx-auto flex gap-3 z-20">
              <Button variant="outline" className="flex-1 gap-2 border-gray-200 text-gray-700">
                 <Printer size={18} /> Print
              </Button>
              <Button className="flex-1 gap-2">
                 <Download size={18} /> Download PDF
              </Button>
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default FullReport;