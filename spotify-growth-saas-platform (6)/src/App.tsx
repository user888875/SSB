import { AppProvider, useApp } from './context/AppContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ArtistDashboard from './pages/ArtistDashboard';
import AdminDashboard from './pages/AdminDashboard';
import NewCampaign from './pages/NewCampaign';
import Profile from './pages/Profile';

function AppContent() {
  const { currentPage, currentUser } = useApp();

  // Redirect to appropriate dashboard if logged in and on auth pages
  if (currentUser && (currentPage === 'login' || currentPage === 'signup')) {
    if (currentUser.role === 'admin') {
      return <AdminDashboard />;
    }
    return <ArtistDashboard />;
  }

  // Protected routes - redirect to login if not authenticated
  const protectedPages = ['artist-dashboard', 'admin-dashboard', 'new-campaign', 'profile', 'campaign-details'];
  if (!currentUser && protectedPages.includes(currentPage)) {
    return <Login />;
  }

  // Admin-only routes
  if (currentPage === 'admin-dashboard' && currentUser?.role !== 'admin') {
    return <ArtistDashboard />;
  }

  switch (currentPage) {
    case 'home':
      return <Home />;
    case 'login':
      return <Login />;
    case 'signup':
      return <Signup />;
    case 'artist-dashboard':
      return <ArtistDashboard />;
    case 'admin-dashboard':
      return <AdminDashboard />;
    case 'new-campaign':
      return <NewCampaign />;
    case 'profile':
      return <Profile />;
    default:
      return <Home />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
      
      {/* Floating Instagram Contact Button */}
      <a
        href="https://www.instagram.com/sanii_prod/"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[9999] pointer-events-auto cursor-pointer flex items-center gap-2 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:via-purple-700 hover:to-indigo-700 text-white font-medium px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group"
        aria-label="Contact on Instagram"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:rotate-12 transition-transform duration-300"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
        <span className="font-semibold text-sm">Support</span>
      </a>
    </AppProvider>
  );
}
