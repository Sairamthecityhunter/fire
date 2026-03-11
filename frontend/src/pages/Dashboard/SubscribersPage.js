import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import { 
  Users, Search, Filter, Mail, MessageCircle, TrendingUp, 
  Calendar, Eye, Heart, Star, Crown, Gift, AlertCircle,
  UserPlus, UserMinus, MoreVertical, Download, Upload,
  DollarSign, Clock, Globe, Smartphone, Monitor
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { analyticsAPI } from '../../services/api';

const SubscribersPage = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedSubscribers, setSelectedSubscribers] = useState([]);

  // Mock subscribers data
  const mockSubscribers = [
    {
      id: '1',
      display_name: 'AlexFan92',
      email: 'alex@example.com',
      avatar: 'https://via.placeholder.com/50x50/6366f1/ffffff?text=AF',
      subscription_tier: 'premium',
      subscribed_at: '2024-01-15T10:30:00Z',
      last_active: '2024-01-20T14:20:00Z',
      total_spent: 149.99,
      country: 'United States',
      device: 'Desktop',
      engagement_score: 8.5,
      is_vip: true,
      auto_renew: true,
      expires_at: '2024-02-15T10:30:00Z'
    },
    {
      id: '2',
      display_name: 'SarahSubscriber',
      email: 'sarah@example.com',
      avatar: 'https://via.placeholder.com/50x50/ec4899/ffffff?text=SS',
      subscription_tier: 'basic',
      subscribed_at: '2024-01-10T14:15:00Z',
      last_active: '2024-01-19T16:45:00Z',
      total_spent: 29.99,
      country: 'Canada',
      device: 'Mobile',
      engagement_score: 7.2,
      is_vip: false,
      auto_renew: true,
      expires_at: '2024-02-10T14:15:00Z'
    },
    {
      id: '3',
      display_name: 'MikeLoyalFan',
      email: 'mike@example.com',
      avatar: 'https://via.placeholder.com/50x50/10b981/ffffff?text=ML',
      subscription_tier: 'vip',
      subscribed_at: '2024-01-05T09:20:00Z',
      last_active: '2024-01-20T18:30:00Z',
      total_spent: 599.97,
      country: 'United Kingdom',
      device: 'Tablet',
      engagement_score: 9.8,
      is_vip: true,
      auto_renew: true,
      expires_at: '2024-02-05T09:20:00Z'
    },
    {
      id: '4',
      display_name: 'JennyViewer',
      email: 'jenny@example.com',
      avatar: 'https://via.placeholder.com/50x50/f59e0b/ffffff?text=JV',
      subscription_tier: 'basic',
      subscribed_at: '2024-01-12T11:10:00Z',
      last_active: '2024-01-18T12:15:00Z',
      total_spent: 19.99,
      country: 'Australia',
      device: 'Mobile',
      engagement_score: 6.8,
      is_vip: false,
      auto_renew: false,
      expires_at: '2024-02-12T11:10:00Z'
    },
    {
      id: '5',
      display_name: 'DavidSupporter',
      email: 'david@example.com',
      avatar: 'https://via.placeholder.com/50x50/8b5cf6/ffffff?text=DS',
      subscription_tier: 'premium',
      subscribed_at: '2024-01-08T15:45:00Z',
      last_active: '2024-01-20T08:20:00Z',
      total_spent: 89.97,
      country: 'Germany',
      device: 'Desktop',
      engagement_score: 7.9,
      is_vip: false,
      auto_renew: true,
      expires_at: '2024-02-08T15:45:00Z'
    }
  ];

  const subscriberStats = {
    total: 12847,
    new_this_month: 342,
    active_30_days: 8956,
    premium_subscribers: 4567,
    retention_rate: 87.3,
    average_lifetime_value: 156.45,
    churn_rate: 12.7,
    engagement_rate: 78.4
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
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

  const getDeviceIcon = (device) => {
    switch (device.toLowerCase()) {
      case 'mobile':
        return <Smartphone className="h-4 w-4" />;
      case 'tablet':
        return <Smartphone className="h-4 w-4" />;
      case 'desktop':
        return <Monitor className="h-4 w-4" />;
      default:
        return <Globe className="h-4 w-4" />;
    }
  };

  const handleSelectAll = () => {
    if (selectedSubscribers.length === mockSubscribers.length) {
      setSelectedSubscribers([]);
    } else {
      setSelectedSubscribers(mockSubscribers.map(s => s.id));
    }
  };

  const toggleSubscriberSelection = (subscriberId) => {
    setSelectedSubscribers(prev => 
      prev.includes(subscriberId) 
        ? prev.filter(id => id !== subscriberId)
        : [...prev, subscriberId]
    );
  };

  const filteredSubscribers = mockSubscribers.filter(subscriber => {
    const matchesSearch = subscriber.display_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         subscriber.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'vip' && subscriber.is_vip) ||
                         (filterType === subscriber.subscription_tier);
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Subscribers
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage your audience and track subscriber engagement
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Mail className="h-4 w-4 mr-2" />
            Send Message
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Subscribers</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {subscriberStats.total.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <UserPlus className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">New This Month</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                +{subscriberStats.new_this_month}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Crown className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Premium Subscribers</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {subscriberStats.premium_subscribers.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <DollarSign className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg. Lifetime Value</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(subscriberStats.average_lifetime_value)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Retention Analytics */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Retention Analytics</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Retention Rate</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${subscriberStats.retention_rate}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-green-600">
                  {subscriberStats.retention_rate}%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Churn Rate</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-red-600 h-2 rounded-full"
                    style={{ width: `${subscriberStats.churn_rate}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-red-600">
                  {subscriberStats.churn_rate}%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Engagement Rate</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${subscriberStats.engagement_rate}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-blue-600">
                  {subscriberStats.engagement_rate}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Overview */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Activity Overview</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                  <Eye className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Active (30 days)</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Recently engaged</p>
                </div>
              </div>
              <span className="text-lg font-bold text-green-600">
                {subscriberStats.active_30_days.toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Growth Rate</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Monthly increase</p>
                </div>
              </div>
              <span className="text-lg font-bold text-blue-600">+12.8%</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <Star className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">VIP Members</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Top tier subscribers</p>
                </div>
              </div>
              <span className="text-lg font-bold text-purple-600">
                {mockSubscribers.filter(s => s.is_vip).length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subscribers Management */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Controls */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search subscribers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center space-x-4">
              {/* Filters */}
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Tiers</option>
                <option value="basic">Basic</option>
                <option value="premium">Premium</option>
                <option value="vip">VIP</option>
                <option value="vip">VIP Only</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest_value">Highest Value</option>
                <option value="most_active">Most Active</option>
                <option value="engagement">Best Engagement</option>
              </select>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedSubscribers.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedSubscribers.length} subscriber{selectedSubscribers.length !== 1 ? 's' : ''} selected
                </span>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-sm bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors">
                    Send Message
                  </button>
                  <button className="px-3 py-1 text-sm bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors">
                    Add to VIP
                  </button>
                  <button
                    onClick={() => setSelectedSubscribers([])}
                    className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Subscribers List */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedSubscribers.length === filteredSubscribers.length}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Subscriber
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Tier
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Engagement
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredSubscribers.map((subscriber) => (
                <tr key={subscriber.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedSubscribers.includes(subscriber.id)}
                      onChange={() => toggleSubscriberSelection(subscriber.id)}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img
                        src={subscriber.avatar}
                        alt={subscriber.display_name}
                        className="h-10 w-10 rounded-full mr-3"
                      />
                      <div>
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {subscriber.display_name}
                          </span>
                          {subscriber.is_vip && (
                            <Crown className="h-4 w-4 text-yellow-500 ml-2" />
                          )}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {subscriber.email}
                        </div>
                        <div className="text-xs text-gray-400">
                          Joined {formatDate(subscriber.subscribed_at)}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTierColor(subscriber.subscription_tier)}`}>
                      {subscriber.subscription_tier.toUpperCase()}
                    </span>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {subscriber.auto_renew ? 'Auto-renew' : 'Manual'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      {getDeviceIcon(subscriber.device)}
                      <span>{getTimeAgo(subscriber.last_active)}</span>
                    </div>
                    <div className="text-xs text-gray-400">
                      Expires {formatDate(subscriber.expires_at)}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-green-600">
                    {formatCurrency(subscriber.total_spent)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <Globe className="h-3 w-3 mr-1" />
                      {subscriber.country}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mr-2">
                        <div 
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: `${(subscriber.engagement_score / 10) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {subscriber.engagement_score}/10
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button className="text-primary-600 hover:text-primary-900">
                        <MessageCircle className="h-4 w-4" />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600">
                        <Gift className="h-4 w-4" />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreVertical className="h-4 w-4" />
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
  );
};

export default SubscribersPage; 