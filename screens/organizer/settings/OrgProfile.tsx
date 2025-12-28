import React, { useState } from 'react';
import Layout from '../../../components/Layout';
import { ArrowLeft, Camera, Globe, MapPin, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../../components/UIComponents';

const OrgProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'Green Warriors',
    email: 'contact@greenwarriors.org',
    website: 'www.greenwarriors.org',
    location: 'San Francisco, CA',
    description: 'Dedicated to keeping our coastal areas clean and protecting marine life through community action.'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Layout isOrganizer>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Organization Profile</h1>
       </div>

       <div className="p-6 space-y-6 pb-24">
          
          {/* Logo Upload */}
          <div className="flex flex-col items-center mb-2">
             <div className="relative">
                <div className="w-24 h-24 bg-green-100 rounded-2xl flex items-center justify-center text-green-600 text-3xl font-bold border-4 border-white shadow-lg overflow-hidden">
                   <img src="https://picsum.photos/id/16/200/200" className="w-full h-full object-cover" />
                </div>
                <button className="absolute -bottom-2 -right-2 p-2 bg-green-500 rounded-full text-white border-4 border-white shadow-sm">
                   <Camera size={16} />
                </button>
             </div>
             <p className="text-xs text-gray-400 mt-3">Tap to change logo</p>
          </div>

          <div className="space-y-4">
             <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700">Organization Name</label>
                <Input name="name" value={formData.name} onChange={handleChange} />
             </div>

             <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700">About Us</label>
                <textarea 
                   name="description"
                   value={formData.description}
                   onChange={handleChange}
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 h-32 resize-none font-sans"
                />
             </div>

             <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700">Location</label>
                <Input icon={<MapPin size={18} />} name="location" value={formData.location} onChange={handleChange} />
             </div>

             <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700">Website</label>
                <Input icon={<Globe size={18} />} name="website" value={formData.website} onChange={handleChange} />
             </div>

             <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700">Contact Email</label>
                <Input icon={<Mail size={18} />} name="email" value={formData.email} onChange={handleChange} />
             </div>
          </div>

          <div className="pt-4">
             <Button onClick={() => navigate(-1)}>Save Changes</Button>
          </div>
       </div>
    </Layout>
  );
};

export default OrgProfile;