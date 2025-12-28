import React from 'react';
import { ArrowLeft, Bell, Calendar, CheckCircle, MessageCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
  const navigate = useNavigate();

  const notifications = [
    {
      id: 1,
      type: 'event',
      title: 'Event Reminder',
      message: 'Coastal Cleanup at Marina Beach is starting in 1 hour!',
      time: '1h ago',
      icon: Calendar,
      color: 'bg-blue-100 text-blue-600',
      unread: true
    },
    {
      id: 2,
      type: 'success',
      title: 'Badge Earned',
      message: 'Congratulations! You earned the "Early Bird" badge.',
      time: '5h ago',
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600',
      unread: true
    },
    {
      id: 3,
      type: 'message',
      title: 'New Comment',
      message: 'Sarah Jenkins commented on "Park Restoration Project".',
      time: '1d ago',
      icon: MessageCircle,
      color: 'bg-purple-100 text-purple-600',
      unread: false
    },
    {
      id: 4,
      type: 'alert',
      title: 'System Update',
      message: 'We have updated our privacy policy. Please review.',
      time: '2d ago',
      icon: AlertCircle,
      color: 'bg-orange-100 text-orange-600',
      unread: false
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 pt-12 pb-4 flex items-center gap-4 sticky top-0 bg-white z-10 shadow-sm">
         <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={24} />
         </button>
         <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
         <div className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            {notifications.filter(n => n.unread).length} New
         </div>
      </div>

      <div className="p-4 space-y-2">
         {notifications.map((notif) => (
            <div 
               key={notif.id} 
               className={`p-4 rounded-2xl flex gap-4 ${notif.unread ? 'bg-blue-50/50 border border-blue-100' : 'bg-white border border-gray-100'}`}
            >
               <div className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center ${notif.color}`}>
                  <notif.icon size={20} />
               </div>
               <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                     <h4 className={`text-sm font-bold ${notif.unread ? 'text-gray-900' : 'text-gray-600'}`}>
                        {notif.title}
                     </h4>
                     <span className="text-xs text-gray-400">{notif.time}</span>
                  </div>
                  <p className={`text-xs ${notif.unread ? 'text-gray-700 font-medium' : 'text-gray-500'}`}>
                     {notif.message}
                  </p>
               </div>
               {notif.unread && (
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
               )}
            </div>
         ))}

         {notifications.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
               <Bell size={48} className="mb-4 opacity-20" />
               <p>No notifications yet</p>
            </div>
         )}
      </div>
    </div>
  );
};

export default Notifications;