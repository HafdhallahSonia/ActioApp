import React from 'react';
import Layout from '../../components/Layout';
import { ArrowLeft, Calendar, MapPin, User, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_EVENTS } from '../../constants';
import { Button } from '../../components/UIComponents';

const ApproveEvents = () => {
  const navigate = useNavigate();
  // Filter mock events to simulate pending events
  const pendingEvents = MOCK_EVENTS.map(e => ({...e, status: 'Pending'}));

  const handleAction = (id: string, action: 'approve' | 'reject') => {
      // Logic to approve/reject
      console.log(`${action} event ${id}`);
      // Navigate back or refresh list
  };

  return (
    <Layout isAdmin>
      <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-800 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Approve Events</h1>
        <div className="bg-orange-100 text-orange-600 px-2 py-1 rounded-full text-xs font-bold">
            {pendingEvents.length} Pending
        </div>
      </div>

      <div className="p-6 space-y-6 pb-24">
        {pendingEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                <div className="h-48 relative">
                    <img src={event.image} className="w-full h-full object-cover" alt={event.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                        <div className="inline-block bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full mb-2">
                            Awaiting Approval
                        </div>
                        <h3 className="font-bold text-lg leading-tight">{event.title}</h3>
                    </div>
                </div>
                
                <div className="p-5">
                    <div className="space-y-3 mb-6">
                        <div className="flex items-start gap-3">
                            <Calendar size={18} className="text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-sm font-semibold text-gray-900">{event.date}, {event.time}</p>
                                <p className="text-xs text-gray-500">Proposed Schedule</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <MapPin size={18} className="text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-sm font-semibold text-gray-900">{event.location}</p>
                                <p className="text-xs text-gray-500">Location</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <User size={18} className="text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-sm font-semibold text-gray-900">{event.organizer}</p>
                                <p className="text-xs text-gray-500">Organizer</p>
                            </div>
                        </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-6 leading-relaxed bg-gray-50 p-3 rounded-xl">
                        "{event.description}"
                    </p>

                    <div className="flex gap-3">
                        <Button 
                            variant="outline" 
                            className="flex-1 border-red-200 text-red-500 hover:bg-red-50 gap-2"
                            onClick={() => handleAction(event.id, 'reject')}
                        >
                            <X size={18} /> Reject
                        </Button>
                        <Button 
                            className="flex-1 gap-2"
                            onClick={() => handleAction(event.id, 'approve')}
                        >
                            <Check size={18} /> Approve
                        </Button>
                    </div>
                </div>
            </div>
        ))}

        {pendingEvents.length === 0 && (
            <div className="text-center py-12 text-gray-400">
                <p>No pending events to review.</p>
            </div>
        )}
      </div>
    </Layout>
  );
};

export default ApproveEvents;