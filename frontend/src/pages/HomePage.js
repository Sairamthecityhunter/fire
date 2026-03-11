import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from 'react-query';
import { 
  Play, 
  ArrowRight,
  TrendingUp,
  Clock,
  Eye,
  Heart,
  Star,
  Zap,
  Sparkles,
  Flame,
  Crown,
  Users,
  Video,
  Upload
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { contentAPI } from '../services/api';
import VideoCard from '../components/Video/VideoCard';

const HomePage = () => {
  console.log('HomePage is rendering'); // Debug log
  
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  // Fetch homepage content from API
  const { data: homepageData, isLoading, error, refetch } = useQuery(
    ['homepage-content'],
    () => contentAPI.getHomepageContent(),
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 2,
      refetchOnWindowFocus: false,
      onSuccess: (data) => {
        console.log('✅ Homepage content loaded successfully');
        if (data?.data) {
          const { latest = [], trending = [], popular = [], featured = [] } = data.data;
          console.log('📈 Video counts:', {
            latest: latest.length,
            trending: trending.length,
            popular: popular.length,
            featured: featured.length
          });
        }
      },
      onError: (error) => {
        console.error('❌ Failed to fetch homepage content:', error);
      }
    }
  );

  // Professional Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative">
            <motion.div 
              className="w-20 h-20 border-4 border-primary-200 dark:border-primary-800 rounded-full mx-auto"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute inset-0 w-20 h-20 border-4 border-transparent border-t-primary-600 rounded-full mx-auto"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <motion.div
            className="mt-6 space-y-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Loading Amazing Content
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Preparing the best videos just for you...
            </p>
            <div className="loading-dots justify-center mt-4">
              <div></div>
              <div></div>
              <div></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Professional Error State
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div 
          className="text-center max-w-md mx-auto p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-24 h-24 bg-error-100 dark:bg-error-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Zap className="w-12 h-12 text-error-600 dark:text-error-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We couldn't load the homepage content. Please check your connection and try again.
          </p>
          <motion.button
            onClick={() => window.location.reload()}
            className="btn btn-primary btn-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Try Again
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // Extract data with better error handling
  const { latest = [], trending = [], popular = [], featured = [] } = homepageData?.data || {};

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      {!isAuthenticated && (
        <motion.section 
          className="relative py-20 lg:py-32 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-mesh opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-transparent to-accent-500/20"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold gradient-text mb-6">
                Premium Adult
                <br />
                <span className="relative">
                  Content Platform
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  />
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Discover, share, and monetize premium content in a safe, 
                <br className="hidden sm:block" />
                secure, and professional environment.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/register"
                    className="btn btn-primary btn-lg group"
                  >
                    <Crown className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform" />
                    Join as Creator
                  </Link>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/explore"
                    className="btn btn-outline btn-lg group"
                  >
                    <Eye className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                    Explore Content
                  </Link>
                </motion.div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
                {[
                  { icon: Users, label: "Active Creators", value: "10K+" },
                  { icon: Video, label: "Premium Videos", value: "50K+" },
                  { icon: Eye, label: "Monthly Views", value: "1M+" },
                  { icon: Crown, label: "Satisfaction", value: "99%" }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-xl mb-3">
                      <stat.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Featured Videos Section */}
      {featured.length > 0 && (
        <motion.section 
          className="py-12 lg:py-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="flex items-center justify-between mb-8"
              variants={itemVariants}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                    Featured Content
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Hand-picked premium videos
                  </p>
                </div>
              </div>
              <Sparkles className="h-8 w-8 text-yellow-500 animate-pulse" />
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={containerVariants}
            >
              {featured.map((video, index) => (
                <motion.div
                  key={video.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <VideoCard video={video} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Latest Videos Section */}
      {latest.length > 0 && (
        <motion.section 
          className="py-12 lg:py-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="flex items-center justify-between mb-8"
              variants={itemVariants}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Clock className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                    Latest Uploads
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Fresh content from creators
                  </p>
                </div>
              </div>
              <Link
                to="/explore?sort=newest"
                className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-xl hover:bg-blue-200 dark:hover:bg-blue-900/30 transition-colors font-medium"
              >
                View All Latest
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={containerVariants}
            >
              {latest.map((video, index) => (
                <motion.div
                  key={video.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <VideoCard video={video} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Trending Videos Section */}
      {trending.length > 0 && (
        <motion.section 
          className="py-12 lg:py-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="flex items-center justify-between mb-8"
              variants={itemVariants}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center relative">
                  <TrendingUp className="h-6 w-6 text-white" />
                  <Flame className="absolute -top-1 -right-1 h-4 w-4 text-orange-400 animate-bounce" />
                </div>
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                    Trending Now
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    What everyone's watching
                  </p>
                </div>
              </div>
              <Link
                to="/explore?sort=trending"
                className="inline-flex items-center px-4 py-2 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-xl hover:bg-red-200 dark:hover:bg-red-900/30 transition-colors font-medium"
              >
                View All Trending
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={containerVariants}
            >
              {trending.map((video, index) => (
                <motion.div
                  key={video.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <VideoCard video={video} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Most Popular Section */}
      {popular.length > 0 && (
        <motion.section 
          className="py-12 lg:py-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="flex items-center justify-between mb-8"
              variants={itemVariants}
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                    Most Popular
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    Top-rated content
                  </p>
                </div>
              </div>
              <Link
                to="/explore?sort=popular"
                className="inline-flex items-center px-4 py-2 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-xl hover:bg-green-200 dark:hover:bg-green-900/30 transition-colors font-medium"
              >
                View All Popular
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={containerVariants}
            >
              {popular.map((video, index) => (
                <motion.div
                  key={video.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <VideoCard video={video} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Professional Empty State */}
      {!isLoading && latest.length === 0 && trending.length === 0 && popular.length === 0 && featured.length === 0 && (
        <motion.section 
          className="py-20 lg:py-32"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              className="w-32 h-32 bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/20 dark:to-accent-900/20 rounded-3xl flex items-center justify-center mx-auto mb-8"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Upload className="h-16 w-16 text-primary-600 dark:text-primary-400" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Welcome to FirehuNTER!
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
                It looks like we're just getting started. Be the first to upload some amazing content 
                and get featured on the homepage!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                {isAuthenticated ? (
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      to="/dashboard/upload"
                      className="btn btn-primary btn-lg group"
                    >
                      <Upload className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                      Upload Your First Video
                    </Link>
                  </motion.div>
                ) : (
                  <>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Link
                        to="/register"
                        className="btn btn-primary btn-lg group"
                      >
                        <Crown className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform" />
                        Get Started as Creator
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Link
                        to="/explore"
                        className="btn btn-outline btn-lg group"
                      >
                        <Eye className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                        Explore Platform
                      </Link>
                    </motion.div>
                  </>
                )}
              </div>

              {/* Features Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                {[
                  {
                    icon: Crown,
                    title: "Become a Creator",
                    description: "Share your content and build your audience"
                  },
                  {
                    icon: Heart,
                    title: "Premium Experience",
                    description: "High-quality content with professional features"
                  },
                  {
                    icon: Zap,
                    title: "Monetize Content",
                    description: "Earn from your creativity and passion"
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="text-center p-6 rounded-2xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -4 }}
                  >
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default HomePage; 