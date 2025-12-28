import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Upload, Camera, ImageIcon, X, Loader2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { Button } from '../../components/UIComponents';
import { Event } from '../../types';

const PhotoWall = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [event, setEvent] = useState<Event | null>(null);
  const [activeTab, setActiveTab] = useState<'before' | 'after'>('before');
  const [localPhotos, setLocalPhotos] = useState<{before: string[], after: string[]}>({ before: [], after: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const load = async () => {
          if (!id) return;
          const e = await db.getEventById(id);
          if (e) {
              setEvent(e);
              setLocalPhotos({
                  before: e.gallery?.before || [],
                  after: e.gallery?.after || []
              });
          }
          setLoading(false);
      };
      load();
  }, [id]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && id) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const result = reader.result as string;
        
        // Optimistic UI Update
        setLocalPhotos(prev => ({
            ...prev,
            [activeTab]: [result, ...prev[activeTab]]
        }));

        // DB Save
        await db.uploadEventPhoto(id, activeTab, result);
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-green-500" /></div>;
  if (!event) return <div className="p-10 text-center">Event not found</div>;

  const currentPhotos = localPhotos[activeTab];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
       {/* Header */}
       <div className="bg-white px-6 pt-12 pb-4 shadow-sm z-10 sticky top-0">
          <div className="flex items-center justify-between mb-4">
             <div className="flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
                   <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Photo Wall</h1>
             </div>
             <button 
               onClick={handleUploadClick}
               className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200"
             >
                <Upload size={20} />
             </button>
             {/* Hidden File Input */}
             <input 
               type="file" 
               ref={fileInputRef} 
               onChange={handleFileChange} 
               accept="image/*" 
               className="hidden" 
             />
          </div>

          <div className="flex bg-gray-100 p-1 rounded-xl">
             <button 
                onClick={() => setActiveTab('before')}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${activeTab === 'before' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
             >
                Before Clean-Up
             </button>
             <button 
                onClick={() => setActiveTab('after')}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${activeTab === 'after' ? 'bg-white text-green-600 shadow-sm' : 'text-gray-500'}`}
             >
                After Clean-Up
             </button>
          </div>
       </div>

       {/* Content */}
       <div className="flex-1 p-6 overflow-y-auto">
          {currentPhotos.length > 0 ? (
             <div className="grid grid-cols-2 gap-4">
                {currentPhotos.map((photo, index) => (
                   <div key={index} className="aspect-square rounded-2xl overflow-hidden relative group shadow-sm bg-gray-200">
                      <img src={photo} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt={`Event ${activeTab} ${index}`} />
                   </div>
                ))}
             </div>
          ) : (
             <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                   <ImageIcon size={32} />
                </div>
                <p className="font-semibold">No photos yet</p>
                <p className="text-sm">Be the first to upload!</p>
                <Button 
                    variant="outline" 
                    className="mt-4 w-auto px-6 border-gray-300"
                    onClick={handleUploadClick}
                >
                    Upload Photo
                </Button>
             </div>
          )}
       </div>

       {/* Floating Action Button */}
       <div className="fixed bottom-6 right-6 z-20">
          <button 
            onClick={handleUploadClick}
            className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-200 active:scale-90 transition-transform"
          >
             <Camera size={28} />
          </button>
       </div>
    </div>
  );
};

export default PhotoWall;