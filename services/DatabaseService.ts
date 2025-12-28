import { Event, User, LeaderboardEntry, Badge } from '../types';
import { MOCK_EVENTS, CURRENT_USER, MOCK_LEADERBOARD } from '../constants';

const KEYS = {
  EVENTS: 'actio_events',
  USER: 'actio_current_user',
  USERS_DB: 'actio_users_db',
  LEADERBOARD: 'actio_leaderboard',
  PARTICIPATIONS: 'actio_participations',
  BADGES: 'actio_badges',
  SPONSORSHIPS: 'actio_sponsorships'
};

export const db = {
  // Initialize and Seed Data
  init: () => {
    if (!localStorage.getItem(KEYS.EVENTS)) {
      const seededEvents = MOCK_EVENTS.map(e => ({ ...e, organizerId: 'u_org', comments: [] }));
      localStorage.setItem(KEYS.EVENTS, JSON.stringify(seededEvents));
    }
    if (!localStorage.getItem(KEYS.LEADERBOARD)) {
      localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(MOCK_LEADERBOARD));
    }
    if (!localStorage.getItem(KEYS.USERS_DB)) {
       const initialUsers = [
         { ...CURRENT_USER, password: 'password', id: 'u1' },
         { email: 'org@test.com', name: 'Maria Org', role: 'organizer', password: 'password', avatar: 'https://picsum.photos/id/64/200/200', id: 'u_org' },
         { email: 'admin@test.com', name: 'Admin User', role: 'admin', password: 'password', avatar: 'https://picsum.photos/id/2/200/200', id: 'u_admin' },
         { email: 'sponsor@test.com', name: 'TechCorp', role: 'sponsor', password: 'password', avatar: 'https://picsum.photos/id/60/200/200', id: 'u_sponsor' }
       ];
       localStorage.setItem(KEYS.USERS_DB, JSON.stringify(initialUsers));
    }
    if (!localStorage.getItem(KEYS.BADGES)) {
        const initialBadges = [
            { id: 'b1', name: 'Eco-Warrior', description: 'Attended 10 events', icon: '🌿', earned: false },
            { id: 'b2', name: 'Trash Titan', description: 'Collected 50kg trash', icon: '🦾', earned: false },
            { id: 'b3', name: 'Early Bird', description: 'Joined 5 morning events', icon: '🌅', earned: false },
            { id: 'b4', name: 'Community Hero', description: 'Hosted 3 events', icon: '⭐', earned: false }
        ];
        localStorage.setItem(KEYS.BADGES, JSON.stringify(initialBadges));
    }
    if (!localStorage.getItem(KEYS.SPONSORSHIPS)) {
        const initialSponsorships = [
            { id: 's1', sponsorId: 'u_sponsor', sponsorName: 'TechCorp', type: 'Event', targetId: 'e1', targetName: 'Coastal Cleanup', amount: 500, status: 'Active', date: '2024-10-24' },
            { id: 's2', sponsorId: 'u_sponsor', sponsorName: 'TechCorp', type: 'Supplies', targetId: 'e2', targetName: 'Park Restoration', amount: 200, status: 'Pending', date: '2024-10-26' }
        ];
        localStorage.setItem(KEYS.SPONSORSHIPS, JSON.stringify(initialSponsorships));
    }
  },

  // --- EVENTS ---
  getEvents: async (): Promise<Event[]> => {
    await new Promise(r => setTimeout(r, 400));
    const data = localStorage.getItem(KEYS.EVENTS);
    return data ? JSON.parse(data) : [];
  },

  getEventsByOrganizer: async (userId: string): Promise<Event[]> => {
      await new Promise(r => setTimeout(r, 400));
      const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
      return events.filter((e: any) => e.organizerId === userId);
  },

  getEventById: async (id: string): Promise<Event | undefined> => {
    await new Promise(r => setTimeout(r, 200));
    const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
    return events.find((e: Event) => e.id === id);
  },

  createEvent: async (eventData: Partial<Event>): Promise<void> => {
    await new Promise(r => setTimeout(r, 500));
    const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
    const currentUser = JSON.parse(localStorage.getItem(KEYS.USER) || '{}');
    
    const newEvent = {
        ...eventData,
        id: 'e' + Date.now(),
        attendees: 0,
        status: 'upcoming',
        image: eventData.image || `https://picsum.photos/800/400?random=${Date.now()}`,
        organizer: currentUser.name || 'Organizer', // Auto-set from session
        organizerId: currentUser.id, // Auto-set from session
        comments: []
    };
    
    events.unshift(newEvent);
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(events));
  },

  updateEvent: async (id: string, updates: Partial<Event>): Promise<void> => {
     await new Promise(r => setTimeout(r, 300));
     const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
     const index = events.findIndex((e: Event) => e.id === id);
     if (index !== -1) {
         events[index] = { ...events[index], ...updates };
         localStorage.setItem(KEYS.EVENTS, JSON.stringify(events));
     }
  },

  deleteEvent: async (id: string): Promise<void> => {
    await new Promise(r => setTimeout(r, 300));
    let events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
    events = events.filter((e: Event) => e.id !== id);
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(events));
  },

  // --- INTERACTION: COMMENTS & PHOTOS ---
  addComment: async (eventId: string, text: string) => {
      const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
      const currentUser = JSON.parse(localStorage.getItem(KEYS.USER) || '{}');
      const idx = events.findIndex((e: any) => e.id === eventId);
      
      if (idx !== -1 && currentUser.id) {
          if (!events[idx].comments) events[idx].comments = [];
          events[idx].comments.push({
              id: Date.now(),
              userId: currentUser.id,
              user: currentUser.name,
              avatar: currentUser.avatar,
              text: text,
              time: 'Just now'
          });
          localStorage.setItem(KEYS.EVENTS, JSON.stringify(events));
      }
  },

  uploadEventPhoto: async (eventId: string, type: 'before' | 'after', base64: string) => {
      const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
      const idx = events.findIndex((e: any) => e.id === eventId);
      if (idx !== -1) {
          if (!events[idx].gallery) events[idx].gallery = { before: [], after: [] };
          events[idx].gallery[type].unshift(base64);
          localStorage.setItem(KEYS.EVENTS, JSON.stringify(events));
      }
  },

  // --- USERS & AUTH ---
  getAllUsers: async (): Promise<User[]> => {
    await new Promise(r => setTimeout(r, 400));
    return JSON.parse(localStorage.getItem(KEYS.USERS_DB) || '[]');
  },

  login: async (email: string): Promise<User | null> => {
    await new Promise(r => setTimeout(r, 800));
    const users = JSON.parse(localStorage.getItem(KEYS.USERS_DB) || '[]');
    const user = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
    
    if (user) {
        localStorage.setItem(KEYS.USER, JSON.stringify(user));
        localStorage.setItem('userRole', user.role); 
        return user;
    }
    return null;
  },

  register: async (userData: any): Promise<User> => {
    await new Promise(r => setTimeout(r, 800));
    const users = JSON.parse(localStorage.getItem(KEYS.USERS_DB) || '[]');
    
    const newUser = {
        id: 'u' + Date.now(),
        points: 0,
        level: 'Newbie',
        stats: { eventsAttended: 0, trashCollected: 0, volunteerHours: 0 },
        avatar: `https://ui-avatars.com/api/?name=${userData.name}&background=random`,
        ...userData
    };
    
    users.push(newUser);
    localStorage.setItem(KEYS.USERS_DB, JSON.stringify(users));
    
    localStorage.setItem(KEYS.USER, JSON.stringify(newUser));
    localStorage.setItem('userRole', newUser.role);
    
    return newUser;
  },
  
  getCurrentUser: (): User | null => {
      const u = localStorage.getItem(KEYS.USER);
      return u ? JSON.parse(u) : null;
  },

  updateUser: async (updates: Partial<User>) => {
      await new Promise(r => setTimeout(r, 600));
      const currentUser = JSON.parse(localStorage.getItem(KEYS.USER) || '{}');
      if (!currentUser.id) return;

      const users = JSON.parse(localStorage.getItem(KEYS.USERS_DB) || '[]');
      const index = users.findIndex((u: any) => u.id === currentUser.id);
      
      if (index !== -1) {
          const updatedUser = { ...users[index], ...updates };
          users[index] = updatedUser;
          localStorage.setItem(KEYS.USERS_DB, JSON.stringify(users));
          localStorage.setItem(KEYS.USER, JSON.stringify(updatedUser)); // Update session
      }
  },

  logout: () => {
      localStorage.removeItem(KEYS.USER);
      localStorage.removeItem('userRole');
  },

  // --- PARTICIPATION & CHECKOUT ---
  joinEvent: async (eventId: string) => {
     const currentUser = JSON.parse(localStorage.getItem(KEYS.USER) || '{}');
     if (!currentUser.id) return;

     const participations = JSON.parse(localStorage.getItem(KEYS.PARTICIPATIONS) || '[]');
     const exists = participations.find((p: any) => p.eventId === eventId && p.userId === currentUser.id);
     if (exists) return;

     participations.push({ 
         eventId, 
         userId: currentUser.id, 
         date: new Date().toLocaleDateString(), 
         status: 'registered'
     });
     localStorage.setItem(KEYS.PARTICIPATIONS, JSON.stringify(participations));
     
     const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
     const eventIndex = events.findIndex((e: any) => e.id === eventId);
     if(eventIndex > -1) {
         events[eventIndex].attendees += 1;
         localStorage.setItem(KEYS.EVENTS, JSON.stringify(events));
     }
  },

  submitActivityLog: async (eventId: string, data: { bags: number, weight: number, durationHrs: number }) => {
      await new Promise(r => setTimeout(r, 800));
      const currentUser = JSON.parse(localStorage.getItem(KEYS.USER) || '{}');
      if (!currentUser.id) return;

      // 1. Update Participation Status
      const participations = JSON.parse(localStorage.getItem(KEYS.PARTICIPATIONS) || '[]');
      const partIdx = participations.findIndex((p: any) => p.eventId === eventId && p.userId === currentUser.id);
      if (partIdx !== -1) {
          participations[partIdx].status = 'completed';
          participations[partIdx].data = data;
          localStorage.setItem(KEYS.PARTICIPATIONS, JSON.stringify(participations));
      }

      // 2. Update User Stats (Points, Hours, Trash)
      const users = JSON.parse(localStorage.getItem(KEYS.USERS_DB) || '[]');
      const userIdx = users.findIndex((u: any) => u.id === currentUser.id);
      if (userIdx !== -1) {
          const u = users[userIdx];
          // Calculate points: 50 per bag, 100 per hour
          const earnedPoints = (data.bags * 50) + (Math.ceil(data.durationHrs) * 100);
          
          u.stats.eventsAttended += 1;
          u.stats.trashCollected += data.weight;
          u.stats.volunteerHours += data.durationHrs;
          u.points += earnedPoints;
          
          // Level up logic (simple)
          if (u.points > 5000) u.level = 'Earth Guardian';
          else if (u.points > 1000) u.level = 'Eco-Warrior';

          users[userIdx] = u;
          localStorage.setItem(KEYS.USERS_DB, JSON.stringify(users));
          
          // Update session user
          localStorage.setItem(KEYS.USER, JSON.stringify(u));
      }

      // 3. Update Global Leaderboard
      const leaderboard = JSON.parse(localStorage.getItem(KEYS.LEADERBOARD) || '[]');
      // Simple logic: check if user is in leaderboard, update score, re-sort
      const lbIdx = leaderboard.findIndex((e: any) => e.userId === currentUser.id);
      if (lbIdx !== -1) {
          leaderboard[lbIdx].points = users[userIdx].points;
      } else {
          leaderboard.push({
              rank: 99,
              userId: currentUser.id,
              name: currentUser.name,
              avatar: currentUser.avatar,
              points: users[userIdx].points
          });
      }
      // Sort and re-rank
      leaderboard.sort((a: any, b: any) => b.points - a.points);
      leaderboard.forEach((e: any, i: number) => e.rank = i + 1);
      localStorage.setItem(KEYS.LEADERBOARD, JSON.stringify(leaderboard));
  },

  getParticipantsForEvent: async (eventId: string) => {
      await new Promise(r => setTimeout(r, 400));
      const participations = JSON.parse(localStorage.getItem(KEYS.PARTICIPATIONS) || '[]');
      const users = JSON.parse(localStorage.getItem(KEYS.USERS_DB) || '[]');
      
      const eventParts = participations.filter((p: any) => p.eventId === eventId);
      
      return eventParts.map((p: any) => {
          const u = users.find((user: any) => user.id === p.userId);
          return u ? { ...u, status: p.status, collectionData: p.data } : null;
      }).filter(Boolean);
  },

  getUserHistory: async () => {
     await new Promise(r => setTimeout(r, 400));
     const currentUser = JSON.parse(localStorage.getItem(KEYS.USER) || '{}');
     if (!currentUser.id) return [];

     const participations = JSON.parse(localStorage.getItem(KEYS.PARTICIPATIONS) || '[]');
     const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
     
     const userParts = participations.filter((p: any) => p.userId === currentUser.id);
     
     return userParts.map((p: any) => {
         const evt = events.find((e: any) => e.id === p.eventId);
         const trash = p.data ? `${p.data.weight}kg` : '0kg';
         const duration = p.data ? `${p.data.durationHrs}h` : '0h';
         
         return { 
             id: p.eventId, 
             title: evt?.title || 'Unknown Event', 
             date: evt?.date || p.date,
             points: p.status === 'completed' ? 200 : 0, // Mock points for history view
             duration: duration,
             collected: trash
         };
     }).reverse();
  },

  getLeaderboard: async (): Promise<LeaderboardEntry[]> => {
    await new Promise(r => setTimeout(r, 300));
    return JSON.parse(localStorage.getItem(KEYS.LEADERBOARD) || '[]');
  },

  // --- BADGES ---
  getBadges: async (): Promise<Badge[]> => {
      await new Promise(r => setTimeout(r, 300));
      return JSON.parse(localStorage.getItem(KEYS.BADGES) || '[]');
  },

  createBadge: async (badge: Partial<Badge>): Promise<void> => {
      const badges = JSON.parse(localStorage.getItem(KEYS.BADGES) || '[]');
      const newBadge = { ...badge, id: 'b' + Date.now(), earned: false };
      badges.push(newBadge);
      localStorage.setItem(KEYS.BADGES, JSON.stringify(badges));
  },

  // --- SPONSORSHIPS ---
  getSponsorships: async () => {
      await new Promise(r => setTimeout(r, 400));
      return JSON.parse(localStorage.getItem(KEYS.SPONSORSHIPS) || '[]');
  },

  getSponsorshipsBySponsor: async (sponsorId: string) => {
      await new Promise(r => setTimeout(r, 400));
      const all = JSON.parse(localStorage.getItem(KEYS.SPONSORSHIPS) || '[]');
      return all.filter((s: any) => s.sponsorId === sponsorId);
  },

  createSponsorship: async (data: any) => {
      await new Promise(r => setTimeout(r, 600));
      const list = JSON.parse(localStorage.getItem(KEYS.SPONSORSHIPS) || '[]');
      const currentUser = JSON.parse(localStorage.getItem(KEYS.USER) || '{}');
      
      const newSponsorship = { 
          ...data, 
          id: 's' + Date.now(), 
          status: 'Active', // Auto-approve for demo
          date: new Date().toLocaleDateString(),
          sponsorId: currentUser.id, // Link to current user
          sponsorName: currentUser.name || 'Sponsor'
      };
      
      list.push(newSponsorship);
      localStorage.setItem(KEYS.SPONSORSHIPS, JSON.stringify(list));
  },

  // --- GLOBAL STATS ---
  getGlobalStats: async () => {
      await new Promise(r => setTimeout(r, 500));
      const events = JSON.parse(localStorage.getItem(KEYS.EVENTS) || '[]');
      const users = JSON.parse(localStorage.getItem(KEYS.USERS_DB) || '[]');
      const sponsorships = JSON.parse(localStorage.getItem(KEYS.SPONSORSHIPS) || '[]');
      
      const totalEvents = events.length;
      const totalUsers = users.length;
      
      // Calculate real total collected from user stats
      const trashCollected = users.reduce((acc: number, u: any) => acc + (u.stats?.trashCollected || 0), 0);
      const volunteerHours = users.reduce((acc: number, u: any) => acc + (u.stats?.volunteerHours || 0), 0);

      return { totalEvents, totalUsers, trashCollected: Math.round(trashCollected), volunteerHours: Math.round(volunteerHours), activeSponsorships: sponsorships.length };
  }
};