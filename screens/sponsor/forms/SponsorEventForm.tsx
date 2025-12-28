import React, { useState } from 'react';
import Layout from '../../../components/Layout';
import { ArrowLeft, Upload, CheckCircle, Eye, Globe, Flag, Loader2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Input, Card } from '../../../components/UIComponents';
import { db } from '../../../services/DatabaseService';

const SponsorEventForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [event, setEvent] = useState<any>(null);
  const [loadingEvent, setLoadingEvent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const [amount, setAmount] = useState('');
  const [visibility, setVisibility] = useState({
      logoOnPage: true,
      logoOnBanners: false,
      socialMention: false
  });

  React.useEffect(() => {
      const load = async () => {
          if (id) {
              const data = await db.getEventById(id);
              setEvent(data);
          }
          setLoadingEvent(false);
      };
      load();
  }, [id]);

  const handleToggle = (key: keyof typeof visibility) => {
      setVisibility(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleConfirm = async () => {
      if (!amount) return alert('Please enter an amount');
      setSubmitting(true);
      
      await db.createSponsorship({
          type: 'Event',
          targetId: event.id,
          targetName: event.title,
          amount: parseFloat(amount),
          visibility
      });

      setSubmitting(false);
      navigate('/sponsor/history');
  };

  if (loadingEvent) return <div className="flex justify-center pt-20"><Loader2 className="animate-spin text-green-500"/></div>;
  if (!event) return <div className="text-center pt-20">Event not found</div>;

  return (
    <Layout isSponsor>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Sponsor Event</h1>
       </div>

       <div className="p-6 pb-24 space-y-6">
          
          {/* Selected Event Card */}
          <div className="bg-gray-50 p-4 rounded-2xl flex gap-4 border border-gray-200">
              <img src={event.image} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                  <h3 className="font-bold text-gray-900 text-sm">{event.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{event.date} • {event.location}</p>
                  <p className="text-xs text-green-600 font-bold mt-1">Target Goal: {event.fundraising?.goal || 500} {event.fundraising?.currency || 'TND'}</p>
              </div>
          </div>

          <div className="space-y-4">
              <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Sponsorship Amount (TND)</label>
                  <Input 
                    type="number" 
                    placeholder="Enter amount" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg font-bold"
                  />
              </div>

              <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Company Logo</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center bg-gray-50 cursor-pointer hover:bg-gray-100">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm mb-2">
                          <Upload size={20} />
                      </div>
                      <p className="text-xs text-gray-500 font-bold">Tap to upload high-res logo</p>
                  </div>
              </div>
          </div>

          {/* Visibility Options */}
          <div>
              <h3 className="text-sm font-bold text-gray-900 mb-3">Visibility Options</h3>
              <div className="space-y-2">
                  <VisibilityToggle 
                    icon={Globe} 
                    label="Show logo on event page" 
                    active={visibility.logoOnPage} 
                    onClick={() => handleToggle('logoOnPage')} 
                  />
                  <VisibilityToggle 
                    icon={Flag} 
                    label="Show logo on banners" 
                    active={visibility.logoOnBanners} 
                    onClick={() => handleToggle('logoOnBanners')} 
                  />
                  <VisibilityToggle 
                    icon={Eye} 
                    label="Mention in social media" 
                    active={visibility.socialMention} 
                    onClick={() => handleToggle('socialMention')} 
                  />
              </div>
          </div>

          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
              <h4 className="font-bold text-green-800 text-sm mb-2">Sponsor Benefits</h4>
              <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-xs text-green-700">
                      <CheckCircle size={14} /> Logo displayed on event page
                  </li>
                  <li className="flex items-center gap-2 text-xs text-green-700">
                      <CheckCircle size={14} /> Mentioned in event banners
                  </li>
                  <li className="flex items-center gap-2 text-xs text-green-700">
                      <CheckCircle size={14} /> Certificate of Sponsorship
                  </li>
              </ul>
          </div>

          <Button onClick={handleConfirm} disabled={submitting}>
             {submitting ? <Loader2 className="animate-spin mx-auto" /> : 'Confirm Sponsorship'}
          </Button>
       </div>
    </Layout>
  );
};

const VisibilityToggle = ({ icon: Icon, label, active, onClick }: any) => (
    <div onClick={onClick} className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${active ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center gap-3">
            <Icon size={18} className={active ? 'text-blue-600' : 'text-gray-400'} />
            <span className={`text-sm font-medium ${active ? 'text-blue-900' : 'text-gray-600'}`}>{label}</span>
        </div>
        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${active ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-300'}`}>
            {active && <CheckCircle size={12} className="text-white" />}
        </div>
    </div>
);

export default SponsorEventForm;