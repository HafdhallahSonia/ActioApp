import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { Camera, CheckCircle, XCircle, ArrowLeft, Search, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/UIComponents';

const OrganizerScanner = () => {
  const navigate = useNavigate();
  const [scanState, setScanState] = useState<'scanning' | 'processing' | 'verified'>('scanning');

  // Mock auto-scan effect
  useEffect(() => {
    let timeout: any;
    if (scanState === 'scanning') {
      // Simulate finding a code after 3 seconds
      timeout = setTimeout(() => {
         setScanState('processing');
         setTimeout(() => setScanState('verified'), 1500);
      }, 3000);
    }
    return () => clearTimeout(timeout);
  }, [scanState]);

  const resetScan = () => setScanState('scanning');

  return (
    <Layout isOrganizer>
       {/* Header */}
       <div className={`px-6 pt-12 pb-4 flex justify-between items-center z-20 relative ${scanState === 'scanning' ? 'text-white' : 'text-gray-900 bg-white'}`}>
          <button onClick={() => navigate(-1)} className={`p-2 rounded-full ${scanState === 'scanning' ? 'bg-white/20 backdrop-blur-md' : 'hover:bg-gray-100'}`}>
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold">{scanState === 'verified' ? 'Check-In Complete' : 'Scan Ticket'}</h1>
          <div className="w-10"></div>
       </div>

       {scanState !== 'verified' ? (
          <div className="flex-1 flex flex-col relative bg-black">
             {/* Camera Viewport Mock */}
             <div className="absolute inset-0 bg-gray-900">
                <img 
                  src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1000&auto=format&fit=crop" 
                  className="w-full h-full object-cover opacity-50" 
                  alt="Camera Preview"
                />
             </div>

             {/* Overlay */}
             <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                {scanState === 'scanning' && (
                   <div className="w-64 h-64 border-2 border-white/50 rounded-3xl relative overflow-hidden shadow-[0_0_0_1000px_rgba(0,0,0,0.5)]">
                      <div className="absolute inset-0 bg-gradient-to-b from-green-500/20 to-transparent animate-[pulse_2s_infinite]"></div>
                      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                      
                      {/* Corners */}
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-green-500 rounded-tl-xl"></div>
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-green-500 rounded-tr-xl"></div>
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-green-500 rounded-bl-xl"></div>
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-green-500 rounded-br-xl"></div>
                   </div>
                )}

                {scanState === 'processing' && (
                   <div className="bg-white rounded-full p-6 animate-bounce">
                      <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                   </div>
                )}

                <p className="text-white mt-8 font-medium text-center relative z-10 shadow-black drop-shadow-md">
                   {scanState === 'processing' ? 'Verifying Ticket...' : 'Align code within frame'}
                </p>
             </div>

             {/* Manual Entry Drawer */}
             <div className="bg-white rounded-t-3xl p-6 absolute bottom-0 left-0 right-0 z-10">
                <p className="text-center text-gray-400 text-xs font-bold uppercase mb-4">Or search manually</p>
                <div className="flex gap-2">
                   <Input icon={<Search size={18}/>} placeholder="Enter Ticket ID or Name" className="bg-gray-100" />
                   <button className="bg-green-500 text-white p-3.5 rounded-xl">
                      <ArrowLeft size={20} className="rotate-180" />
                   </button>
                </div>
             </div>
          </div>
       ) : (
          <div className="flex-1 bg-white flex flex-col items-center pt-8 px-6 animate-in fade-in slide-in-from-bottom-8 duration-500">
             <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
                <CheckCircle size={48} fill="currentColor" className="text-white" />
             </div>
             
             <h2 className="text-2xl font-bold text-gray-900 mb-2">Verified!</h2>
             <p className="text-gray-500 mb-8">Ticket #849302 is valid.</p>

             <div className="w-full bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8">
                <div className="flex items-center gap-4 mb-4">
                   <img src="https://picsum.photos/id/1027/100/100" className="w-14 h-14 rounded-full object-cover" />
                   <div>
                      <h3 className="font-bold text-gray-900">Sarah Jenkins</h3>
                      <p className="text-sm text-gray-500">Eco-Warrior • Level 12</p>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-white p-3 rounded-xl border border-gray-100">
                      <p className="text-xs text-gray-400 font-bold">EVENT</p>
                      <p className="font-semibold text-gray-900 text-sm truncate">Riverbank Cleanup</p>
                   </div>
                   <div className="bg-white p-3 rounded-xl border border-gray-100">
                      <p className="text-xs text-gray-400 font-bold">STATUS</p>
                      <p className="font-semibold text-green-600 text-sm">Checked In</p>
                   </div>
                </div>
             </div>

             <div className="w-full space-y-3 mt-auto mb-8">
                <Button onClick={resetScan}>Scan Next Ticket</Button>
                <Button variant="outline" onClick={() => navigate('/organizer')}>Return to Dashboard</Button>
             </div>
          </div>
       )}
    </Layout>
  );
};

export default OrganizerScanner;