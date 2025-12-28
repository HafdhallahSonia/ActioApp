import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronDown, CreditCard, Wallet, CheckCircle } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Input } from '../../components/UIComponents';
import { db } from '../../services/DatabaseService';
import { Event } from '../../types';

const Donate = () => {
  const navigate = useNavigate();
  const { eventId } = useParams();
  
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  
  const [activeTab, setActiveTab] = useState('Event');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');

  useEffect(() => {
     const load = async () => {
         const data = await db.getEvents();
         setEvents(data);
         if (eventId) {
             const found = data.find(e => e.id === eventId);
             if (found) setSelectedEvent(found);
             else if(data.length > 0) setSelectedEvent(data[0]);
         } else if (data.length > 0) {
             setSelectedEvent(data[0]);
         }
     };
     load();
  }, [eventId]);

  if (!selectedEvent) return <div className="p-10 text-center">Loading...</div>;

  // Fundraising data logic
  const goal = selectedEvent.fundraising?.goal || 500;
  const raised = selectedEvent.fundraising?.raised || 0;
  const progress = Math.min(100, (raised / goal) * 100);
  const currency = selectedEvent.fundraising?.currency || 'TND';

  const PaymentOption = ({ icon: Icon, label, value }: any) => (
    <button 
       onClick={() => setPaymentMethod(value)}
       className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
         paymentMethod === value 
            ? 'border-green-500 bg-green-50 text-green-800 ring-1 ring-green-500' 
            : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
       }`}
    >
       <div className="flex items-center gap-3">
          <Icon size={20} className={paymentMethod === value ? 'text-green-600' : 'text-gray-500'} />
          <span className="font-bold text-sm">{label}</span>
       </div>
       {paymentMethod === value && <CheckCircle size={18} className="text-green-500" />}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
       {/* Header */}
       <div className="px-6 pt-12 pb-4 bg-white sticky top-0 z-10 shadow-sm flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-gray-900">Make a Donation</h1>
          <div className="w-10"></div>
       </div>

       <div className="flex-1 px-6 pb-24 overflow-y-auto">
          {/* Tabs */}
          <div className="flex bg-gray-200 p-1 rounded-xl mb-6 mt-4">
             {['Event', 'Organization', 'Supplies'].map(tab => (
                <button
                   key={tab}
                   onClick={() => setActiveTab(tab)}
                   className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                      activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                   }`}
                >
                   {tab}
                </button>
             ))}
          </div>

          {/* Event Selector */}
          <div className="space-y-2 mb-4">
             <label className="text-sm font-bold text-gray-700">Select an Event</label>
             <div className="relative">
                <select 
                   className="w-full bg-white border border-gray-200 rounded-xl p-4 appearance-none font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                   value={selectedEvent.id}
                   onChange={(e) => {
                      const evt = events.find(ev => ev.id === e.target.value);
                      if (evt) setSelectedEvent(evt);
                   }}
                >
                   {events.map(e => (
                      <option key={e.id} value={e.id}>{e.title}</option>
                   ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
             </div>
          </div>

          {/* Event Card */}
          <div className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm mb-6">
             <div className="h-40 rounded-xl overflow-hidden mb-3">
                <img src={selectedEvent.image} className="w-full h-full object-cover" alt="Event" />
             </div>
             
             <div className="px-1 mb-2">
                <div className="flex justify-between items-end mb-2">
                   <span className="font-bold text-gray-900">Goal</span>
                   <span className="text-sm font-bold text-gray-500">{raised}/{goal} {currency}</span>
                </div>
                
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                   <div 
                      className="h-full bg-green-500 rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                   ></div>
                </div>
                <div className="flex justify-between mt-1">
                   <span className="text-xs text-green-600 font-bold">Raised</span>
                </div>
             </div>
          </div>

          {/* Amount Input */}
          <div className="space-y-2 mb-6">
             <label className="text-sm font-bold text-gray-700">Enter Amount</label>
             <div className="relative">
                <Input 
                   type="number" 
                   value={amount} 
                   onChange={(e) => setAmount(e.target.value)}
                   placeholder="0.00"
                   className="text-lg font-bold pr-16"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-gray-500">{currency}</span>
             </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3">
             <label className="text-sm font-bold text-gray-700">Select Payment Method</label>
             <PaymentOption icon={CreditCard} label="Credit Card" value="Credit Card" />
             <PaymentOption icon={Wallet} label="EcoWallet" value="EcoWallet" />
             <div className="w-full p-4 rounded-xl border border-gray-200 bg-white flex items-center gap-3 text-gray-700 opacity-60">
                 {/* Mock Paypal Icon */}
                 <div className="w-5 h-5 bg-blue-800 rounded-full flex items-center justify-center text-white text-[10px] font-bold italic">P</div>
                 <span className="font-bold text-sm">PayPal</span>
             </div>
          </div>
       </div>

       <div className="p-6 bg-white border-t border-gray-100 fixed bottom-0 left-0 right-0 max-w-md mx-auto">
          <Button onClick={() => alert(`Donated ${amount || 0} ${currency}!`)}>Donate Now</Button>
       </div>
    </div>
  );
};

export default Donate;