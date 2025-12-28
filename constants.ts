import { Event, LeaderboardEntry, User } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Chen',
  email: 'alex.chen@example.com',
  avatar: 'https://picsum.photos/id/64/200/200',
  role: 'user',
  points: 1250,
  level: 'Eco-Warrior',
  stats: {
    eventsAttended: 12,
    trashCollected: 128,
    volunteerHours: 42,
  },
};

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Coastal Cleanup at Marina Beach',
    description: 'Join us for a morning of community and conservation at our annual Coastal Cleanup! Help us protect our marine life.',
    date: 'Oct 26, 2024',
    time: '9:00 AM',
    location: 'Marina Beach, Main Entrance',
    category: 'Beach',
    image: 'https://picsum.photos/id/16/800/400',
    organizer: 'Green Warriors',
    attendees: 28,
    maxAttendees: 50,
    status: 'upcoming',
    sponsors: [{ name: 'OceanSaver Inc.', logo: 'https://picsum.photos/id/1/50/50' }, { name: 'Local Coffee Co.' }],
    collaborators: ['City Council', 'Marine Bio Lab'],
    fundraising: {
      goal: 500,
      raised: 250,
      currency: 'TND'
    },
    gallery: {
      before: [
        'https://picsum.photos/id/93/400/400', 
        'https://picsum.photos/id/175/400/400', 
        'https://picsum.photos/id/274/400/400'
      ],
      after: [
        'https://picsum.photos/id/16/400/400',
        'https://picsum.photos/id/28/400/400', 
        'https://picsum.photos/id/54/400/400',
        'https://picsum.photos/id/42/400/400'
      ]
    }
  },
  {
    id: 'e2',
    title: 'Park Restoration Project',
    description: 'Help us restore the local park by planting native species and removing invasive weeds.',
    date: 'Nov 3, 2024',
    time: '10:00 AM',
    location: 'Greenwood Park',
    category: 'Park',
    image: 'https://picsum.photos/id/28/800/400',
    organizer: 'City Parks Dept',
    attendees: 15,
    maxAttendees: 30,
    status: 'upcoming',
    collaborators: ['Eco Students Club'],
    fundraising: {
        goal: 1000,
        raised: 150,
        currency: 'USD'
      },
    gallery: {
      before: ['https://picsum.photos/id/29/400/400'],
      after: []
    }
  },
  {
    id: 'e3',
    title: 'Community Recycling Drive',
    description: 'Bring your recyclables and learn about proper sorting techniques.',
    date: 'Nov 9, 2024',
    time: '11:00 AM',
    location: 'City Hall Parking Lot',
    category: 'Urban',
    image: 'https://picsum.photos/id/12/800/400',
    organizer: 'Eco Allies',
    attendees: 42,
    maxAttendees: 100,
    status: 'upcoming',
  },
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, userId: 'u2', name: 'Alex Johnson', avatar: 'https://picsum.photos/id/91/200/200', points: 25480 },
  { rank: 2, userId: 'u3', name: 'Ben Carter', avatar: 'https://picsum.photos/id/129/200/200', points: 21990 },
  { rank: 3, userId: 'u4', name: 'Olivia C.', avatar: 'https://picsum.photos/id/338/200/200', points: 19830 },
  { rank: 4, userId: 'u5', name: 'Sophia Lee', avatar: 'https://picsum.photos/id/65/200/200', points: 19830 },
  { rank: 5, userId: 'u6', name: 'David Kim', avatar: 'https://picsum.photos/id/61/200/200', points: 17540 },
  { rank: 6, userId: 'u7', name: 'Mia Garcia', avatar: 'https://picsum.photos/id/88/200/200', points: 16210 },
];