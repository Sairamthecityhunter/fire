import React, { useState, useEffect } from 'react';
import { useQuery } from 'react-query';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Clock, 
  Eye, 
  Heart, 
  Star,
  TrendingUp,
  Calendar,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { contentAPI, searchAPI } from '../services/api';
import VideoCard from '../components/Video/VideoCard';

const ExplorePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    duration: searchParams.get('duration') || '',
    sortBy: searchParams.get('sort') || 'trending',
    tags: searchParams.get('tags')?.split(',') || [],
    accessLevel: searchParams.get('access') || '',
  });

  // Fetch categories
  const { data: categories = [], isLoading: categoriesLoading, error: categoriesError } = useQuery(
    ['categories'],
    () => contentAPI.getCategories(),
    { 
      staleTime: 10 * 60 * 1000,
      onSuccess: (data) => {
        console.log('Categories loaded successfully:', data);
      },
      onError: (error) => {
        console.error('Failed to load categories:', error);
      }
    }
  );

  // Fetch tags
  const { data: tags = [] } = useQuery(
    ['tags'],
    () => contentAPI.getTags(),
    { staleTime: 10 * 60 * 1000 }
  );

  // Fetch videos with filters
  const { data: videosData, isLoading, refetch } = useQuery(
    ['explore-videos', filters, searchQuery],
    () => {
      const params = {
        search: searchQuery,
        category: filters.category,
        duration_min: filters.duration === 'short' ? 0 : filters.duration === 'medium' ? 300 : filters.duration === 'long' ? 1200 : undefined,
        duration_max: filters.duration === 'short' ? 300 : filters.duration === 'medium' ? 1200 : undefined,
        ordering: filters.sortBy === 'trending' ? '-views' : 
                 filters.sortBy === 'newest' ? '-created_at' : 
                 filters.sortBy === 'popular' ? '-likes' : 
                 filters.sortBy === 'duration' ? '-duration' : '-views',
        access_level: filters.accessLevel,
        tags: filters.tags.join(','),
      };
      
      // Remove undefined values
      Object.keys(params).forEach(key => {
        if (params[key] === undefined || params[key] === '') {
          delete params[key];
        }
      });
      
      return contentAPI.getVideos(params);
    },
    {
      staleTime: 2 * 60 * 1000,
      keepPreviousData: true,
    }
  );

  const videos = videosData?.results || [];

  useEffect(() => {
    // Update URL params when filters change
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (filters.category) params.set('category', filters.category);
    if (filters.duration) params.set('duration', filters.duration);
    if (filters.sortBy !== 'trending') params.set('sort', filters.sortBy);
    if (filters.tags.length > 0) params.set('tags', filters.tags.join(','));
    if (filters.accessLevel) params.set('access', filters.accessLevel);
    
    setSearchParams(params);
  }, [filters, searchQuery, setSearchParams]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleTagToggle = (tagName) => {
    setFilters(prev => ({
      ...prev,
      tags: prev.tags.includes(tagName)
        ? prev.tags.filter(t => t !== tagName)
        : [...prev.tags, tagName]
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      duration: '',
      sortBy: 'trending',
      tags: [],
      accessLevel: '',
    });
    setSearchQuery('');
  };

  const categoryGroups = [
    {
      title: 'Most Popular',
      icon: '🔥',
      categories: Array.isArray(categories) 
        ? categories.filter(cat => ['amateur', 'milf', 'teen-18plus', 'bbw', 'big-tits', 'anal'].includes(cat.slug))
        : (categories?.data || []).filter(cat => ['amateur', 'milf', 'teen-18plus', 'bbw', 'big-tits', 'anal'].includes(cat.slug))
    },
    {
      title: 'By Orientation',
      icon: '🌈',
      categories: Array.isArray(categories)
        ? categories.filter(cat => ['lesbian', 'gay', 'transgender', 'couple', 'solo-female'].includes(cat.slug))
        : (categories?.data || []).filter(cat => ['lesbian', 'gay', 'transgender', 'couple', 'solo-female'].includes(cat.slug))
    },
    {
      title: 'By Ethnicity',
      icon: '🌍',
      categories: Array.isArray(categories)
        ? categories.filter(cat => ['ebony', 'asian', 'latina', 'interracial'].includes(cat.slug))
        : (categories?.data || []).filter(cat => ['ebony', 'asian', 'latina', 'interracial'].includes(cat.slug))
    },
    {
      title: 'Content Style',
      icon: '💫',
      categories: Array.isArray(categories)
        ? categories.filter(cat => ['blowjob', 'facial', 'creampie', 'squirt', 'hardcore', 'pov'].includes(cat.slug))
        : (categories?.data || []).filter(cat => ['blowjob', 'facial', 'creampie', 'squirt', 'hardcore', 'pov'].includes(cat.slug))
    },
    {
      title: 'Group & Multi-Partner',
      icon: '👥',
      categories: Array.isArray(categories)
        ? categories.filter(cat => ['threesome', 'gangbang'].includes(cat.slug))
        : (categories?.data || []).filter(cat => ['threesome', 'gangbang'].includes(cat.slug))
    },
    {
      title: 'Fetish & Kink',
      icon: '🔗',
      categories: Array.isArray(categories)
        ? categories.filter(cat => ['fetish', 'bdsm', 'cuckold', 'voyeur', 'public', 'schoolgirl'].includes(cat.slug))
        : (categories?.data || []).filter(cat => ['fetish', 'bdsm', 'cuckold', 'voyeur', 'public', 'schoolgirl'].includes(cat.slug))
    },
    {
      title: 'Premium & Special',
      icon: '⭐',
      categories: Array.isArray(categories)
        ? categories.filter(cat => ['vr', 'live-cam', 'premium', 'compilation'].includes(cat.slug))
        : (categories?.data || []).filter(cat => ['vr', 'live-cam', 'premium', 'compilation'].includes(cat.slug))
    }
  ];

  // Debug logging
  console.log('Categories data structure:', categories);
  console.log('Category groups:', categoryGroups);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Explore Content
          </h1>
          
          {/* Search Bar */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search videos, creators, tags..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:text-white"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-2 px-4 py-3 border rounded-lg transition-colors ${
                  showFilters 
                    ? 'bg-primary-600 text-white border-primary-600' 
                    : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
              </button>
              
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-gray-600 dark:text-gray-400'}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'text-gray-600 dark:text-gray-400'}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.slug}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Duration Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Duration
                  </label>
                  <select
                    value={filters.duration}
                    onChange={(e) => handleFilterChange('duration', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="">Any Duration</option>
                    <option value="short">Short (0-5 min)</option>
                    <option value="medium">Medium (5-20 min)</option>
                    <option value="long">Long (20+ min)</option>
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Sort By
                  </label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="trending">Trending</option>
                    <option value="newest">Newest</option>
                    <option value="popular">Most Popular</option>
                    <option value="duration">Longest</option>
                  </select>
                </div>

                {/* Access Level */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Access
                  </label>
                  <select
                    value={filters.accessLevel}
                    onChange={(e) => handleFilterChange('accessLevel', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="">All Content</option>
                    <option value="public">Free</option>
                    <option value="premium">Premium</option>
                    <option value="pay_per_view">Pay Per View</option>
                  </select>
                </div>
              </div>

              {/* Popular Tags */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Popular Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {tags.slice(0, 20).map((tag) => (
                    <button
                      key={tag.id}
                      onClick={() => handleTagToggle(tag.name)}
                      className={`px-3 py-1 rounded-full text-sm transition-colors ${
                        filters.tags.includes(tag.name)
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {tag.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <div className="mt-4 flex justify-end">
                <button
                  onClick={clearFilters}
                  className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                >
                  <X className="h-4 w-4" />
                  <span>Clear All Filters</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Quick Access */}
        {!searchQuery && !Object.values(filters).some(v => Array.isArray(v) ? v.length > 0 : v) && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Browse by Category
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categoryGroups.map((group) => (
                <div key={group.title} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center">
                    <span className="text-lg mr-2">{group.icon}</span>
                    {group.title}
                  </h3>
                  <div className="space-y-2">
                    {group.categories.map((category) => (
                      <Link
                        key={category.id}
                        to={`/category/${category.slug}`}
                        className="block w-full text-left px-3 py-2 rounded-lg text-sm text-gray-600 dark:text-gray-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                        title={category.description}
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                  {group.categories.length === 0 && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                      No categories in this group yet
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-gray-600 dark:text-gray-400">
            {isLoading ? 'Loading...' : `${videos.length} videos found`}
          </p>
          
          {/* Active Filters */}
          {(filters.category || filters.tags.length > 0 || searchQuery) && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Active filters:</span>
              {filters.category && (
                <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded text-xs">
                  {categories.find(c => c.slug === filters.category)?.name}
                </span>
              )}
              {filters.tags.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded text-xs">
                  {tag}
                </span>
              ))}
              {searchQuery && (
                <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded text-xs">
                  "{searchQuery}"
                </span>
              )}
            </div>
          )}
        </div>

        {/* Videos Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {videos.map((video) => (
              <div key={video.id} className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <img
                      src={video.thumbnail || `https://via.placeholder.com/160x90/6366f1/ffffff?text=${video.title.slice(0, 1)}`}
                      alt={video.title}
                      className="w-40 h-24 rounded object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white truncate">
                      {video.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 line-clamp-2">
                      {video.description}
                    </p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{video.views.toLocaleString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Heart className="h-4 w-4" />
                        <span>{video.likes}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!isLoading && videos.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No videos found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Try adjusting your search criteria or browse our categories.
            </p>
            <button
              onClick={clearFilters}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExplorePage; 