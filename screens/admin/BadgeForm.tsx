import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { ArrowLeft, Zap } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Input } from '../../components/UIComponents';
import { db } from '../../services/DatabaseService';

const BadgeForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    criteriaType: 'events_attended',
    threshold: '',
    icon: '🏆'
  });

  const icons = ['🏆', '🌿', '🦾', '🌅', '⭐', '🔥', '🌍', '💧'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
      if(formData.name && formData.description) {
          await db.createBadge(formData);
          navigate('/admin/badges');
      } else {
          alert('Please fill all fields');
      }
  };

  return (
    <Layout isAdmin>
       <div className="bg-white px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-gray-800 hover:bg-gray-100 rounded-full">
             <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">{isEdit ? 'Edit Badge' : 'Create New Badge'}</h1>
          <div className="w-10"></div>
       </div>

       <div className="p-6 space-y-6 pb-24">
          
          {/* Icon Selection */}
          <div className="flex flex-col items-center mb-6">
             <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-4 border-4 border-white shadow-md">
                {formData.icon}
             </div>
             <p className="text-sm font-bold text-gray-700 mb-3">Choose Icon</p>
             <div className="flex gap-3 overflow-x-auto max-w-full p-2">
                {icons.map(icon => (
                   <button 
                     key={icon}
                     onClick={() => setFormData({...formData, icon})}
                     className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border transition-all ${formData.icon === icon ? 'border-green-500 bg-green-50 scale-110' : 'border-gray-200 bg-white'}`}
                   >
                      {icon}
                   </button>
                ))}
             </div>
          </div>

          <div className="space-y-4">
             <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700">Badge Name</label>
                <Input name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Super Saver" />
             </div>

             <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700">Description</label>
                <Input name="description" value={formData.description} onChange={handleChange} placeholder="e.g. Awarded for extreme dedication" />
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                   <label className="text-sm font-bold text-gray-700">Criteria</label>
                   <div className="relative">
                      <select 
                         name="criteriaType" 
                         value={formData.criteriaType} 
                         onChange={handleChange}
                         className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3.5 appearance-none font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                         <option value="events_attended">Events Attended</option>
                         <option value="trash_collected">Trash Collected (kg)</option>
                         <option value="volunteer_hours">Volunteer Hours</option>
                      </select>
                   </div>
                </div>
                <div className="space-y-1.5">
                   <label className="text-sm font-bold text-gray-700">Threshold</label>
                   <Input name="threshold" type="number" value={formData.threshold} onChange={handleChange} placeholder="e.g. 10" />
                </div>
             </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl flex gap-3">
             <div className="text-blue-500 mt-0.5"><Zap size={20} /></div>
             <div>
                <h4 className="font-bold text-blue-900 text-sm">Automated Awarding</h4>
                <p className="text-xs text-blue-700 leading-relaxed mt-1">This badge will be automatically awarded to users when they meet the criteria defined above.</p>
             </div>
          </div>
          
          <div className="pt-4">
             <Button onClick={handleSubmit}>
                {isEdit ? 'Update Badge' : 'Create Badge'}
             </Button>
          </div>
       </div>
    </Layout>
  );
};

export default BadgeForm;