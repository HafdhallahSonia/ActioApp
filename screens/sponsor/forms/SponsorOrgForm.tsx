import React, { useState } from 'react';
import Layout from '../../../components/Layout';
import { ArrowLeft, Upload, Check, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/UIComponents';

const SponsorOrgForm = () => {
  const navigate = useNavigate();
  const [frequency, setFrequency] = useState<'One-time' | 'Monthly'>('Monthly');
  const [selectedTier, setSelectedTier] = useState<'Silver' | 'Gold' | 'Platinum'>('Gold');

  const tiers = [
      { name: 'Silver', price: 50, color: 'bg-gray-100 border-gray-200', textColor: 'text-gray-600', iconColor: 'text-gray-400' },
      { name: 'Gold', price: 150, color: 'bg-yellow-50 border-yellow-200', textColor: 'text-yellow-700', iconColor: 'text-yellow-500' },
      { name: 'Platinum', price: 300, color: 'bg-slate-50 border-slate-200', textColor: 'text-slate-800', iconColor: 'text-slate-600' },
  ];

  return (
    <Layout isSponsor>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Sponsor Organization</h1>
       </div>

       <div className="p-6 pb-24 space-y-6">
          <div className="flex items-center gap-4 mb-2">
             <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 font-bold text-xl">GW</div>
             <div>
                <h2 className="text-lg font-bold text-gray-900">Green Warriors</h2>
                <p className="text-xs text-gray-500">Non-profit • San Francisco</p>
             </div>
          </div>

          {/* Frequency Toggle */}
          <div className="flex bg-gray-100 p-1 rounded-xl">
              {['One-time', 'Monthly'].map((f) => (
                  <button 
                    key={f}
                    onClick={() => setFrequency(f as any)}
                    className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${frequency === f ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
                  >
                      {f}
                  </button>
              ))}
          </div>

          {/* Tiers */}
          <div className="space-y-3">
              <label className="text-sm font-bold text-gray-700">Select Sponsorship Tier</label>
              {tiers.map((tier) => (
                  <div 
                    key={tier.name}
                    onClick={() => setSelectedTier(tier.name as any)}
                    className={`p-4 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${selectedTier === tier.name ? `${tier.color} border-green-500` : 'bg-white border-gray-100'}`}
                  >
                      <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-white shadow-sm ${tier.iconColor}`}>
                             <Crown size={20} />
                          </div>
                          <div>
                              <h3 className={`font-bold ${tier.textColor}`}>{tier.name} Sponsor</h3>
                              <p className="text-xs text-gray-500">{tier.price} TND / {frequency === 'Monthly' ? 'mo' : 'once'}</p>
                          </div>
                      </div>
                      {selectedTier === tier.name && <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white"><Check size={14} /></div>}
                  </div>
              ))}
          </div>

          {/* Logo Upload */}
          <div className="space-y-2">
             <label className="text-sm font-bold text-gray-700">Organization Logo</label>
             <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex items-center gap-4 bg-gray-50">
                 <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm">
                     <Upload size={18} />
                 </div>
                 <p className="text-xs text-gray-500">Upload logo to be displayed on their profile.</p>
             </div>
          </div>

          <Button onClick={() => navigate('/sponsor/sponsorships')}>
             Confirm {selectedTier} Sponsorship
          </Button>
       </div>
    </Layout>
  );
};

export default SponsorOrgForm;