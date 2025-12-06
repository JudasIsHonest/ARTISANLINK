export interface Service {
  name: string;
  description: string;
  price: string;
}

export interface PortfolioItem {
  id: string;
  imageUrl: string;
  description: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatarUrl: string;
  rating: number;
  comment: string;
  timestamp: number;
}

export interface RatingBreakdown {
  '5': number;
  '4': number;
  '3': number;
  '2': number;
  '1': number;
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  location: string;
  avatarUrl: string;
  verified: boolean;
  about: string;
  phone: string;
  latitude: number;
  longitude: number;
  portfolio: PortfolioItem[];
  services: Service[];
  reviews: Review[];
}

export interface Message {
  id: string;
  text: string;
  sender: 'USER' | 'WORKER';
  timestamp: number;
}

export interface Job {
  id: string;
  title: string;
  category: string;
  description: string;
  location: string;
}

export interface User {
  name: string;
  location: string;
  avatarUrl: string;
  jobs: Job[];
  phone?: string;
}

export type ScreenName = 'WELCOME' | 'DISCOVERY' | 'PROFILE' | 'USER_PROFILE' | 'REGISTRATION' | 'LOGIN' | 'SETTINGS';

export interface NavigationState {
  currentScreen: ScreenName;
  selectedWorkerId?: string;
}