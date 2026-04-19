export interface User {
  id: string;
  email: string;
  name: string;
  role: 'artist' | 'admin';
  avatar?: string;
  spotifyArtistUrl?: string;
  genres: string[];
  createdAt: Date;
}

export interface Campaign {
  id: string;
  artistId: string;
  artistName: string;
  artistEmail: string;
  trackUrl: string;
  trackName: string;
  genre: string;
  packageId: string;
  packageName: string;
  price: number;
  status: CampaignStatus;
  coverArt?: string;
  estimatedStreams: string;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
  paymentStatus: 'pending' | 'paid' | 'refunded';
}

export type CampaignStatus = 'submitted' | 'processing' | 'in_progress' | 'completed' | 'rejected';

export interface Package {
  id: string;
  name: string;
  price: number;
  estimatedStreams: string;
  features: string[];
  popular?: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

export type Page = 'home' | 'login' | 'signup' | 'artist-dashboard' | 'admin-dashboard' | 'new-campaign' | 'campaign-details' | 'profile';
