import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Play, 
  Eye, 
  Calendar, 
  TrendingUp,
  Grid,
  Filter,
  Hash
} from 'lucide-react';
import { contentAPI } from '../services/api';
import VideoCard from '../components/Video/VideoCard';

const CategoryPage = () => {
  const { categorySlug } = useParams();

  // Fetch category videos and details
  const { data: categoryData, isLoading, error } = useQuery(
    ['category-videos', categorySlug],
    () => contentAPI.getCategoryVideos(categorySlug),
    {
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      enabled: !!categorySlug,
      onError: (error) => {
        console.error('Failed to fetch category data:', error);
      }
    }
  );

  // Handle loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-1/4 mb-4"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-8"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-gray-300 dark:bg-gray-700 rounded-lg h-64"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Category Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            The category you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/explore"
            className="inline-flex items-center bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const {
    category = {},
    videos = [],
    related_categories = [],
    total_videos = 0
  } = categoryData?.data || {};

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-4 mb-4">
            <Link
              to="/explore"
              className="p-2 text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {category.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {category.description}
              </p>
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center space-x-1">
              <Play className="h-4 w-4" />
              <span>{total_videos.toLocaleString()} videos</span>
            </span>
            <span className="flex items-center space-x-1">
              <Hash className="h-4 w-4" />
              <span>Category: {category.slug}</span>
            </span>
          </div>
        </motion.div>

        {/* Related Categories */}
        {related_categories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Related Categories
            </h2>
            <div className="flex flex-wrap gap-2">
              {related_categories.map((relatedCategory) => (
                <Link
                  key={relatedCategory.id}
                  to={`/category/${relatedCategory.slug}`}
                  className="px-3 py-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 hover:border-primary-200 dark:hover:border-primary-800 transition-colors"
                >
                  {relatedCategory.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* Videos Grid */}
        {videos.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                <Grid className="h-5 w-5 mr-2" />
                Videos in {category.name}
              </h2>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400">
                  <Filter className="h-4 w-4" />
                </button>
                <select className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  <option value="newest">Latest</option>
                  <option value="popular">Most Popular</option>
                  <option value="views">Most Viewed</option>
                  <option value="likes">Most Liked</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
            
            {/* Load More */}
            {videos.length >= 24 && (
              <div className="text-center mt-8">
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors">
                  Load More Videos
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center py-20"
          >
            <Play className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No videos in this category yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Be the first to upload content in the {category.name} category!
            </p>
            <Link
              to="/dashboard/upload"
              className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Play className="h-4 w-4 mr-2" />
              Upload Video
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage; 