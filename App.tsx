import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { db } from './services/DatabaseService';
import Login from './screens/Login';
import Profile from './screens/Profile';
import Notifications from './screens/Notifications';

// User Screens
import Home from './screens/user/Home';
import Events from './screens/user/Events';
import EventDetails from './screens/user/EventDetails';
import Leaderboard from './screens/user/Leaderboard';
import EventJoined from './screens/user/EventJoined';
import CheckIn from './screens/user/CheckIn';
import ActiveEvent from './screens/user/ActiveEvent';
import UserSettings from './screens/user/Settings';
import EditProfile from './screens/user/EditProfile';
import ActivitySubmit from './screens/user/ActivitySubmit';
import InfoPage from './screens/user/InfoPage';
import UserProfile from './screens/user/Profile';
import Donate from './screens/user/Donate';
import PhotoWall from './screens/user/PhotoWall';

// Admin Screens
import AdminDashboard from './screens/admin/Dashboard';
import AdminEvents from './screens/admin/Events';
import AdminUsers from './screens/admin/Users';
import AdminSettings from './screens/admin/Settings';
import AdminReports from './screens/admin/Reports';
import AdminFullReport from './screens/admin/FullReport';
import AdminBadges from './screens/admin/Badges';
import BadgeForm from './screens/admin/BadgeForm';
import ApproveEvents from './screens/admin/ApproveEvents';
import AdminSponsorships from './screens/admin/Sponsorships';

// Organizer Screens
import OrganizerDashboard from './screens/organizer/Dashboard';
import OrganizerEvents from './screens/organizer/Events';
import OrganizerStats from './screens/organizer/Stats';
import OrganizerSettings from './screens/organizer/Settings';
import CreateEvent from './screens/organizer/CreateEvent';
import OrganizerScanner from './screens/organizer/Scanner';
import EventParticipants from './screens/organizer/EventParticipants';
import OrganizerSponsorships from './screens/organizer/Sponsorships';

// New Organizer Settings Screens
import OrgProfile from './screens/organizer/settings/OrgProfile';
import TeamMembers from './screens/organizer/settings/TeamMembers';
import EventPermissions from './screens/organizer/settings/EventPermissions';

// Sponsor Screens
import SponsorDashboard from './screens/sponsor/Dashboard';
import SponsorSponsorships from './screens/sponsor/Sponsorships';
import SponsorTeam from './screens/sponsor/Team';
import SponsorProfile from './screens/sponsor/Profile';
import SponsorSettings from './screens/sponsor/Settings';
import SponsorHistory from './screens/sponsor/History';
import SponsorCertificates from './screens/sponsor/Certificates';

// Sponsor Forms
import SponsorEventForm from './screens/sponsor/forms/SponsorEventForm';
import SponsorOrgForm from './screens/sponsor/forms/SponsorOrgForm';
import SponsorSuppliesForm from './screens/sponsor/forms/SponsorSuppliesForm';

// Using HashRouter for compatibility with static hosting environments
const App = () => {
  useEffect(() => {
    db.init();
  }, []);

  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* User Routes */}
        <Route path="/home" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route path="/events/:id/photos" element={<PhotoWall />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/donate/:eventId" element={<Donate />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/participant/profile" element={<UserProfile />} />
        <Route path="/user/settings" element={<UserSettings />} />
        <Route path="/user/edit-profile" element={<EditProfile />} />
        <Route path="/user/log-activity" element={<ActivitySubmit />} />
        <Route path="/info/:type" element={<InfoPage />} />
        <Route path="/event-joined" element={<EventJoined />} />
        <Route path="/check-in" element={<CheckIn />} />
        <Route path="/active-event" element={<ActiveEvent />} />
        
        {/* Organizer Routes */}
        <Route path="/organizer" element={<OrganizerDashboard />} />
        <Route path="/organizer/events" element={<OrganizerEvents />} />
        <Route path="/organizer/event/:id/participants" element={<EventParticipants />} />
        <Route path="/organizer/stats" element={<OrganizerStats />} />
        <Route path="/organizer/settings" element={<OrganizerSettings />} />
        <Route path="/organizer/create-event" element={<CreateEvent />} />
        <Route path="/organizer/scan" element={<OrganizerScanner />} />
        <Route path="/organizer/sponsorships" element={<OrganizerSponsorships />} />
        
        {/* Organizer Settings Sub-routes */}
        <Route path="/organizer/settings/profile" element={<OrgProfile />} />
        <Route path="/organizer/settings/team" element={<TeamMembers />} />
        <Route path="/organizer/settings/permissions" element={<EventPermissions />} />

        {/* Sponsor Routes */}
        <Route path="/sponsor" element={<SponsorDashboard />} />
        <Route path="/sponsor/sponsorships" element={<SponsorSponsorships />} />
        <Route path="/sponsor/team" element={<SponsorTeam />} />
        <Route path="/sponsor/profile" element={<SponsorProfile />} />
        <Route path="/sponsor/settings" element={<SponsorSettings />} />
        <Route path="/sponsor/history" element={<SponsorHistory />} />
        <Route path="/sponsor/certificates" element={<SponsorCertificates />} />
        
        {/* Sponsor Process Routes */}
        <Route path="/sponsor/sponsorships/event/:id" element={<SponsorEventForm />} />
        <Route path="/sponsor/sponsorships/org/:id" element={<SponsorOrgForm />} />
        <Route path="/sponsor/sponsorships/supplies/:id" element={<SponsorSuppliesForm />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/events/approve" element={<ApproveEvents />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/reports/full" element={<AdminFullReport />} />
        <Route path="/admin/badges" element={<AdminBadges />} />
        <Route path="/admin/badges/create" element={<BadgeForm />} />
        <Route path="/admin/badges/edit/:id" element={<BadgeForm />} />
        <Route path="/admin/sponsorships" element={<AdminSponsorships />} />
        
        {/* Catch all redirect to login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;