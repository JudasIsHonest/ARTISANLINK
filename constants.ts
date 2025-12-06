import { Worker, User } from './types';

export const WORKERS: Worker[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    role: 'Dentist',
    location: 'Downtown, Lagos',
    verified: true,
    phone: '+2348012345678',
    latitude: 6.4531,
    longitude: 3.3958,
    avatarUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop',
    about: 'Dedicated and compassionate dentist with over 10 years of experience in providing comprehensive dental care. Committed to helping patients achieve and maintain optimal oral health.',
    portfolio: [],
    services: [
      { name: 'Dental Cleaning', description: 'Professional cleaning to remove plaque and tartar.', price: '₦15,000' },
      { name: 'Teeth Whitening', description: 'Brighten your smile with our professional whitening services.', price: '₦30,000' },
    ],
    reviews: [
        { id: 'r1', authorName: 'Aisha Bello', authorAvatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop', rating: 5, comment: 'Dr. Reed is fantastic! Very professional and made me feel comfortable throughout the entire process. Highly recommend.', timestamp: Date.now() - 86400000 },
        { id: 'r2', authorName: 'Tunde Adebayo', authorAvatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop', rating: 4, comment: 'Great service and a very clean facility. The waiting time was a bit long, but the quality of care was worth it.', timestamp: Date.now() - 172800000 },
    ],
  },
  {
    id: '2',
    name: 'Mark Johnson',
    role: 'Plumber',
    location: 'Ikeja, Lagos',
    verified: true,
    phone: '+2348023456789',
    latitude: 6.60,
    longitude: 3.35,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop',
    about: 'Reliable and licensed plumber with expertise in residential and commercial plumbing systems. Available 24/7 for emergency repairs.',
    portfolio: [],
    services: [
      { name: 'Leak Repair', description: 'Quick and efficient repair of leaky pipes and faucets.', price: 'Starting from ₦8,000' },
      { name: 'Drain Unclogging', description: 'Clearing clogged drains to restore proper flow.', price: '₦10,000' },
    ],
    reviews: [
        { id: 'r3', authorName: 'Chinedu Okafor', authorAvatarUrl: 'https://images.unsplash.com/photo-1607346256330-724e3a21c38a?q=80&w=1887&auto=format&fit=crop', rating: 5, comment: 'Mark was a lifesaver! He arrived within 30 minutes for an emergency call and fixed the burst pipe quickly. Very professional.', timestamp: Date.now() - 43200000 },
    ],
  },
  {
    id: '3',
    name: 'Sarah Chen',
    role: 'Electrician',
    location: 'Lekki Phase 1',
    verified: true,
    phone: '+2348034567890',
    latitude: 6.44,
    longitude: 3.47,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop',
    about: 'Certified electrician specializing in safe and efficient electrical installations, repairs, and maintenance for homes and businesses.',
    portfolio: [],
    services: [
      { name: 'Full House Wiring', description: 'Complete electrical wiring for new and renovated buildings.', price: 'Starting from ₦50,000' },
      { name: 'Inverter Installation', description: 'Installation of solar inverters and battery systems.', price: 'Starting from ₦25,000' },
    ],
    reviews: [],
  },
  {
    id: '4',
    name: 'Dr. Ben Carter',
    role: 'Therapist',
    location: 'Victoria Island, Lagos',
    verified: true,
    phone: '+2348045678901',
    latitude: 6.4284,
    longitude: 3.4216,
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop',
    about: 'Licensed therapist providing counseling services to individuals and couples. My approach is empathetic, client-centered, and tailored to your unique needs.',
    portfolio: [],
    services: [
      { name: 'Individual Session', description: 'One-on-one therapy session.', price: '₦20,000 / hour' },
      { name: 'Couples Counseling', description: 'Counseling for partners to improve their relationship.', price: '₦30,000 / hour' },
    ],
    reviews: [
      { id: 'r4', authorName: 'Funmilayo Ojo', authorAvatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop', rating: 5, comment: "Dr. Carter is an exceptional therapist. He creates a safe and supportive environment. I've made significant progress since starting our sessions.", timestamp: Date.now() - 259200000 },
    ],
  }
];

export const CATEGORIES = [
  "All",
  "Dentist",
  "Plumber",
  "Electrician",
  "Therapist",
];

export const DEFAULT_USER: User = {
    name: 'John Doe',
    location: 'Lagos, Nigeria',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1780&auto=format&fit=crop',
    jobs: [],
};
