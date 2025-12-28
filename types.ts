export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin' | 'organizer' | 'sponsor';
  points: number;
  level: string;
  location?: string;
  bio?: string;
  stats: {
    eventsAttended: number;
    trashCollected: number; // in kg
    volunteerHours: number;
  };
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  category: 'Beach' | 'Park' | 'Urban' | 'Forest';
  image: string;
  organizer: string;
  organizerId?: string; // Link to organizer user
  attendees: number;
  maxAttendees: number;
  status: 'upcoming' | 'ongoing' | 'completed';
  // New fields
  sponsors?: { name: string; logo?: string }[];
  collaborators?: string[];
  fundraising?: {
    goal: number;
    raised: number;
    currency: string;
  };
  gallery?: {
    before: string[];
    after: string[];
  };
  comments?: {
    id: number;
    userId: string;
    user: string;
    avatar: string;
    text: string;
    time: string;
  }[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  points: number;
}