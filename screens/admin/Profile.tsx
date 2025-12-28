import React from 'react';
import Layout from '../../components/Layout';
import { Settings, Shield, Mail, ArrowLeft, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminProfile = () => {
  const navigate = useNavigate();

  return (
    <Layout isAdmin>
      <div className="bg-white px-6 pt-12 pb-6">
         <div className="flex justify-between items-start mb-6">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600">
               <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold">Administrator</h1>
            <button onClick={() => navigate('/admin/settings')}>
               <Settings className="text-gray-400" />
            </button>
         </div>

         <div className="flex flex-col items-center mb-8 bg-gray-50 rounded-2xl p-8">
            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-4">
               <Shield size={40} />
            </div>
            <h2 className="text-xl font-bold text-gray-900">System Admin</h2>
            <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
               <Mail size={14} /> admin@actio.com
            </div>
            <div className="mt-4 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase tracking-wider">
               Super Admin Access
            </div>
         </div>

         <div className="space-y-4">
            <h3 className="font-bold text-gray-900">System Status</h3>
            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
               <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Server Uptime</span>
                  <span className="text-green-600 font-bold text-sm">99.9%</span>
               </div>
               <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-green-500 w-[99%] h-full"></div>
               </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
               <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Pending Approvals</span>
                  <span className="text-orange-500 font-bold text-sm">12 Items</span>
               </div>
               <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-orange-500 w-[30%] h-full"></div>
               </div>
            </div>

            <button 
               onClick={() => navigate('/')} 
               className="w-full mt-8 py-4 text-red-500 font-bold bg-red-50 rounded-2xl flex items-center justify-center gap-2"
            >
               <LogOut size={20} /> Logout
            </button>
         </div>
      </div>
    </Layout>
  );
};

export default AdminProfile;