import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { Play, Eye, Heart, Clock, Crown, Star, Lock } from 'lucide-react';

const VideoCard = ({ video }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  if (!video) {
    return null;
  }
  
  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const formatViews = (views) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  return (
    <motion.div 
      className="card card-interactive group overflow-hidden"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <Link to={`/video/${video.id}`}>
          {video.thumbnail ? (
            <motion.img
              src={video.thumbnail}
              alt={video.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 flex items-center justify-center relative">
              <Play className="h-12 w-12 text-white animate-pulse" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            </div>
          )}
          
          {/* Premium/Featured badges */}
          <div className="absolute top-2 left-2 flex gap-2">
            {video.is_premium && (
              <motion.div 
                className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Crown className="h-3 w-3" />
                Premium
              </motion.div>
            )}
            {video.is_featured && (
              <motion.div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Star className="h-3 w-3" />
                Featured
              </motion.div>
            )}
          </div>
          
          {/* Duration overlay */}
          <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg font-medium">
            {formatDuration(video.duration)}
          </div>
          
          {/* Play button overlay */}
          <motion.div 
            className="absolute inset-0 bg-black/40 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div 
              className="bg-white/95 backdrop-blur-sm rounded-full p-4 shadow-2xl"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Play className="h-8 w-8 text-primary-600 fill-current ml-1" />
            </motion.div>
          </motion.div>
        </Link>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <Link to={`/video/${video.id}`}>
          <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors text-base leading-snug">
            {video.title}
          </h3>
        </Link>

        {/* Creator info */}
        <Link to={`/creator/${video.creator.id}`} className="block mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              {video.creator.avatar ? (
                <img
                  src={video.creator.avatar}
                  alt={video.creator.display_name}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-200 dark:ring-gray-700"
                />
              ) : (
                <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center ring-2 ring-gray-200 dark:ring-gray-700">
                  <span className="text-white text-xs font-semibold">
                    {video.creator.display_name?.charAt(0) || 'C'}
                  </span>
                </div>
              )}
              {video.creator.is_verified_creator && (
                <Crown className="absolute -top-1 -right-1 h-4 w-4 text-yellow-500" />
              )}
            </div>
            <div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                {video.creator.display_name}
              </span>
              {video.creator.is_verified_creator && (
                <div className="text-xs text-primary-600 dark:text-primary-400 font-medium">
                  Verified Creator
                </div>
              )}
            </div>
          </div>
        </Link>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5">
              <Eye className="h-4 w-4" />
              <span className="font-medium">{formatViews(video.views)}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <Heart className="h-4 w-4 text-red-500" />
              <span className="font-medium">{formatViews(video.likes)}</span>
            </div>
          </div>
          <div className="flex items-center space-x-1.5">
            <Clock className="h-4 w-4" />
            <span>{formatDistanceToNow(new Date(video.created_at), { addSuffix: true })}</span>
          </div>
        </div>

        {/* Tags */}
        {video.tags && video.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {video.tags.slice(0, 2).map((tag) => (
              <span
                key={tag.id}
                className="inline-block px-3 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full font-medium hover:bg-primary-100 hover:text-primary-700 dark:hover:bg-primary-900/20 dark:hover:text-primary-400 transition-colors cursor-pointer"
              >
                #{tag.name}
              </span>
            ))}
            {video.tags.length > 2 && (
              <span className="inline-block px-3 py-1 text-xs text-gray-500 dark:text-gray-400 rounded-full bg-gray-50 dark:bg-gray-800/50">
                +{video.tags.length - 2}
              </span>
            )}
          </div>
        )}

        {/* Access level indicator */}
        {video.access_level !== 'public' && (
          <div className="flex items-center justify-center pt-2 border-t border-gray-200 dark:border-gray-700">
            <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs rounded-full font-medium ${
              video.access_level === 'subscribers' 
                ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400'
                : video.access_level === 'pay_per_view'
                ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/20 dark:text-accent-400'
                : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}>
              <Lock className="h-3 w-3" />
              {video.access_level === 'subscribers' && 'Subscribers Only'}
              {video.access_level === 'pay_per_view' && `$${video.price} PPV`}
              {video.access_level === 'private' && 'Private'}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default VideoCard; 