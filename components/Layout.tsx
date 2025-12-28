import React from 'react';
import { Home, Calendar, PlusCircle, BarChart2, User, Settings as SettingsIcon, ShieldCheck, QrCode, Briefcase, Heart, Users } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  isAdmin?: boolean;
  isOrganizer?: boolean;
  isSponsor?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, isAdmin = false, isOrganizer = false, isSponsor = false }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ path, icon: Icon, label }: { path: string; icon: any; label: string }) => (
    <button
      onClick={() => navigate(path)}
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
        isActive(path) ? 'text-green-600' : 'text-gray-400'
      }`}
    >
      <Icon size={24} strokeWidth={isActive(path) ? 2.5 : 2} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-md bg-white h-screen flex flex-col relative shadow-2xl overflow-hidden">
        
        {/* Main Content Area - Scrollable */}
        <main className="flex-1 overflow-y-auto no-scrollbar">
          {children}
        </main>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex justify-around items-center px-2 z-50">
          {isAdmin ? (
            <>
              <NavItem path="/admin" icon={BarChart2} label="Dashboard" />
              <NavItem path="/admin/events" icon={Calendar} label="Events" />
              <NavItem path="/admin/users" icon={User} label="Users" />
              <NavItem path="/admin/settings" icon={SettingsIcon} label="Settings" />
            </>
          ) : isOrganizer ? (
            <>
              <NavItem path="/organizer" icon={Home} label="Home" />
              <NavItem path="/organizer/events" icon={Calendar} label="My Events" />
              <div className="relative -top-5">
                <button 
                  onClick={() => navigate('/organizer/create-event')}
                  className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg transform active:scale-95 transition-all"
                >
                  <PlusCircle size={32} />
                </button>
              </div>
              <NavItem path="/organizer/scan" icon={QrCode} label="Scan" />
              <NavItem path="/profile" icon={User} label="Profile" />
            </>
          ) : isSponsor ? (
            <>
              <NavItem path="/sponsor" icon={BarChart2} label="Impact" />
              <NavItem path="/sponsor/sponsorships" icon={Heart} label="Sponsor" />
              <div className="relative -top-5">
                <button 
                  onClick={() => navigate('/sponsor/sponsorships')}
                  className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center text-white shadow-lg transform active:scale-95 transition-all"
                >
                  <Briefcase size={28} />
                </button>
              </div>
              <NavItem path="/sponsor/team" icon={Users} label="Team" />
              <NavItem path="/profile" icon={User} label="Brand" />
            </>
          ) : (
            <>
              <NavItem path="/home" icon={Home} label="Home" />
              <NavItem path="/events" icon={Calendar} label="Events" />
              <div className="relative -top-5">
                <button 
                  onClick={() => navigate('/check-in')}
                  className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg transform active:scale-95 transition-all"
                >
                  <QrCode size={28} />
                </button>
              </div>
              <NavItem path="/leaderboard" icon={BarChart2} label="Rank" />
              <NavItem path="/profile" icon={User} label="Profile" />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Layout;