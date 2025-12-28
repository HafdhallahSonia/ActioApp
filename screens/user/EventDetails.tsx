import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import { ChevronLeft, Share2, MapPin, Calendar, Users, MessageCircle, Send, Heart, DollarSign, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '../../components/UIComponents';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../../services/DatabaseService';
import { Event } from '../../types';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const loadEvent = async () => {
      if (!id) return;
      const data = await db.getEventById(id);
      const user = db.getCurrentUser();
      if (data) setEvent(data);
      setCurrentUser(user);
      setLoading(false);
    };
    loadEvent();
  }, [id]);

  const handleAddComment = async () => {
    if (!newComment.trim() || !event || !currentUser) return;
    
    // Optimistic Update
    const comment = {
      id: Date.now(),
      userId: currentUser.id,
      user: currentUser.name,
      avatar: currentUser.avatar,
      text: newComment,
      time: 'Just now'
    };

    setEvent(prev => prev ? ({...prev, comments: [...(prev.comments || []), comment]}) : null);
    setNewComment('');

    // Save to DB
    await db.addComment(event.id, comment.text);
  };

  const handleJoin = async () => {
      if(!event) return;
      await db.joinEvent(event.id);
      navigate('/event-joined', { state: { event } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="animate-spin text-green-500" size={32} />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6 text-center">
        <h2 className="text-xl font-bold mb-2">Event Not Found</h2>
        <p className="text-gray-500 mb-6">The event you are looking for might have been removed.</p>
        <Button onClick={() => navigate('/events')}>Back to Events</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-md bg-white flex flex-col relative pb-32">
        
        {/* Header Image */}
        <div className="relative h-72 shrink-0">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute top-0 left-0 right-0 p-6 pt-12 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent z-20">
            <button 
              onClick={() => navigate('/events')} 
              className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <Share2 size={20} />
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="flex-1 bg-white -mt-8 rounded-t-3xl px-6 pt-8 relative z-10 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
          <h1 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">{event.title}</h1>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-700 text-xs font-bold">
              GW
            </div>
            <span className="text-sm text-gray-600">Organized by <span className="font-semibold text-gray-900">{event.organizer}</span></span>
          </div>

          {/* Info Grid */}
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{event.date}</p>
                <p className="text-sm text-gray-500">{event.time}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{event.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
                <Users size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{event.attendees} Volunteers Attending</p>
                <div className="flex -space-x-1.5 mt-1">
                   {[1,2,3,4].map(i => <img key={i} src={`https://picsum.photos/id/${200+i}/30/30`} className="w-5 h-5 rounded-full border border-white" />)}
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-2">About this event</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Photo Wall Teaser */}
          {event.gallery && (
             <div className="mb-8" onClick={() => navigate(`/events/${event.id}/photos`)}>
               <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-bold text-gray-900">Impact Gallery</h3>
                  <span className="text-sm text-green-600 font-bold flex items-center gap-1">
                     View All <ArrowRight size={14} />
                  </span>
               </div>
               <div className="grid grid-cols-3 gap-2 h-24 rounded-2xl overflow-hidden cursor-pointer group">
                  {event.gallery.before.slice(0, 1).map((img, i) => (
                     <div key={`b-${i}`} className="h-full relative">
                        <img src={img} className="w-full h-full object-cover" />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-[10px] p-1 text-center font-bold backdrop-blur-sm">BEFORE</div>
                     </div>
                  ))}
                  {event.gallery.after.slice(0, 2).map((img, i) => (
                     <div key={`a-${i}`} className="h-full relative">
                        <img src={img} className="w-full h-full object-cover" />
                        <div className="absolute bottom-0 left-0 right-0 bg-green-600/80 text-white text-[10px] p-1 text-center font-bold backdrop-blur-sm">AFTER</div>
                     </div>
                  ))}
               </div>
             </div>
          )}

          {/* Functional Comments Section */}
          <div className="mb-8 pt-4 border-t border-gray-100">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <MessageCircle size={18} className="text-green-500" />
                  Comments ({event.comments?.length || 0})
                </h3>
             </div>
             
             {/* Comments List */}
             <div className="space-y-5 mb-6">
                {event.comments && event.comments.map((comment, idx) => (
                  <div key={idx} className="flex gap-3">
                      <img src={comment.avatar} className="w-8 h-8 rounded-full object-cover shrink-0 mt-1" alt={comment.user} />
                      <div className="flex-1">
                        <div className="bg-gray-50 p-3 rounded-2xl rounded-tl-none">
                            <div className="flex justify-between items-baseline mb-1">
                              <p className="font-bold text-xs text-gray-900">{comment.user}</p>
                              <span className="text-[10px] text-gray-400">{comment.time}</span>
                            </div>
                            <p className="text-gray-600 text-sm leading-snug">{comment.text}</p>
                        </div>
                      </div>
                  </div>
                ))}
                {(!event.comments || event.comments.length === 0) && (
                    <p className="text-gray-400 text-xs italic">No comments yet. Be the first!</p>
                )}
             </div>

             {/* Add Comment Input */}
             <div className="flex items-center gap-3 sticky bottom-24 bg-white p-2 rounded-2xl shadow-lg border border-gray-100">
                <img src={currentUser?.avatar} className="w-8 h-8 rounded-full border border-gray-200" alt="You" />
                <div className="flex-1 relative">
                   <input 
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                      placeholder="Add a comment..." 
                      className="w-full bg-gray-50 border-0 rounded-full py-2.5 pl-4 pr-10 text-sm focus:ring-2 focus:ring-green-500/20 text-gray-800 placeholder-gray-400"
                   />
                   <button 
                      onClick={handleAddComment}
                      disabled={!newComment.trim()}
                      className="absolute right-1 top-1 p-1.5 bg-green-500 rounded-full text-white shadow-md disabled:opacity-50 disabled:shadow-none hover:bg-green-600 transition-all"
                   >
                      <Send size={14} className="ml-0.5" />
                   </button>
                </div>
             </div>
          </div>

        </div>

        {/* Sticky Footer */}
        <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 p-4 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] flex gap-2">
          {event.fundraising ? (
             <Button variant="outline" className="flex-1 border-green-200 text-green-700 bg-green-50 flex gap-2" onClick={() => navigate(`/donate/${event.id}`)}>
                <DollarSign size={18} /> Donate
             </Button>
          ) : (
             <Button variant="outline" className="w-14 shrink-0 flex items-center justify-center border-gray-200 text-gray-400">
                <Heart size={20} />
             </Button>
          )}
          <Button className="flex-[2]" onClick={handleJoin}>Join Event</Button>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;