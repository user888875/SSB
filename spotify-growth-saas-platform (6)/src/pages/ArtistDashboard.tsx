import { useApp } from '../context/AppContext';
import Logo from '../components/Logo';
import { 
  Music, 
  Plus, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  LogOut,
  Bell,
  Settings,
  BarChart3,
  Disc3,
  ChevronRight,
  User
} from 'lucide-react';

export default function ArtistDashboard() {
  const { currentUser, campaigns, setCurrentPage, logout, notifications } = useApp();

  const userCampaigns = campaigns.filter(c => c.artistId === currentUser?.id);
  const activeCampaigns = userCampaigns.filter(c => ['submitted', 'processing', 'in_progress'].includes(c.status));
  const completedCampaigns = userCampaigns.filter(c => c.status === 'completed');
  const totalStreams = completedCampaigns.reduce((acc) => acc + 35000, 0); // Mock calculation

  const unreadNotifications = notifications.filter(n => n.userId === currentUser?.id && !n.read);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'processing': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'in_progress': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'completed': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'rejected': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted': return <Clock className="w-4 h-4" />;
      case 'processing': return <Disc3 className="w-4 h-4 animate-spin" style={{ animationDuration: '3s' }} />;
      case 'in_progress': return <TrendingUp className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const formatStatus = (status: string) => {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-slate-900/50 border-r border-slate-800/50 p-6 hidden lg:block">
        <div className="flex items-center mb-8 cursor-pointer" onClick={() => setCurrentPage('home')}>
          <Logo size="md" />
        </div>

        <nav className="space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <BarChart3 className="w-5 h-5" />
            Dashboard
          </button>
          <button 
            onClick={() => setCurrentPage('new-campaign')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800/50 transition-colors"
          >
            <Plus className="w-5 h-5" />
            New Campaign
          </button>
          <button 
            onClick={() => setCurrentPage('profile')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800/50 transition-colors"
          >
            <User className="w-5 h-5" />
            Profile
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800/50 transition-colors">
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-4 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, {currentUser?.name}</h1>
            <p className="text-slate-400">Here's what's happening with your campaigns</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-5 h-5" />
              {unreadNotifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                  {unreadNotifications.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setCurrentPage('new-campaign')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all shadow-lg shadow-emerald-500/25"
            >
              <Plus className="w-5 h-5" />
              New Campaign
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { 
              label: 'Active Campaigns', 
              value: activeCampaigns.length, 
              icon: <TrendingUp className="w-6 h-6" />,
              color: 'from-emerald-500 to-cyan-500'
            },
            { 
              label: 'Completed', 
              value: completedCampaigns.length, 
              icon: <CheckCircle className="w-6 h-6" />,
              color: 'from-green-500 to-emerald-500'
            },
            { 
              label: 'Total Streams', 
              value: `${(totalStreams / 1000).toFixed(0)}K`, 
              icon: <BarChart3 className="w-6 h-6" />,
              color: 'from-purple-500 to-pink-500'
            },
            { 
              label: 'Total Invested', 
              value: `$${userCampaigns.reduce((acc, c) => acc + c.price, 0)}`, 
              icon: <Disc3 className="w-6 h-6" />,
              color: 'from-orange-500 to-red-500'
            }
          ].map((stat, index) => (
            <div key={index} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 text-white`}>
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Active Campaigns */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Active Campaigns</h2>
            <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          {activeCampaigns.length === 0 ? (
            <div className="p-12 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
              <Disc3 className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No active campaigns</h3>
              <p className="text-slate-400 mb-6">Start your first campaign to grow your Spotify streams</p>
              <button 
                onClick={() => setCurrentPage('new-campaign')}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-cyan-600 transition-all"
              >
                Create Campaign
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {activeCampaigns.map(campaign => (
                <div key={campaign.id} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-emerald-500/30 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                        <Music className="w-8 h-8 text-slate-500" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{campaign.trackName}</h3>
                        <p className="text-slate-400 text-sm">{campaign.genre} • {campaign.packageName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border ${getStatusColor(campaign.status)}`}>
                        {getStatusIcon(campaign.status)}
                        {formatStatus(campaign.status)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-white font-medium">{campaign.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full transition-all duration-500"
                        style={{ width: `${campaign.progress}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm mt-2">
                      <span className="text-slate-500">Est. streams: {campaign.estimatedStreams}</span>
                      <span className="text-slate-500">
                        {campaign.createdAt.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Completed Campaigns */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Completed Campaigns</h2>
          </div>
          {completedCampaigns.length === 0 ? (
            <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-center">
              <p className="text-slate-400">No completed campaigns yet</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {completedCampaigns.map(campaign => (
                <div key={campaign.id} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-green-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{campaign.trackName}</h3>
                        <p className="text-slate-400 text-sm">{campaign.genre} • {campaign.packageName}</p>
                        <p className="text-green-400 text-sm mt-1">
                          Delivered: {campaign.estimatedStreams} streams
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 text-sm">
                        Completed {campaign.updatedAt.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800/50 px-4 py-3">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1 text-emerald-400">
            <BarChart3 className="w-6 h-6" />
            <span className="text-xs">Dashboard</span>
          </button>
          <button 
            onClick={() => setCurrentPage('new-campaign')}
            className="flex flex-col items-center gap-1 text-slate-400"
          >
            <Plus className="w-6 h-6" />
            <span className="text-xs">New</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <Bell className="w-6 h-6" />
            <span className="text-xs">Alerts</span>
          </button>
          <button 
            onClick={logout}
            className="flex flex-col items-center gap-1 text-slate-400"
          >
            <LogOut className="w-6 h-6" />
            <span className="text-xs">Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
