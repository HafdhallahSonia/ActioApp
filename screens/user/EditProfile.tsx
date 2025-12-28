import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Camera, User, Mail, MapPin, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/UIComponents';
import { db } from '../../services/DatabaseService';

const EditProfile = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [avatar, setAvatar] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    bio: ''
  });

  useEffect(() => {
      const user = db.getCurrentUser();
      if(user) {
          setFormData({
              name: user.name || '',
              email: user.email || '',
              location: user.location || '',
              bio: user.bio || ''
          });
          setAvatar(user.avatar);
      }
      setLoading(false);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatar(reader.result as string);
        };
        reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    await db.updateUser({
        ...formData,
        avatar: avatar
    });
    setSaving(false);
    navigate('/profile');
  };

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-green-500" /></div>;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 bg-white z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Edit Profile</h1>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 px-6 pb-8 overflow-y-auto">
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-8 mt-4">
          <div className="relative">
            <img 
              src={avatar} 
              alt="Profile" 
              className="w-28 h-28 rounded-full object-cover border-4 border-gray-100"
            />
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 p-2 bg-green-500 rounded-full text-white border-4 border-white shadow-sm active:scale-95 transition-transform"
            >
              <Camera size={16} />
            </button>
            <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
            />
          </div>
          <p className="text-green-600 font-semibold text-sm mt-3">Change Profile Photo</p>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          <div className="space-y-1.5">
             <label className="text-sm font-bold text-gray-700 ml-1">Display Name</label>
             <Input 
                icon={<User size={18} />} 
                name="name"
                value={formData.name}
                onChange={handleChange}
             />
          </div>

          <div className="space-y-1.5">
             <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
             <Input 
                icon={<Mail size={18} />} 
                name="email"
                value={formData.email}
                onChange={handleChange}
             />
          </div>

          <div className="space-y-1.5">
             <label className="text-sm font-bold text-gray-700 ml-1">Location</label>
             <Input 
                icon={<MapPin size={18} />} 
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. San Francisco, CA"
             />
          </div>

          <div className="space-y-1.5">
             <label className="text-sm font-bold text-gray-700 ml-1">Bio</label>
             <textarea 
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us about yourself..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 h-32 resize-none font-sans"
             />
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-gray-100">
         <Button onClick={handleSave} disabled={saving}>
             {saving ? <Loader2 className="animate-spin mx-auto" /> : 'Save Changes'}
         </Button>
      </div>
    </div>
  );
};

export default EditProfile;