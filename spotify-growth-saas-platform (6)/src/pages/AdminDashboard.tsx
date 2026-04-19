import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CampaignStatus } from '../types';
import Logo from '../components/Logo';
import { 
  Music, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  LogOut,
  Settings,
  Disc3,
  Search,
  Filter,
  ChevronDown,
  Edit,
  Trash2,
  Eye,
  Send,
  Package
} from 'lucide-react';

export default function AdminDashboard() {
  const { 
    campaigns, 
    users, 
    packages,
    logout, 
    updateCampaignStatus,
    setCurrentPage,
    setUsers 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'campaigns' | 'users' | 'packages'>('campaigns');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationUserId, setNotificationUserId] = useState('');

  const totalRevenue = campaigns.filter(c => c.paymentStatus === 'paid').reduce((acc, c) => acc + c.price, 0);
  const activeCampaigns = campaigns.filter(c => ['submitted', 'processing', 'in_progress'].includes(c.status));
  const pendingCampaigns = campaigns.filter(c => c.status === 'submitted');

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.trackName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.artistName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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

  

  const handleStatusChange = (campaignId: string, newStatus: CampaignStatus) => {
    updateCampaignStatus(campaignId, newStatus);
  };

  const handleSendNotification = () => {
    // Mock sending notification
    alert(`Notification sent to user: ${notificationMessage}`);
    setShowNotificationModal(false);
    setNotificationMessage('');
    setNotificationUserId('');
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(prev => prev.filter(u => u.id !== userId));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="flex items-center justify-between px-4 lg:px-8 h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Logo size="md" />
            <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-purple-500/20 text-purple-400 rounded-full">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowNotificationModal(true)}
              className="p-2 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-white transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button 
              onClick={logout}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="p-4 lg:p-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-slate-400">Manage campaigns, users, and platform settings</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { 
              label: 'Total Revenue', 
              value: `$${totalRevenue.toLocaleString()}`, 
              icon: <DollarSign className="w-6 h-6" />,
              color: 'from-green-500 to-emerald-500',
              change: '+12%'
            },
            { 
              label: 'Active Campaigns', 
              value: activeCampaigns.length, 
              icon: <TrendingUp className="w-6 h-6" />,
              color: 'from-blue-500 to-cyan-500',
              change: '+3'
            },
            { 
              label: 'Total Users', 
              value: users.filter(u => u.role === 'artist').length, 
              icon: <Users className="w-6 h-6" />,
              color: 'from-purple-500 to-pink-500',
              change: '+5'
            },
            { 
              label: 'Pending Review', 
              value: pendingCampaigns.length, 
              icon: <Clock className="w-6 h-6" />,
              color: 'from-yellow-500 to-orange-500',
              change: 'Action needed'
            }
          ].map((stat, index) => (
            <div key={index} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
                <span className="text-sm text-emerald-400">{stat.change}</span>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'campaigns', label: 'Campaigns', icon: <Disc3 className="w-4 h-4" /> },
            { id: 'users', label: 'Users', icon: <Users className="w-4 h-4" /> },
            { id: 'packages', label: 'Packages', icon: <Package className="w-4 h-4" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'text-slate-400 hover:bg-slate-800/50'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Campaigns Tab */}
        {activeTab === 'campaigns' && (
          <div>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search campaigns..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-10 pr-8 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-white appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="all">All Status</option>
                  <option value="submitted">Submitted</option>
                  <option value="processing">Processing</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="rejected">Rejected</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              </div>
            </div>

            {/* Campaigns Table */}
            <div className="rounded-2xl bg-slate-800/50 border border-slate-700/50 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700/50">
                      <th className="text-left text-sm font-medium text-slate-400 p-4">Track</th>
                      <th className="text-left text-sm font-medium text-slate-400 p-4">Artist</th>
                      <th className="text-left text-sm font-medium text-slate-400 p-4">Package</th>
                      <th className="text-left text-sm font-medium text-slate-400 p-4">Status</th>
                      <th className="text-left text-sm font-medium text-slate-400 p-4">Progress</th>
                      <th className="text-left text-sm font-medium text-slate-400 p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCampaigns.map(campaign => (
                      <tr key={campaign.id} className="border-b border-slate-700/50 last:border-0 hover:bg-slate-700/20">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                              <Music className="w-5 h-5 text-slate-500" />
                            </div>
                            <div>
                              <div className="font-medium text-white">{campaign.trackName}</div>
                              <div className="text-sm text-slate-500">{campaign.genre}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="text-white">{campaign.artistName}</div>
                          <div className="text-sm text-slate-500">{campaign.artistEmail}</div>
                        </td>
                        <td className="p-4">
                          <div className="text-white">{campaign.packageName}</div>
                          <div className="text-sm text-slate-500">${campaign.price}</div>
                        </td>
                        <td className="p-4">
                          <select
                            value={campaign.status}
                            onChange={(e) => handleStatusChange(campaign.id, e.target.value as CampaignStatus)}
                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border ${getStatusColor(campaign.status)} bg-transparent appearance-none cursor-pointer`}
                          >
                            <option value="submitted">Submitted</option>
                            <option value="processing">Processing</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="rejected">Rejected</option>
                          </select>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden w-24">
                              <div 
                                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                                style={{ width: `${campaign.progress}%` }}
                              />
                            </div>
                            <span className="text-sm text-slate-400">{campaign.progress}%</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <button 
                              className="p-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-white transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="rounded-2xl bg-slate-800/50 border border-slate-700/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700/50">
                    <th className="text-left text-sm font-medium text-slate-400 p-4">User</th>
                    <th className="text-left text-sm font-medium text-slate-400 p-4">Role</th>
                    <th className="text-left text-sm font-medium text-slate-400 p-4">Genres</th>
                    <th className="text-left text-sm font-medium text-slate-400 p-4">Joined</th>
                    <th className="text-left text-sm font-medium text-slate-400 p-4">Campaigns</th>
                    <th className="text-left text-sm font-medium text-slate-400 p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id} className="border-b border-slate-700/50 last:border-0 hover:bg-slate-700/20">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-semibold">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium text-white">{user.name}</div>
                            <div className="text-sm text-slate-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin' 
                            ? 'bg-purple-500/20 text-purple-400' 
                            : 'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {user.genres.slice(0, 2).map(genre => (
                            <span key={genre} className="px-2 py-0.5 bg-slate-700 rounded text-xs text-slate-300">
                              {genre}
                            </span>
                          ))}
                          {user.genres.length > 2 && (
                            <span className="px-2 py-0.5 bg-slate-700 rounded text-xs text-slate-300">
                              +{user.genres.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-slate-400">
                        {user.createdAt.toLocaleDateString()}
                      </td>
                      <td className="p-4 text-white">
                        {campaigns.filter(c => c.artistId === user.id).length}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => {
                              setNotificationUserId(user.id);
                              setShowNotificationModal(true);
                            }}
                            className="p-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-white transition-colors"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                          {user.role !== 'admin' && (
                            <button 
                              onClick={() => handleDeleteUser(user.id)}
                              className="p-2 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Packages Tab */}
        {activeTab === 'packages' && (
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map(pkg => (
              <div key={pkg.id} className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                  {pkg.popular && (
                    <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-medium">
                      Popular
                    </span>
                  )}
                </div>
                <div className="text-3xl font-bold text-white mb-2">${pkg.price}</div>
                <p className="text-emerald-400 mb-4">{pkg.estimatedStreams} streams</p>
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-slate-400 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 px-4 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors flex items-center justify-center gap-2">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Notification Modal */}
      {showNotificationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-800 rounded-2xl border border-slate-700 p-6">
            <h3 className="text-xl font-bold text-white mb-4">Send Notification</h3>
            <div className="space-y-4">
              {!notificationUserId && (
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Select User</label>
                  <select
                    value={notificationUserId}
                    onChange={(e) => setNotificationUserId(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white appearance-none cursor-pointer"
                  >
                    <option value="">Select a user...</option>
                    {users.filter(u => u.role === 'artist').map(user => (
                      <option key={user.id} value={user.id}>{user.name} ({user.email})</option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea
                  value={notificationMessage}
                  onChange={(e) => setNotificationMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  placeholder="Enter notification message..."
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowNotificationModal(false)}
                  className="flex-1 py-2 px-4 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendNotification}
                  disabled={!notificationMessage || !notificationUserId}
                  className="flex-1 py-2 px-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-lg hover:from-emerald-600 hover:to-cyan-600 transition-colors disabled:opacity-50"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
