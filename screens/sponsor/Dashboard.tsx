import React from 'react';
import Layout from '../../components/Layout';
import { DollarSign, Users, Trash2, ShieldCheck, Heart, Briefcase, ChevronRight, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/UIComponents';

const ImpactCard = ({ icon: Icon, value, label, subtext, color = 'green' }: any) => (
  <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-32 relative overflow-hidden">
     <div className={`absolute top-0 right-0 p-2 opacity-10 text-${color}-600`}>
        <Icon size={60} />
     </div>
     <div className={`w-10 h-10 rounded-full bg-${color}-50 flex items-center justify-center text-${color}-600 mb-2`}>
        <Icon size={20} />
     </div>
     <div>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</p>
        {subtext && <p className="text-[10px] text-green-600 font-medium mt-1">{subtext}</p>}
     </div>
  </div>
);

const SponsorDashboard = () => {
  const navigate = useNavigate();

  return (
    <Layout isSponsor>
      <div className="px-6 pt-12 pb-24">
         {/* Header */}
         <div className="flex justify-between items-center mb-6">
            <div>
               <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-0.5 rounded-full w-fit mb-2">
                  <ShieldCheck size={12} fill="currentColor" />
                  <span className="text-[10px] font-bold uppercase tracking-wide">Verified Impact Partner</span>
               </div>
               <h1 className="text-2xl font-bold text-gray-900">TechCorp CSR</h1>
               <p className="text-gray-500 text-sm">Making a difference since 2023</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-900 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
               TC
            </div>
         </div>

         {/* CSR Impact Grid */}
         <div className="grid grid-cols-2 gap-3 mb-6">
            <ImpactCard icon={DollarSign} value="$5,000" label="Sponsored" subtext="across 5 events" color="blue" />
            <ImpactCard icon={Users} value="200" label="Volunteers" subtext="Supported" color="green" />
            <ImpactCard icon={Trash2} value="1.5T" label="Waste Collected" color="orange" />
            <ImpactCard icon={Briefcase} value="45" label="Employees" subtext="Active participants" color="purple" />
         </div>

         {/* CSR Performance Graph Mock */}
         <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm mb-6">
            <div className="flex justify-between items-center mb-4">
               <h3 className="font-bold text-gray-900">CSR Impact Growth</h3>
               <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">+24% YoY</span>
            </div>
            <div className="h-40 flex items-end justify-between gap-2 px-2">
               {[30, 45, 35, 60, 50, 75, 65, 90].map((h, i) => (
                  <div key={i} className="w-full bg-blue-50 rounded-t-lg relative group">
                     <div style={{ height: `${h}%` }} className="absolute bottom-0 w-full bg-blue-600 rounded-t-lg transition-all group-hover:bg-blue-700"></div>
                  </div>
               ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400 font-medium">
               <span>Jan</span>
               <span>Mar</span>
               <span>May</span>
               <span>Jul</span>
            </div>
         </div>

         {/* Quick Actions */}
         <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
         <div className="space-y-3">
            <Card onClick={() => navigate('/sponsor/sponsorships')} className="flex items-center justify-between p-4">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center text-pink-600">
                     <Heart size={24} />
                  </div>
                  <div>
                     <h4 className="font-bold text-gray-900 text-sm">Sponsor New Event</h4>
                     <p className="text-xs text-gray-500">Find upcoming events</p>
                  </div>
               </div>
               <ChevronRight size={20} className="text-gray-300" />
            </Card>

            <Card onClick={() => navigate('/sponsor/team')} className="flex items-center justify-between p-4">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                     <Briefcase size={24} />
                  </div>
                  <div>
                     <h4 className="font-bold text-gray-900 text-sm">Manage Team</h4>
                     <p className="text-xs text-gray-500">Track employee hours</p>
                  </div>
               </div>
               <ChevronRight size={20} className="text-gray-300" />
            </Card>

            <Card className="flex items-center justify-between p-4">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600">
                     <Download size={24} />
                  </div>
                  <div>
                     <h4 className="font-bold text-gray-900 text-sm">Download Report</h4>
                     <p className="text-xs text-gray-500">Monthly Impact PDF</p>
                  </div>
               </div>
               <ChevronRight size={20} className="text-gray-300" />
            </Card>
         </div>
      </div>
    </Layout>
  );
};

export default SponsorDashboard;