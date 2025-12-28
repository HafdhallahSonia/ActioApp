import React, { useState } from 'react';
import Layout from '../../../components/Layout';
import { ArrowLeft, Package, CheckCircle, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../../components/UIComponents';

const SponsorSuppliesForm = () => {
  const navigate = useNavigate();
  const [selectedItems, setSelectedItems] = useState<string[]>(['Gloves']);

  const supplies = [
      { id: 'gloves', name: 'Gloves', cost: 150, quantity: '50 pairs' },
      { id: 'bags', name: 'Trash Bags', cost: 80, quantity: '100 bags' },
      { id: 'bins', name: 'Recycling Bins', cost: 400, quantity: '10 bins' },
      { id: 'kits', name: 'First-aid Kits', cost: 200, quantity: '5 kits' },
  ];

  const toggleItem = (name: string) => {
      if (selectedItems.includes(name)) {
          setSelectedItems(selectedItems.filter(i => i !== name));
      } else {
          setSelectedItems([...selectedItems, name]);
      }
  };

  const totalCost = supplies
    .filter(s => selectedItems.includes(s.name))
    .reduce((acc, curr) => acc + curr.cost, 0);

  return (
    <Layout isSponsor>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Sponsor Supplies</h1>
       </div>

       <div className="p-6 pb-24 space-y-6">
          <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex gap-3">
             <div className="p-2 bg-orange-100 rounded-lg text-orange-600 h-fit">
                <Package size={20} />
             </div>
             <div>
                <h3 className="font-bold text-gray-900 text-sm">City Park Cleanup Needs</h3>
                <p className="text-xs text-gray-500 mt-1">Help volunteers stay safe and effective by covering supply costs.</p>
             </div>
          </div>

          <div>
             <h3 className="font-bold text-gray-900 mb-3">Select Items to Cover (100%)</h3>
             <div className="space-y-3">
                 {supplies.map(item => (
                     <div 
                        key={item.id}
                        onClick={() => toggleItem(item.name)}
                        className={`p-4 rounded-xl border flex justify-between items-center cursor-pointer transition-colors ${selectedItems.includes(item.name) ? 'bg-orange-50 border-orange-300' : 'bg-white border-gray-100'}`}
                     >
                         <div>
                             <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                             <p className="text-xs text-gray-500">{item.quantity}</p>
                         </div>
                         <div className="flex items-center gap-3">
                             <span className="font-bold text-sm text-gray-900">{item.cost} TND</span>
                             <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedItems.includes(item.name) ? 'bg-orange-500 border-orange-500' : 'bg-white border-gray-300'}`}>
                                 {selectedItems.includes(item.name) && <CheckCircle size={12} className="text-white" />}
                             </div>
                         </div>
                     </div>
                 ))}
             </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl flex justify-between items-center border border-gray-200">
              <span className="font-bold text-gray-700">Total Contribution</span>
              <span className="text-xl font-bold text-green-600">{totalCost} TND</span>
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
              <h4 className="font-bold text-green-800 text-sm mb-2">Sponsor Benefits</h4>
              <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-xs text-green-700">
                      <ShieldCheck size={14} /> Mention on event page
                  </li>
                  <li className="flex items-center gap-2 text-xs text-green-700">
                      <ShieldCheck size={14} /> Certificate of Contribution
                  </li>
              </ul>
          </div>

          <Button onClick={() => navigate('/sponsor/sponsorships')} disabled={totalCost === 0}>
             Sponsor {totalCost} TND
          </Button>
       </div>
    </Layout>
  );
};

export default SponsorSuppliesForm;