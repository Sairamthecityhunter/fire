import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import { 
  BarChart3, Eye, TrendingUp, TrendingDown, Users, Clock, 
  Globe, Smartphone, Monitor, Calendar, Filter, Download,
  ArrowUpRight, ArrowDownRight, Play, Heart, MessageCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { analyticsAPI } from '../../services/api';

const AnalyticsPage = () => {
  const { user } = useAuth();
  const [timeframe, setTimeframe] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('views');

  // Fetch analytics data
  const { data: analyticsData } = useQuery(
    ['analytics', timeframe],
    () => analyticsAPI.getAnalytics({ period: timeframe }),
    {
      onError: () => {
        return mockAnalyticsData;
      }
    }
  );

  // Mock data for development
  const mockAnalyticsData = {
    overview: {
      total_views: 45680,
      total_watch_time: 182400, // in seconds
      total_subscribers: 1256,
      total_likes: 3420,
      total_comments: 892,
      total_shares: 234,
      changes: {
        views: 15.8,
        watch_time: 12.3,
        subscribers: 8.9,
        likes: 22.1,
        comments: -5.2,
        shares: 18.7
      }
    },
    viewsChart: [
      { date: '2024-01-14', views: 1240, watch_time: 4680 },
      { date: '2024-01-15', views: 1380, watch_time: 5120 },
      { date: '2024-01-16', views: 980, watch_time: 3850 },
      { date: '2024-01-17', views: 1560, watch_time: 6240 },
      { date: '2024-01-18', views: 1820, watch_time: 7280 },
      { date: '2024-01-19', views: 1450, watch_time: 5800 },
      { date: '2024-01-20', views: 1690, watch_time: 6760 }
    ],
    demographics: {
      countries: [
        { name: 'United States', views: 18720, percentage: 41 },
        { name: 'Canada', views: 6852, percentage: 15 },
        { name: 'United Kingdom', views: 5472, percentage: 12 },
        { name: 'Germany', views: 3654, percentage: 8 },
        { name: 'Others', views: 10982, percentage: 24 }
      ],
      devices: [
        { name: 'Desktop', views: 20524, percentage: 45 },
        { name: 'Mobile', views: 18272, percentage: 40 },
        { name: 'Tablet', views: 6884, percentage: 15 }
      ],
      ages: [
        { range: '18-24', views: 9136, percentage: 20 },
        { range: '25-34', views: 18272, percentage: 40 },
        { range: '35-44', views: 11420, percentage: 25 },
        { range: '45+', views: 6852, percentage: 15 }
      ]
    },
    topVideos: [
      {
        id: '1',
        title: 'Amazing Performance Video',
        thumbnail: 'https://via.placeholder.com/120x80/6366f1/ffffff?text=Video+1',
        views: 8520,
        likes: 456,
        comments: 89,
        duration: '12:34',
        published_at: '2024-01-15T10:30:00Z'
      },
      {
        id: '2',
        title: 'Premium Content Exclusive',
        thumbnail: 'https://via.placeholder.com/120x80/ec4899/ffffff?text=Premium',
        views: 5680,
        likes: 312,
        comments: 67,
        duration: '18:45',
        published_at: '2024-01-10T14:15:00Z'
      },
      {
        id: '3',
        title: 'Behind the Scenes',
        thumbnail: 'https://via.placeholder.com/120x80/10b981/ffffff?text=BTS',
        views: 4220,
        likes: 289,
        comments: 45,
        duration: '9:12',
        published_at: '2024-01-18T16:45:00Z'
      }
    ],
    trafficSources: [
      { source: 'Direct', views: 18272, percentage: 40 },
      { source: 'Search', views: 13704, percentage: 30 },
      { source: 'Social Media', views: 9136, percentage: 20 },
      { source: 'Referrals', views: 4568, percentage: 10 }
    ]
  };

  const displayData = analyticsData || mockAnalyticsData;

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getChangeIcon = (change) => {
    return change >= 0 ? (
      <ArrowUpRight className="h-4 w-4 text-green-500" />
    ) : (
      <ArrowDownRight className="h-4 w-4 text-red-500" />
    );
  };

  const getChangeColor = (change) => {
    return change >= 0 ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Analytics
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Track your content performance and audience insights
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
          >
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="quarter">Last 3 Months</option>
            <option value="year">Last Year</option>
          </select>
          <button className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <Download className="h-4 w-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Eye className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex items-center">
              {getChangeIcon(displayData.overview.changes.views)}
              <span className={`ml-1 text-sm font-medium ${getChangeColor(displayData.overview.changes.views)}`}>
                {Math.abs(displayData.overview.changes.views)}%
              </span>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Views</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatNumber(displayData.overview.total_views)}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <Clock className="h-6 w-6 text-green-600" />
            </div>
            <div className="flex items-center">
              {getChangeIcon(displayData.overview.changes.watch_time)}
              <span className={`ml-1 text-sm font-medium ${getChangeColor(displayData.overview.changes.watch_time)}`}>
                {Math.abs(displayData.overview.changes.watch_time)}%
              </span>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Watch Time</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatTime(displayData.overview.total_watch_time)}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="flex items-center">
              {getChangeIcon(displayData.overview.changes.subscribers)}
              <span className={`ml-1 text-sm font-medium ${getChangeColor(displayData.overview.changes.subscribers)}`}>
                {Math.abs(displayData.overview.changes.subscribers)}%
              </span>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Subscribers</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatNumber(displayData.overview.total_subscribers)}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
              <Heart className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="flex items-center">
              {getChangeIcon(displayData.overview.changes.likes)}
              <span className={`ml-1 text-sm font-medium ${getChangeColor(displayData.overview.changes.likes)}`}>
                {Math.abs(displayData.overview.changes.likes)}%
              </span>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Likes</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatNumber(displayData.overview.total_likes)}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Views Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Views Over Time</h2>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
            >
              <option value="views">Views</option>
              <option value="watch_time">Watch Time</option>
            </select>
          </div>
          
          <div className="space-y-3">
            {displayData.viewsChart.map((day, index) => (
              <div key={day.date} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {formatDate(day.date)}
                </span>
                <div className="flex items-center space-x-3">
                  <div className="w-48 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${(day[selectedMetric] / Math.max(...displayData.viewsChart.map(d => d[selectedMetric]))) * 100}%` 
                      }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white min-w-[4rem] text-right">
                    {selectedMetric === 'views' ? formatNumber(day.views) : formatTime(day.watch_time)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Videos */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Top Performing Videos</h2>
          
          <div className="space-y-4">
            {displayData.topVideos.map((video, index) => (
              <div key={video.id} className="flex items-center space-x-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex-shrink-0 relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-16 h-12 object-cover rounded-lg"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-4 w-4 text-white" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {video.title}
                  </h3>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                    <span>{formatNumber(video.views)} views</span>
                    <span className="mx-1">•</span>
                    <span>{video.likes} likes</span>
                    <span className="mx-1">•</span>
                    <span>{video.duration}</span>
                  </div>
                </div>
                
                <div className="text-sm font-bold text-primary-600">
                  #{index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Demographics & Traffic Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Countries */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center mb-6">
            <Globe className="h-5 w-5 text-gray-500 mr-2" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Top Countries</h2>
          </div>
          
          <div className="space-y-3">
            {displayData.demographics.countries.map((country) => (
              <div key={country.name} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">{country.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${country.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white min-w-[3rem] text-right">
                    {country.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Devices */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center mb-6">
            <Monitor className="h-5 w-5 text-gray-500 mr-2" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Device Types</h2>
          </div>
          
          <div className="space-y-3">
            {displayData.demographics.devices.map((device) => (
              <div key={device.name} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">{device.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${device.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white min-w-[3rem] text-right">
                    {device.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center mb-6">
            <TrendingUp className="h-5 w-5 text-gray-500 mr-2" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Traffic Sources</h2>
          </div>
          
          <div className="space-y-3">
            {displayData.trafficSources.map((source) => (
              <div key={source.source} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">{source.source}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white min-w-[3rem] text-right">
                    {source.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Insights & Recommendations</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h3 className="font-medium text-blue-900 dark:text-blue-200 mb-2">📈 Growth Opportunity</h3>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Your content performs 23% better on weekends. Consider scheduling more uploads for Friday-Sunday.
            </p>
          </div>
          
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h3 className="font-medium text-green-900 dark:text-green-200 mb-2">🎯 Audience Insight</h3>
            <p className="text-sm text-green-700 dark:text-green-300">
              Videos under 15 minutes have 40% higher completion rates. Try shorter, focused content.
            </p>
          </div>
          
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <h3 className="font-medium text-purple-900 dark:text-purple-200 mb-2">💡 Content Tip</h3>
            <p className="text-sm text-purple-700 dark:text-purple-300">
              Your premium content has 65% higher engagement. Consider creating more exclusive material.
            </p>
          </div>
          
          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <h3 className="font-medium text-orange-900 dark:text-orange-200 mb-2">🌍 Global Reach</h3>
            <p className="text-sm text-orange-700 dark:text-orange-300">
              Adding captions could increase your international audience by an estimated 30%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage; 