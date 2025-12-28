import React from 'react';
import OrganizerProfile from './organizer/Profile';
import UserProfile from './user/Profile';
import AdminProfile from './admin/Profile';
import SponsorProfile from './sponsor/Profile';

const Profile = () => {
  const role = localStorage.getItem('userRole') || 'user';

  if (role === 'admin') {
    return <AdminProfile />;
  }
  
  if (role === 'organizer') {
    return <OrganizerProfile />;
  }

  if (role === 'sponsor') {
    return <SponsorProfile />;
  }

  return <UserProfile />;
};

export default Profile;