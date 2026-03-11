import React, { useEffect } from 'react';
import { useQuery } from 'react-query';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, 
  Eye, 
  Heart, 
  DollarSign, 
  TrendingUp, 
  Users,
  Upload,
  Clock,
  Calendar,
  BarChart3,
  Activity,
  MessageCircle,
  Share2,
  Star,
  Target,
  ChevronRight,
  TrendingDown,
  Zap
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useUserStats } from '../../contexts/UserStatsContext';
import { contentAPI } from '../../services/api';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const { user } = useAuth();
  const { userStats, incrementViews, incrementLikes, incrementSubscribers, simulateActivity } = useUserStats();
  const navigate = useNavigate();

  // Fetch user's videos
  const { data: userVideos = [] } = useQuery(
    ['user-videos'],
    () => contentAPI.getVideos({ creator: user?.id }),
    {
      enabled: !!user?.id,
      staleTime: 5 * 60 * 1000,
      onError: () => {
        // Return empty array if API fails
        return [];
      }
    }
  );

  // Demo: Simulate some activity for demonstration (remove in production)
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every 10 seconds
        simulateActivity();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [simulateActivity]);

  const stats = [
    {
      title: 'Total Views',
      value: userStats.total_views,
      change: userStats.views_change,
      icon: Eye,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
    },
    {
      title: 'Total Likes',
      value: userStats.total_likes,
      change: userStats.likes_change,
      icon: Heart,
      color: 'text-red-600',
      bgColor: 'bg-red-100 dark:bg-red-900/20',
    },
    {
      title: 'Total Videos',
      value: userStats.total_videos,
      change: userStats.videos_change,
      icon: Play,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/20',
    },
    {
      title: 'Total Earnings',
      value: `$${userStats.total_earnings.toFixed(2)}`,
      change: userStats.earnings_change,
      icon: DollarSign,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
    },
  ];

  const creatorStats = [
    {
      title: 'Subscribers',
      value: userStats.total_subscribers,
      change: userStats.subscribers_change,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20',
    },
    {
      title: 'Average Views',
      value: userStats.average_views_per_video,
      change: 0,
      icon: TrendingUp,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100 dark:bg-indigo-900/20',
    },
    {
      title: 'Monthly Videos',
      value: userStats.monthly_videos,
      change: 0,
      icon: Upload,
      color: 'text-pink-600',
      bgColor: 'bg-pink-100 dark:bg-pink-900/20',
    },
    {
      title: 'Watch Time',
      value: `${Math.round(userStats.total_watch_time / 3600)}h`,
      change: 0,
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/20',
    },
  ];

  const earningsBreakdown = [
    {
      source: 'Video Views',
      amount: userStats.earnings_from_views,
      percentage: userStats.total_earnings > 0 ? Math.round((userStats.earnings_from_views / userStats.total_earnings) * 100) : 0,
      icon: Eye,
      color: 'bg-blue-500',
    },
    {
      source: 'Premium Content',
      amount: userStats.earnings_from_premium,
      percentage: userStats.total_earnings > 0 ? Math.round((userStats.earnings_from_premium / userStats.total_earnings) * 100) : 0,
      icon: Star,
      color: 'bg-yellow-500',
    },
    {
      source: 'Tips',
      amount: userStats.earnings_from_tips,
      percentage: userStats.total_earnings > 0 ? Math.round((userStats.earnings_from_tips / userStats.total_earnings) * 100) : 0,
      icon: Heart,
      color: 'bg-red-500',
    },
    {
      source: 'Subscriptions',
      amount: userStats.earnings_from_subscriptions,
      percentage: userStats.total_earnings > 0 ? Math.round((userStats.earnings_from_subscriptions / userStats.total_earnings) * 100) : 0,
      icon: Users,
      color: 'bg-purple-500',
    },
  ];

  const goals = [
    {
      title: '1K Subscribers',
      current: userStats.total_subscribers,
      target: 1000,
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      title: '10K Views',
      current: userStats.total_views,
      target: 10000,
      icon: Eye,
      color: 'bg-blue-500',
    },
    {
      title: '$100 Earnings',
      current: userStats.total_earnings,
      target: 100,
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const formatChange = (change) => {
    if (change > 0) {
      return { value: `+${change}%`, color: 'text-green-600', icon: TrendingUp };
    } else if (change < 0) {
      return { value: `${change}%`, color: 'text-red-600', icon: TrendingDown };
    }
    return { value: '0%', color: 'text-gray-500', icon: null };
  };

  const getWelcomeMessage = () => {
    if (userStats.total_videos === 0) {
      return {
        title: `Welcome to EroStream, ${user?.display_name || 'Creator'}! 🎬`,
        message: "Ready to start your journey? Upload your first video and begin building your audience!",
        action: "Upload Your First Video",
        actionTo: "/dashboard/upload"
      };
    } else if (userStats.total_views < 100) {
      return {
        title: `Great start, ${user?.display_name || 'Creator'}! 🚀`,
        message: "You've uploaded content! Keep creating and promoting to grow your audience.",
        action: "View Analytics",
        actionTo: "/dashboard/analytics"
      };
    } else {
      return {
        title: `You're growing, ${user?.display_name || 'Creator'}! 📈`,
        message: `Level: ${userStats.user_level} • Keep engaging with your ${userStats.total_subscribers} subscribers!`,
        action: "Check Earnings",
        actionTo: "/dashboard/earnings"
      };
    }
  };

  const welcomeData = getWelcomeMessage();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary-600 to-pink-600 rounded-lg p-6 mb-8 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2">{welcomeData.title}</h1>
              <p className="text-primary-100 mb-4">{welcomeData.message}</p>
              <button
                onClick={() => navigate(welcomeData.actionTo)}
                className="bg-white text-primary-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center"
              >
                {welcomeData.action}
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
            <div className="text-right">
              <div className="text-sm text-primary-200">User Level</div>
              <div className="text-xl font-bold">{userStats.user_level}</div>
            </div>
          </div>
        </motion.div>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const change = formatChange(stat.change);
            return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {typeof stat.value === 'number' ? formatNumber(stat.value) : stat.value}
                  </p>
                    {change.icon && (
                      <div className={`flex items-center text-xs ${change.color} mt-1`}>
                        <change.icon className="h-3 w-3 mr-1" />
                        <span>{change.value}</span>
                        <span className="text-gray-500 ml-1">growth</span>
                      </div>
                    )}
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>

        {/* Creator stats for authenticated users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Activity className="h-5 w-5 mr-2" />
            Creator Analytics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {creatorStats.map((stat, index) => {
              const change = formatChange(stat.change);
              return (
              <div
                key={stat.title}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {typeof stat.value === 'number' ? formatNumber(stat.value) : stat.value}
                    </p>
                      {change.icon && (
                        <div className={`flex items-center text-xs ${change.color} mt-1`}>
                          <change.icon className="h-3 w-3 mr-1" />
                          <span>{change.value}</span>
                        </div>
                      )}
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </motion.div>

        {/* Three column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Videos */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                <Play className="h-5 w-5 mr-2" />
                My Videos
              </h2>
              <button 
                onClick={() => navigate('/dashboard/my-videos')}
                className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
              >
                View All <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
            
            {userVideos.length > 0 ? (
              <div className="space-y-4">
                {userVideos.slice(0, 4).map((video) => (
                  <div key={video.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <div className="w-16 h-12 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
                      <Play className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {video.title}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                        <span>{formatNumber(video.views || 0)} views</span>
                        <span>{formatNumber(video.likes || 0)} likes</span>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          video.status === 'published' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                          video.status === 'processing' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                        }`}>
                          {video.status || 'published'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  No videos uploaded yet
                </p>
                <button 
                  onClick={() => navigate('/dashboard/upload')}
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors flex items-center mx-auto"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Your First Video
                </button>
              </div>
            )}
          </motion.div>

          <div className="space-y-8">
            {/* Earnings Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Earnings Breakdown
                </h2>
                <DollarSign className="h-5 w-5 text-gray-400" />
              </div>
              
              {userStats.total_earnings > 0 ? (
                <div className="space-y-4">
                  {earningsBreakdown.map((item, index) => (
                    <div key={item.source} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700">
                          <item.icon className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {item.source}
                          </p>
                          <div className="flex items-center space-x-2">
                            <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded-full">
                              <div 
                                className="h-2 bg-primary-500 rounded-full transition-all duration-500"
                                style={{ width: `${item.percentage}%` }}
                              />
                            </div>
                            <span className="text-xs text-gray-500">{item.percentage}%</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        ${item.amount.toFixed(2)}
                      </span>
                    </div>
                  ))}
                  
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        Total This Month
                      </span>
                      <span className="text-lg font-bold text-primary-600">
                        ${userStats.monthly_earnings.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <DollarSign className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Start earning by uploading videos and getting views!
                  </p>
                </div>
              )}
            </motion.div>

            {/* Goals Progress */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Goals Progress
                </h2>
                <Target className="h-5 w-5 text-gray-400" />
              </div>
              
              <div className="space-y-4">
                {goals.map((goal, index) => {
                  const progress = Math.min((goal.current / goal.target) * 100, 100);
                  const isCompleted = goal.current >= goal.target;
                  
                  return (
                    <div key={goal.title}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <goal.icon className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {goal.title}
                          </span>
                          {isCompleted && <Zap className="h-4 w-4 text-yellow-500" />}
                        </div>
                        <span className="text-xs text-gray-500">
                          {formatNumber(goal.current)} / {formatNumber(goal.target)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${
                            isCompleted ? 'bg-green-500' : 'bg-primary-500'
                          }`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage; 