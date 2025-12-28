import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { ChevronLeft, MapPin, Users, DollarSign, Loader2 } from 'lucide-react';
import { Button, Input } from '../../components/UIComponents';
import { useNavigate, useLocation } from 'react-router-dom';
import { Event } from '../../types';
import { db } from '../../services/DatabaseService';

const CreateEvent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const editState = location.state as { event?: Event, isEdit?: boolean };
  const isEdit = editState?.isEdit;
  const existingEvent = editState?.event;

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
     title: existingEvent?.title || '',
     description: existingEvent?.description || '',
     date: existingEvent?.date || '',
     time: existingEvent?.time || '',
     location: existingEvent?.location || '',
     sponsors: existingEvent?.sponsors?.map(s => s.name).join(', ') || '',
     collaborators: existingEvent?.collaborators?.join(', ') || '',
     category: existingEvent?.category || 'Park'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
     setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
      setLoading(true);
      
      const eventPayload: Partial<Event> = {
          title: formData.title,
          description: formData.description,
          date: formData.date,
          time: formData.time,
          location: formData.location,
          category: formData.category as any,
          // Service will attach organizer and organizerId automatically
          sponsors: formData.sponsors.split(',').filter(Boolean).map(s => ({ name: s.trim() })),
          collaborators: formData.collaborators.split(',').filter(Boolean).map(s => s.trim())
      };

      if (isEdit && existingEvent) {
          await db.updateEvent(existingEvent.id, eventPayload);
      } else {
          await db.createEvent(eventPayload);
      }
      
      setLoading(false);
      navigate('/organizer/events');
  };

  return (
    <Layout isOrganizer>
       <div className="bg-white px-6 pt-12 pb-4 shadow-sm z-10 sticky top-0">
         <div className="flex items-center gap-4">
           <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full">
             <ChevronLeft size={24} />
           </button>
           <h1 className="text-xl font-bold">{isEdit ? 'Edit Event' : 'Create New Event'}</h1>
         </div>
       </div>

       <div className="p-6 space-y-6 pb-24">
         
         <div className="space-y-2">
           <label className="text-sm font-bold text-gray-700">Event Title</label>
           <Input name="title" value={formData.title} onChange={handleChange} placeholder="e.g., Coastal Cleanup Day" />
         </div>

         <div className="space-y-2">
           <label className="text-sm font-bold text-gray-700">Category</label>
           <div className="relative">
                <select 
                    name="category"
                    value={formData.category} 
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3.5 appearance-none font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                    <option value="Park">Park</option>
                    <option value="Beach">Beach</option>
                    <option value="Urban">Urban</option>
                    <option value="Forest">Forest</option>
                </select>
           </div>
         </div>

         <div className="space-y-2">
           <label className="text-sm font-bold text-gray-700">Description</label>
           <textarea 
             name="description"
             value={formData.description}
             onChange={handleChange}
             className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 h-32 resize-none"
             placeholder="Describe the event goals, what to bring, etc."
           />
         </div>

         <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Date</label>
              <Input name="date" value={formData.date} onChange={handleChange} type="text" placeholder="e.g. Oct 26" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Time</label>
              <Input name="time" value={formData.time} onChange={handleChange} type="text" placeholder="e.g. 9:00 AM" />
            </div>
         </div>

         <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">Location</label>
            <div className="flex gap-2">
               <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                  <MapPin size={24} />
               </div>
               <div className="flex-1 space-y-2">
                  <Input name="location" value={formData.location} onChange={handleChange} placeholder="Enter location address" />
               </div>
            </div>
         </div>

         {/* Collaboration Section */}
         <div className="border-t border-gray-100 pt-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
               <Users size={18} className="text-blue-500" /> Collaboration
            </h3>
            <div className="space-y-2">
               <label className="text-xs font-bold text-gray-500 uppercase">Partner Organizations</label>
               <Input 
                  name="collaborators" 
                  value={formData.collaborators} 
                  onChange={handleChange} 
                  placeholder="e.g., City Council, Eco Club (comma separated)" 
               />
               <p className="text-xs text-gray-400">Co-organizers can edit event details.</p>
            </div>
         </div>

         {/* Sponsorship Section */}
         <div className="border-t border-gray-100 pt-4">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
               <DollarSign size={18} className="text-yellow-500" /> Sponsorship
            </h3>
            <div className="space-y-2">
               <label className="text-xs font-bold text-gray-500 uppercase">Sponsors</label>
               <Input 
                  name="sponsors" 
                  value={formData.sponsors} 
                  onChange={handleChange} 
                  placeholder="e.g., Local Cafe, Tech Corp (comma separated)" 
               />
            </div>
         </div>

         <Button className="mt-4" onClick={handleSubmit} disabled={loading}>
            {loading ? <Loader2 className="animate-spin mx-auto" /> : (isEdit ? 'Save Changes' : 'Create Event')}
         </Button>

       </div>
    </Layout>
  );
};

export default CreateEvent;