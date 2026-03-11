import React, { useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { motion } from 'framer-motion';
import { 
  User, Camera, Edit3, MapPin, Calendar, Globe, Mail, 
  Users, Eye, Heart, Video, DollarSign, Star, Settings,
  Upload, Share2, MessageCircle, ExternalLink, Trophy,
  TrendingUp, Clock, Play, Badge, CheckCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { authAPI } from '../../services/api';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock profile data
  const profileStats = {
    totalVideos: 45,
    totalViews: 2847529,
    totalLikes: 184923,
    totalSubscribers: 12847,
    totalEarnings: 15847.92,
    joinedDate: '2023-03-15',
    verificationStatus: 'verified',
    avgRating: 4.8,
    responseRate: 95,
    totalComments: 8492
  };

  const recentVideos = [
    {
      id: '1',
      title: 'Amazing Performance Video',
      thumbnail: 'https://via.placeholder.com/200x120/6366f1/ffffff?text=Video+1',
      duration: '12:34',
      views: 15420,
      likes: 892,
      published_at: '2024-01-15T10:30:00Z',
      status: 'published'
    },
    {
      id: '2',
      title: 'Premium Content Exclusive',
      thumbnail: 'https://via.placeholder.com/200x120/ec4899/ffffff?text=Premium',
      duration: '18:45',
      views: 8290,
      likes: 634,
      published_at: '2024-01-10T14:15:00Z',
      status: 'published'
    },
    {
      id: '3',
      title: 'Behind the Scenes',
      thumbnail: 'https://via.placeholder.com/200x120/10b981/ffffff?text=BTS',
      duration: '9:12',
      views: 4220,
      likes: 289,
      published_at: '2024-01-08T16:45:00Z',
      status: 'published'
    }
  ];

  const achievements = [
    { icon: Trophy, title: '100K Views', description: 'Reached 100,000 total views', earned: true },
    { icon: Star, title: 'Top Creator', description: 'Top 10% of creators this month', earned: true },
    { icon: Users, title: '10K Subscribers', description: 'Gained 10,000 subscribers', earned: true },
    { icon: DollarSign, title: '$10K Earnings', description: 'Earned $10,000 total', earned: true },
    { icon: Badge, title: 'Verified Creator', description: 'Successfully verified identity', earned: true },
    { icon: TrendingUp, title: 'Viral Content', description: 'Created viral content', earned: false }
  ];

  const [profileData, setProfileData] = useState({
    display_name: user?.display_name || 'Sai Creator',
    bio: user?.bio || 'Welcome to my profile! I create amazing content and love connecting with my audience. Subscribe for exclusive content and behind-the-scenes access.',
    location: user?.country || 'Los Angeles, CA',
    website: 'https://mywebsite.com',
    twitter: '@saicreator',
    instagram: '@saicreator',
    languages: ['English', 'Spanish'],
    interests: ['Photography', 'Fashion', 'Lifestyle', 'Travel']
  });

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return `${Math.floor(diffInDays / 30)} months ago`;
  };

  const updateProfileMutation = useMutation(
    (data) => authAPI.updateProfile(data),
    {
      onSuccess: (response) => {
        updateUser(response.data);
        setIsEditing(false);
        toast.success('Profile updated successfully');
      },
      onError: () => {
        toast.error('Failed to update profile');
      }
    }
  );

  const handleSaveProfile = () => {
    updateProfileMutation.mutate(profileData);
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: User },
    { id: 'videos', name: 'Videos', icon: Video },
    { id: 'achievements', name: 'Achievements', icon: Trophy },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp }
  ];

  const renderOverviewTab = () => (
    <div className="space-y-8">
      {/* Bio Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">About</h3>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="inline-flex items-center px-3 py-1 text-sm bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors"
          >
            <Edit3 className="h-4 w-4 mr-1" />
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
        </div>

        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Bio
              </label>
              <textarea
                value={profileData.bio}
                onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleSaveProfile}
                disabled={updateProfileMutation.isLoading}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
              >
                {updateProfileMutation.isLoading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {profileData.bio}
          </p>
        )}
      </div>

      {/* Details Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <MapPin className="h-5 w-5 text-gray-400" />
            <span className="text-gray-600 dark:text-gray-400">{profileData.location}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-gray-400" />
            <span className="text-gray-600 dark:text-gray-400">
              Joined {new Date(profileStats.joinedDate).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <Globe className="h-5 w-5 text-gray-400" />
            <a href={profileData.website} className="text-primary-600 hover:text-primary-700">
              {profileData.website}
            </a>
          </div>
          <div className="flex items-center space-x-3">
            <Star className="h-5 w-5 text-gray-400" />
            <span className="text-gray-600 dark:text-gray-400">
              {profileStats.avgRating}/5.0 rating
            </span>
          </div>
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Social Media</h3>
        <div className="flex space-x-4">
          <a href={`https://twitter.com/${profileData.twitter.replace('@', '')}`} 
             className="flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
            <ExternalLink className="h-4 w-4 mr-2" />
            Twitter
          </a>
          <a href={`https://instagram.com/${profileData.instagram.replace('@', '')}`}
             className="flex items-center px-4 py-2 bg-pink-100 text-pink-700 rounded-lg hover:bg-pink-200 transition-colors">
            <ExternalLink className="h-4 w-4 mr-2" />
            Instagram
          </a>
        </div>
      </div>
    </div>
  );

  const renderVideosTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Videos</h3>
        <button
          onClick={() => window.location.href = '/dashboard/upload'}
          className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Upload className="h-4 w-4 mr-2" />
          Upload New
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentVideos.map((video) => (
          <div key={video.id} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="relative aspect-video">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-2">
                {video.title}
              </h4>
              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center">
                  <Eye className="h-3 w-3 mr-1" />
                  {formatNumber(video.views)}
                </span>
                <span className="flex items-center">
                  <Heart className="h-3 w-3 mr-1" />
                  {formatNumber(video.likes)}
                </span>
                <span>{getTimeAgo(video.published_at)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAchievementsTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {achievements.map((achievement, index) => (
        <motion.div
          key={achievement.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className={`p-6 rounded-xl border ${
            achievement.earned
              ? 'bg-primary-50 border-primary-200 dark:bg-primary-900/20 dark:border-primary-800'
              : 'bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700'
          }`}
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className={`p-2 rounded-lg ${
              achievement.earned
                ? 'bg-primary-100 dark:bg-primary-900/40'
                : 'bg-gray-100 dark:bg-gray-700'
            }`}>
              <achievement.icon className={`h-6 w-6 ${
                achievement.earned
                  ? 'text-primary-600'
                  : 'text-gray-400'
              }`} />
            </div>
            {achievement.earned && (
              <CheckCircle className="h-5 w-5 text-green-500" />
            )}
          </div>
          <h3 className={`font-semibold mb-1 ${
            achievement.earned
              ? 'text-primary-900 dark:text-primary-100'
              : 'text-gray-900 dark:text-white'
          }`}>
            {achievement.title}
          </h3>
          <p className={`text-sm ${
            achievement.earned
              ? 'text-primary-700 dark:text-primary-300'
              : 'text-gray-600 dark:text-gray-400'
          }`}>
            {achievement.description}
          </p>
        </motion.div>
      ))}
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
            <TrendingUp className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Growth Rate</h3>
        </div>
        <div className="text-2xl font-bold text-blue-600 mb-1">+15.8%</div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Subscriber growth this month</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
            <Clock className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Avg. Watch Time</h3>
        </div>
        <div className="text-2xl font-bold text-green-600 mb-1">8:42</div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Minutes per video</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
            <MessageCircle className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Engagement Rate</h3>
        </div>
        <div className="text-2xl font-bold text-purple-600 mb-1">12.4%</div>
        <p className="text-sm text-gray-600 dark:text-gray-400">Likes & comments ratio</p>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl p-8 mb-8 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8">
          {/* Avatar */}
          <div className="relative mb-6 lg:mb-0">
            <img
              src={user?.avatar || 'https://via.placeholder.com/120x120/6366f1/ffffff?text=S'}
              alt={profileData.display_name}
              className="w-24 h-24 lg:w-32 lg:h-32 rounded-full border-4 border-white shadow-lg object-cover"
            />
            <button className="absolute bottom-0 right-0 p-2 bg-white text-gray-600 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
              <Camera className="h-4 w-4" />
            </button>
            {profileStats.verificationStatus === 'verified' && (
              <div className="absolute -top-1 -right-1">
                <CheckCircle className="h-8 w-8 text-green-400 bg-white rounded-full" />
              </div>
            )}
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">{profileData.display_name}</h1>
                <p className="text-primary-100 mb-4">@{user?.email?.split('@')[0] || 'saicreator'}</p>
                
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="text-center lg:text-left">
                    <div className="text-2xl font-bold">{formatNumber(profileStats.totalSubscribers)}</div>
                    <div className="text-primary-200 text-sm">Subscribers</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-2xl font-bold">{formatNumber(profileStats.totalViews)}</div>
                    <div className="text-primary-200 text-sm">Total Views</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-2xl font-bold">{profileStats.totalVideos}</div>
                    <div className="text-primary-200 text-sm">Videos</div>
                  </div>
                  <div className="text-center lg:text-left">
                    <div className="text-2xl font-bold">{formatCurrency(profileStats.totalEarnings)}</div>
                    <div className="text-primary-200 text-sm">Earned</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 mt-6 lg:mt-0">
                <button
                  onClick={() => window.location.href = '/dashboard/settings'}
                  className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </button>
                <button className="inline-flex items-center px-4 py-2 bg-white text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'videos' && renderVideosTab()}
        {activeTab === 'achievements' && renderAchievementsTab()}
        {activeTab === 'analytics' && renderAnalyticsTab()}
      </div>
    </div>
  );
};

export default ProfilePage; 