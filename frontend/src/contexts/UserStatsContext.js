import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const UserStatsContext = createContext();

const initialUserStats = {
  // Core metrics (start at zero for new users)
  total_views: 0,
  total_likes: 0,
  total_videos: 0,
  total_subscribers: 0,
  total_earnings: 0,
  total_watch_time: 0, // in seconds
  total_comments: 0,
  total_shares: 0,
  
  // Monthly tracking
  monthly_views: 0,
  monthly_likes: 0,
  monthly_videos: 0,
  monthly_subscribers: 0,
  monthly_earnings: 0,
  
  // Engagement metrics
  average_views_per_video: 0,
  engagement_rate: 0,
  subscriber_growth_rate: 0,
  
  // Revenue breakdown
  earnings_from_views: 0,
  earnings_from_premium: 0,
  earnings_from_tips: 0,
  earnings_from_subscriptions: 0,
  
  // Growth indicators
  views_change: 0,
  likes_change: 0,
  videos_change: 0,
  earnings_change: 0,
  subscribers_change: 0,
  
  // User level and achievements
  user_level: 'Beginner',
  achievements: [],
  
  // Timestamps
  last_video_upload: null,
  account_created: null,
  last_updated: null
};

export const UserStatsProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [userStats, setUserStats] = useState(initialUserStats);
  const [isLoading, setIsLoading] = useState(true);

  // Load user stats from localStorage or create new ones
  useEffect(() => {
    if (isAuthenticated && user) {
      const savedStats = loadUserStats(user.id || user.email);
      if (savedStats) {
        setUserStats(savedStats);
      } else {
        // First time user - create initial stats
        const newStats = {
          ...initialUserStats,
          account_created: new Date().toISOString(),
          last_updated: new Date().toISOString()
        };
        setUserStats(newStats);
        saveUserStats(user.id || user.email, newStats);
      }
    } else {
      setUserStats(initialUserStats);
    }
    setIsLoading(false);
  }, [user, isAuthenticated]);

  // Save stats to localStorage whenever they change
  useEffect(() => {
    if (isAuthenticated && user && userStats.last_updated) {
      saveUserStats(user.id || user.email, userStats);
    }
  }, [userStats, user, isAuthenticated]);

  const loadUserStats = (userId) => {
    try {
      const statsKey = `erostream_user_stats_${userId}`;
      const savedStats = localStorage.getItem(statsKey);
      return savedStats ? JSON.parse(savedStats) : null;
    } catch (error) {
      console.error('Error loading user stats:', error);
      return null;
    }
  };

  const saveUserStats = (userId, stats) => {
    try {
      const statsKey = `erostream_user_stats_${userId}`;
      const updatedStats = {
        ...stats,
        last_updated: new Date().toISOString()
      };
      localStorage.setItem(statsKey, JSON.stringify(updatedStats));
    } catch (error) {
      console.error('Error saving user stats:', error);
    }
  };

  // Calculate earnings based on views (realistic rates)
  const calculateEarningsFromViews = (views) => {
    // $0.50 - $2.00 per 1000 views (industry average)
    const baseRate = 1.25; // $1.25 per 1000 views
    return (views / 1000) * baseRate;
  };

  // Update stats when user actions occur
  const incrementViews = (amount = 1) => {
    setUserStats(prev => {
      const newViews = prev.total_views + amount;
      const newEarningsFromViews = calculateEarningsFromViews(newViews);
      const newTotalEarnings = newEarningsFromViews + prev.earnings_from_premium + prev.earnings_from_tips + prev.earnings_from_subscriptions;
      
      return {
        ...prev,
        total_views: newViews,
        monthly_views: prev.monthly_views + amount,
        earnings_from_views: newEarningsFromViews,
        total_earnings: newTotalEarnings,
        average_views_per_video: prev.total_videos > 0 ? Math.round(newViews / prev.total_videos) : 0,
        views_change: calculateGrowthRate(prev.total_views, newViews),
        last_updated: new Date().toISOString()
      };
    });
  };

  const incrementLikes = (amount = 1) => {
    setUserStats(prev => ({
      ...prev,
      total_likes: prev.total_likes + amount,
      monthly_likes: prev.monthly_likes + amount,
      likes_change: calculateGrowthRate(prev.total_likes, prev.total_likes + amount),
      engagement_rate: calculateEngagementRate(prev.total_views, prev.total_likes + amount),
      last_updated: new Date().toISOString()
    }));
  };

  const incrementSubscribers = (amount = 1) => {
    setUserStats(prev => ({
      ...prev,
      total_subscribers: prev.total_subscribers + amount,
      monthly_subscribers: prev.monthly_subscribers + amount,
      subscribers_change: calculateGrowthRate(prev.total_subscribers, prev.total_subscribers + amount),
      subscriber_growth_rate: calculateGrowthRate(prev.total_subscribers, prev.total_subscribers + amount),
      last_updated: new Date().toISOString()
    }));
  };

  const incrementVideos = (amount = 1) => {
    setUserStats(prev => ({
      ...prev,
      total_videos: prev.total_videos + amount,
      monthly_videos: prev.monthly_videos + amount,
      videos_change: calculateGrowthRate(prev.total_videos, prev.total_videos + amount),
      average_views_per_video: prev.total_views > 0 ? Math.round(prev.total_views / (prev.total_videos + amount)) : 0,
      last_video_upload: new Date().toISOString(),
      last_updated: new Date().toISOString()
    }));
  };

  const addEarnings = (amount, source = 'other') => {
    setUserStats(prev => {
      const newSourceEarnings = prev[`earnings_from_${source}`] + amount;
      const newTotalEarnings = prev.total_earnings + amount;
      
      return {
        ...prev,
        total_earnings: newTotalEarnings,
        monthly_earnings: prev.monthly_earnings + amount,
        [`earnings_from_${source}`]: newSourceEarnings,
        earnings_change: calculateGrowthRate(prev.total_earnings, newTotalEarnings),
        last_updated: new Date().toISOString()
      };
    });
  };

  const incrementWatchTime = (seconds) => {
    setUserStats(prev => ({
      ...prev,
      total_watch_time: prev.total_watch_time + seconds,
      last_updated: new Date().toISOString()
    }));
  };

  const incrementComments = (amount = 1) => {
    setUserStats(prev => ({
      ...prev,
      total_comments: prev.total_comments + amount,
      last_updated: new Date().toISOString()
    }));
  };

  const incrementShares = (amount = 1) => {
    setUserStats(prev => ({
      ...prev,
      total_shares: prev.total_shares + amount,
      last_updated: new Date().toISOString()
    }));
  };

  // Helper functions
  const calculateGrowthRate = (oldValue, newValue) => {
    if (oldValue === 0) return newValue > 0 ? 100 : 0;
    return Math.round(((newValue - oldValue) / oldValue) * 100);
  };

  const calculateEngagementRate = (views, likes) => {
    if (views === 0) return 0;
    return Math.round((likes / views) * 100 * 100) / 100; // Round to 2 decimal places
  };

  // Simulate realistic user activity for demo purposes
  const simulateActivity = () => {
    if (!isAuthenticated || !user) return;

    // Simulate some views and engagement
    const randomViews = Math.floor(Math.random() * 10) + 1;
    const randomLikes = Math.floor(Math.random() * 3);
    
    incrementViews(randomViews);
    if (randomLikes > 0) incrementLikes(randomLikes);

    // Occasionally add a subscriber
    if (Math.random() > 0.8) {
      incrementSubscribers(1);
    }
  };

  // Reset monthly stats (call this at the beginning of each month)
  const resetMonthlyStats = () => {
    setUserStats(prev => ({
      ...prev,
      monthly_views: 0,
      monthly_likes: 0,
      monthly_videos: 0,
      monthly_subscribers: 0,
      monthly_earnings: 0,
      last_updated: new Date().toISOString()
    }));
  };

  // Get user level based on total views and subscribers
  const getUserLevel = () => {
    const { total_views, total_subscribers } = userStats;
    
    if (total_views >= 1000000 || total_subscribers >= 10000) return 'Expert';
    if (total_views >= 100000 || total_subscribers >= 1000) return 'Advanced';
    if (total_views >= 10000 || total_subscribers >= 100) return 'Intermediate';
    if (total_views >= 1000 || total_subscribers >= 10) return 'Novice';
    return 'Beginner';
  };

  const value = {
    userStats: {
      ...userStats,
      user_level: getUserLevel()
    },
    isLoading,
    
    // Action functions
    incrementViews,
    incrementLikes,
    incrementSubscribers,
    incrementVideos,
    addEarnings,
    incrementWatchTime,
    incrementComments,
    incrementShares,
    simulateActivity,
    resetMonthlyStats,
    
    // Utility functions
    calculateEarningsFromViews,
    getUserLevel
  };

  return (
    <UserStatsContext.Provider value={value}>
      {children}
    </UserStatsContext.Provider>
  );
};

export const useUserStats = () => {
  const context = useContext(UserStatsContext);
  if (!context) {
    throw new Error('useUserStats must be used within a UserStatsProvider');
  }
  return context;
}; 