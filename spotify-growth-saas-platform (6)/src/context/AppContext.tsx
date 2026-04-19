import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Campaign, Package, Notification, Page } from '../types';

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  packages: Package[];
  setPackages: React.Dispatch<React.SetStateAction<Package[]>>;
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  addCampaign: (campaign: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCampaignStatus: (campaignId: string, status: Campaign['status']) => void;
  login: (email: string, password: string) => boolean;
  signup: (user: Omit<User, 'id' | 'createdAt'>) => boolean;
  logout: () => void;
}

const defaultPackages: Package[] = [
  {
    id: 'free-trial',
    name: 'Free Trial',
    price: 0,
    estimatedStreams: '1,000 - 1,500',
    features: [
      '1,000 - 1,500 Monetized streams',
      '7-day campaign delivery',
      'Official Spotify Ads implementation',
      'Free test drive for independent artists',
      'Worldwide deployment for cost efficiency'
    ]
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 49,
    estimatedStreams: '5,000 - 10,000',
    features: [
      '5,000 - 10,000 Monetized streams',
      '14-day campaign delivery',
      'Spotify Ad Platform placement (No Playlists)',
      'Royalty Eligible growth',
      'Basic analytics report'
    ]
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 149,
    estimatedStreams: '25,000 - 50,000',
    features: [
      '25,000 - 50,000 Monetized streams',
      '21-day campaign delivery',
      'Advanced Spotify Ads targeting',
      'Safe from playlist bot farms',
      'Royalty Eligible growth',
      'Detailed analytics dashboard'
    ],
    popular: true
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 349,
    estimatedStreams: '100,000 - 200,000',
    features: [
      '100,000 - 200,000 Monetized streams',
      '30-day campaign delivery',
      'Full-Scale Spotify Marquee & Ad campaigns',
      'Maximum audience conversion rate',
      'Royalty Eligible & algorithm triggers',
      'Dedicated ad campaign manager'
    ]
  }
];

const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@streamboost.com',
    name: 'Admin User',
    role: 'admin',
    genres: [],
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    email: 'artist@example.com',
    name: 'DJ Nova',
    role: 'artist',
    spotifyArtistUrl: 'https://open.spotify.com/artist/example',
    genres: ['Electronic', 'House'],
    createdAt: new Date('2024-02-15')
  },
  {
    id: '3',
    email: 'sarah@example.com',
    name: 'Sarah Rivers',
    role: 'artist',
    spotifyArtistUrl: 'https://open.spotify.com/artist/sarah',
    genres: ['Pop', 'R&B'],
    createdAt: new Date('2024-03-10')
  }
];

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    artistId: '2',
    artistName: 'DJ Nova',
    artistEmail: 'artist@example.com',
    trackUrl: 'https://open.spotify.com/track/example1',
    trackName: 'Midnight Vibes',
    genre: 'Electronic',
    packageId: 'growth',
    packageName: 'Growth',
    price: 149,
    status: 'in_progress',
    estimatedStreams: '25,000 - 50,000',
    progress: 65,
    createdAt: new Date('2024-11-01'),
    updatedAt: new Date('2024-11-15'),
    paymentStatus: 'paid'
  },
  {
    id: '2',
    artistId: '2',
    artistName: 'DJ Nova',
    artistEmail: 'artist@example.com',
    trackUrl: 'https://open.spotify.com/track/example2',
    trackName: 'Summer Dreams',
    genre: 'House',
    packageId: 'starter',
    packageName: 'Starter',
    price: 49,
    status: 'completed',
    estimatedStreams: '5,000 - 10,000',
    progress: 100,
    createdAt: new Date('2024-10-15'),
    updatedAt: new Date('2024-10-30'),
    paymentStatus: 'paid'
  },
  {
    id: '3',
    artistId: '3',
    artistName: 'Sarah Rivers',
    artistEmail: 'sarah@example.com',
    trackUrl: 'https://open.spotify.com/track/example3',
    trackName: 'City Lights',
    genre: 'Pop',
    packageId: 'pro',
    packageName: 'Pro',
    price: 349,
    status: 'processing',
    estimatedStreams: '100,000 - 200,000',
    progress: 15,
    createdAt: new Date('2024-11-10'),
    updatedAt: new Date('2024-11-12'),
    paymentStatus: 'paid'
  },
  {
    id: '4',
    artistId: '3',
    artistName: 'Sarah Rivers',
    artistEmail: 'sarah@example.com',
    trackUrl: 'https://open.spotify.com/track/example4',
    trackName: 'Dancing in the Rain',
    genre: 'Pop',
    packageId: 'growth',
    packageName: 'Growth',
    price: 149,
    status: 'submitted',
    estimatedStreams: '25,000 - 50,000',
    progress: 0,
    createdAt: new Date('2024-11-14'),
    updatedAt: new Date('2024-11-14'),
    paymentStatus: 'pending'
  }
];

const mockNotifications: Notification[] = [
  {
    id: '1',
    userId: '2',
    message: 'Your campaign "Midnight Vibes" is now in progress!',
    read: false,
    createdAt: new Date('2024-11-10')
  },
  {
    id: '2',
    userId: '2',
    message: 'Your campaign "Summer Dreams" has been completed successfully!',
    read: true,
    createdAt: new Date('2024-10-30')
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [packages, setPackages] = useState<Package[]>(defaultPackages);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [users, setUsers] = useState<User[]>(mockUsers);

  const addCampaign = (campaignData: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newCampaign: Campaign = {
      ...campaignData,
      id: String(Date.now()),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setCampaigns(prev => [newCampaign, ...prev]);
  };

  const updateCampaignStatus = (campaignId: string, status: Campaign['status']) => {
    setCampaigns(prev => prev.map(campaign => {
      if (campaign.id === campaignId) {
        const progress = status === 'completed' ? 100 : 
                        status === 'in_progress' ? Math.max(campaign.progress, 30) :
                        status === 'processing' ? Math.max(campaign.progress, 10) : 
                        campaign.progress;
        return { ...campaign, status, progress, updatedAt: new Date() };
      }
      return campaign;
    }));
  };

  const login = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email);
    if (user && password.length >= 6) {
      setCurrentUser(user);
      setCurrentPage(user.role === 'admin' ? 'admin-dashboard' : 'artist-dashboard');
      return true;
    }
    return false;
  };

  const signup = (userData: Omit<User, 'id' | 'createdAt'>): boolean => {
    if (users.some(u => u.email === userData.email)) {
      return false;
    }
    const newUser: User = {
      ...userData,
      id: String(Date.now()),
      createdAt: new Date()
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setCurrentPage('artist-dashboard');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      currentPage,
      setCurrentPage,
      campaigns,
      setCampaigns,
      packages,
      setPackages,
      notifications,
      setNotifications,
      users,
      setUsers,
      addCampaign,
      updateCampaignStatus,
      login,
      signup,
      logout
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
