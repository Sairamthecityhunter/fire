import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Search, Filter, Mail, MessageCircle, TrendingUp, 
  Calendar, Eye, Heart, Star, Crown, Gift, AlertCircle,
  UserPlus, UserMinus, MoreVertical, Download, Upload,
  DollarSign, Clock, Globe, Smartphone, Monitor, Radio, Grid, List, Settings,
  Bell, BellOff, Play, Video
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { subscriptionAPI } from '../../services/api';
import VideoCard from '../../components/Video/VideoCard';

const SubscriptionsPage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [filterCreator, setFilterCreator] = useState('all');

  // Fetch subscriptions
  const { data: subscriptions } = useQuery(
    ['subscriptions'],
    () => subscriptionAPI.getSubscriptions(),
    {
      onError: () => {
        return mockSubscriptions;
      }
    }
  );

  // Fetch subscription feed
  const { data: feedVideos } = useQuery(
    ['subscription-feed', activeTab, sortBy, filterCreator],
    () => subscriptionAPI.getFeed({ tab: activeTab, sort: sortBy, creator: filterCreator }),
    {
      onError: () => {
        return mockFeedVideos;
      }
    }
  );

  // Mock data
  const mockSubscriptions = [
    {
      id: '1',
      creator: {
        id: 'creator1',
        display_name: 'SophiaRose',
        avatar: 'https://via.placeholder.com/60x60/ec4899/ffffff?text=SR',
        verified: true,
        subscriber_count: 15420
      },
      subscribed_at: '2024-01-15T10:30:00Z',
      tier: 'premium',
      price: 9.99,
      auto_renew: true,
      expires_at: '2024-02-15T10:30:00Z',
      notifications_enabled: true
    },
    {
      id: '2',
      creator: {
        id: 'creator2',
        display_name: 'MiaDeluxe',
        avatar: 'https://via.placeholder.com/60x60/6366f1/ffffff?text=MD',
        verified: true,
        subscriber_count: 28340
      },
      subscribed_at: '2024-01-10T14:15:00Z',
      tier: 'basic',
      price: 4.99,
      auto_renew: false,
      expires_at: '2024-02-10T14:15:00Z',
      notifications_enabled: false
    },
    {
      id: '3',
      creator: {
        id: 'creator3',
        display_name: 'LunaVixen',
        avatar: 'https://via.placeholder.com/60x60/10b981/ffffff?text=LV',
        verified: false,
        subscriber_count: 8290
      },
      subscribed_at: '2024-01-08T09:00:00Z',
      tier: 'vip',
      price: 19.99,
      auto_renew: true,
      expires_at: '2024-02-08T09:00:00Z',
      notifications_enabled: true
    }
  ];

  const mockFeedVideos = [
    {
      id: '1',
      title: 'Exclusive Behind the Scenes',
      thumbnail: 'https://via.placeholder.com/300x200/ec4899/ffffff?text=Exclusive',
      duration: '15:30',
      views: 2840,
      likes: 456,
      creator: mockSubscriptions[0].creator,
      published_at: '2024-01-20T16:00:00Z',
      is_live: false,
      is_premium: true,
      subscription_tier: 'premium'
    },
    {
      id: '2',
      title: 'Live Stream Highlights',
      thumbnail: 'https://via.placeholder.com/300x200/6366f1/ffffff?text=Live',
      duration: '8:45',
      views: 1250,
      likes: 189,
      creator: mockSubscriptions[1].creator,
      published_at: '2024-01-20T14:30:00Z',
      is_live: false,
      is_premium: false,
      subscription_tier: 'basic'
    },
    {
      id: '3',
      title: 'VIP Members Only Content',
      thumbnail: 'https://via.placeholder.com/300x200/10b981/ffffff?text=VIP',
      duration: '22:15',
      views: 890,
      likes: 234,
      creator: mockSubscriptions[2].creator,
      published_at: '2024-01-19T20:00:00Z',
      is_live: false,
      is_premium: true,
      subscription_tier: 'vip'
    }
  ];

  const displaySubscriptions = subscriptions || mockSubscriptions;
  const displayFeedVideos = feedVideos || mockFeedVideos;

  const getTierColor = (tier) => {
    switch (tier) {
      case 'basic':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'premium':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'vip':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Subscriptions
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Content from creators you follow
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <Settings className="h-4 w-4 mr-2" />
            Manage
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Subscriptions</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{displaySubscriptions.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Video className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">New Videos Today</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {displayFeedVideos.filter(v => {
                  const today = new Date().toDateString();
                  return new Date(v.published_at).toDateString() === today;
                }).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Star className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Spend</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatPrice(displaySubscriptions.reduce((sum, sub) => sum + sub.price, 0))}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
              <Radio className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Live Now</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Management */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 mb-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Your Subscriptions</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displaySubscriptions.map((subscription) => (
            <div key={subscription.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <img
                    src={subscription.creator.avatar}
                    alt={subscription.creator.display_name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="ml-3">
                    <div className="flex items-center">
                      <h3 className="font-medium text-gray-900 dark:text-white">
                        {subscription.creator.display_name}
                      </h3>
                      {subscription.creator.verified && (
                        <Star className="h-4 w-4 text-yellow-500 ml-1" />
                      )}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {subscription.creator.subscriber_count.toLocaleString()} subscribers
                    </p>
                  </div>
                </div>
                
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  {subscription.notifications_enabled ? (
                    <Bell className="h-5 w-5" />
                  ) : (
                    <BellOff className="h-5 w-5" />
                  )}
                </button>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Tier:</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTierColor(subscription.tier)}`}>
                    {subscription.tier.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Price:</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {formatPrice(subscription.price)}/month
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Expires:</span>
                  <span className="text-sm text-gray-900 dark:text-white">
                    {formatDate(subscription.expires_at)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Auto-renew:</span>
                  <span className={`text-sm font-medium ${subscription.auto_renew ? 'text-green-600' : 'text-red-600'}`}>
                    {subscription.auto_renew ? 'On' : 'Off'}
                  </span>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 px-3 py-2 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors text-sm font-medium">
                  View Profile
                </button>
                <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm">
                  Settings
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Feed */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        {/* Feed Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
          <div className="flex items-center space-x-4 mb-4 lg:mb-0">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Latest Content</h2>
            
            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              {['all', 'premium', 'live'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? 'bg-white dark:bg-gray-600 text-primary-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <select
              value={filterCreator}
              onChange={(e) => setFilterCreator(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Creators</option>
              {displaySubscriptions.map((sub) => (
                <option key={sub.creator.id} value={sub.creator.id}>
                  {sub.creator.display_name}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            >
              <option value="newest">Newest First</option>
              <option value="most_views">Most Views</option>
              <option value="most_likes">Most Likes</option>
            </select>

            <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-gray-600 text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-gray-600 text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Video Feed */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayFeedVideos.map((video) => (
              <motion.div
                key={video.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 left-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTierColor(video.subscription_tier)}`}>
                      {video.subscription_tier.toUpperCase()}
                    </span>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                  {video.is_live && (
                    <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
                      LIVE
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-center mb-2">
                    <img
                      src={video.creator.avatar}
                      alt={video.creator.display_name}
                      className="w-8 h-8 rounded-full mr-2"
                    />
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {video.creator.display_name}
                      </span>
                      {video.creator.verified && (
                        <Star className="h-3 w-3 text-yellow-500 ml-1" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {video.title}
                  </h3>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center">
                        <Eye className="h-3 w-3 mr-1" />
                        {video.views.toLocaleString()}
                      </span>
                      <span className="flex items-center">
                        <Heart className="h-3 w-3 mr-1" />
                        {video.likes.toLocaleString()}
                      </span>
                    </div>
                    <span>{getTimeAgo(video.published_at)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {displayFeedVideos.map((video) => (
              <div key={video.id} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-32 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-center mb-1">
                    <img
                      src={video.creator.avatar}
                      alt={video.creator.display_name}
                      className="w-6 h-6 rounded-full mr-2"
                    />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {video.creator.display_name}
                    </span>
                    {video.creator.verified && (
                      <Star className="h-3 w-3 text-yellow-500 ml-1" />
                    )}
                    <span className={`ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getTierColor(video.subscription_tier)}`}>
                      {video.subscription_tier.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                    {video.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <span>{video.views.toLocaleString()} views</span>
                    <span className="mx-2">•</span>
                    <span>{video.likes.toLocaleString()} likes</span>
                    <span className="mx-2">•</span>
                    <span>{getTimeAgo(video.published_at)}</span>
                    <span className="mx-2">•</span>
                    <span>{video.duration}</span>
                  </div>
                </div>
                <button className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  <Play className="h-6 w-6" />
                </button>
              </div>
            ))}
          </div>
        )}

        {displayFeedVideos.length === 0 && (
          <div className="text-center py-12">
            <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No new content
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Your subscribed creators haven't posted new content yet
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionsPage; 