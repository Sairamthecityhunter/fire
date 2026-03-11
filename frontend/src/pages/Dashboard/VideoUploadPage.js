import React, { useState, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  File, 
  X, 
  Play, 
  Eye, 
  EyeOff, 
  DollarSign, 
  Tag, 
  Folder,
  AlertCircle,
  CheckCircle,
  Video,
  Image,
  Camera
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useUserStats } from '../../contexts/UserStatsContext';
import { contentAPI } from '../../services/api';
import toast from 'react-hot-toast';

const VideoUploadPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { incrementVideos } = useUserStats();
  const queryClient = useQueryClient();
  const fileInputRef = useRef(null);
  const thumbnailInputRef = useRef(null);
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      access_level: 'public',
      is_premium: false,
    }
  });

  // Fetch categories for dropdown - with fallback data
  const { data: categoriesData, isLoading: categoriesLoading } = useQuery(
    ['categories'],
    () => contentAPI.getCategories(),
    { 
      staleTime: 10 * 60 * 1000,
      retry: false,
      onError: (error) => {
        console.log('Categories API failed, using fallback data');
      }
    }
  );

  // Ensure categories is always an array with fallback data
  const categories = useMemo(() => {
    // Handle different API response formats
    let categoryList = [];
    
    if (categoriesData?.data && Array.isArray(categoriesData.data)) {
      categoryList = categoriesData.data;
    } else if (Array.isArray(categoriesData)) {
      categoryList = categoriesData;
    } else if (categoriesData && categoriesData.results && Array.isArray(categoriesData.results)) {
      categoryList = categoriesData.results;
    }
    
    // If no categories loaded, use fallback
    if (categoryList.length === 0) {
      categoryList = [
        { id: 1, name: 'Adult', slug: 'adult' },
        { id: 2, name: 'Entertainment', slug: 'entertainment' },
        { id: 3, name: 'Education', slug: 'education' },
        { id: 4, name: 'Lifestyle', slug: 'lifestyle' },
        { id: 5, name: 'Performance', slug: 'performance' }
      ];
    }
    
    return categoryList;
  }, [categoriesData]);

  // Upload mutation with progress tracking
  const uploadMutation = useMutation(
    (formData) => contentAPI.uploadVideo(formData),
    {
      onSuccess: (data) => {
        // Increment user video count and show success
        incrementVideos(1);
        
        toast.success('🎬 Video uploaded successfully! Your stats have been updated.', {
          duration: 4000,
          icon: '🎉'
        });
        
        // Invalidate caches to show new video immediately
        queryClient.invalidateQueries(['homepage-content']);
        queryClient.invalidateQueries(['explore-videos']);
        queryClient.invalidateQueries(['my-videos']);
        queryClient.invalidateQueries(['user-videos']);
        
        // Navigate to my videos page to see the uploaded video
        navigate('/dashboard/my-videos');
      },
      onError: (error) => {
        console.error('Upload failed:', error);
        
        let message = 'Failed to upload video';
        if (error.response?.status === 401) {
          message = 'Please log in to upload videos';
        } else if (error.response?.status === 400) {
          const errorData = error.response?.data;
          if (typeof errorData === 'string') {
            message = errorData;
          } else if (errorData?.detail) {
            message = errorData.detail;
          } else if (errorData?.non_field_errors) {
            message = errorData.non_field_errors.join(', ');
          } else if (errorData?.original_file) {
            message = `File error: ${errorData.original_file.join(', ')}`;
          } else if (errorData?.title) {
            message = `Title error: ${errorData.title.join(', ')}`;
          }
        } else if (error.response?.data?.message) {
          message = error.response.data.message;
        }
        
        toast.error(message, { duration: 6000 });
      },
    }
  );

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (file) => {
    if (!file) {
      toast.error('No file selected');
      return;
    }

    // Validate file type
    const validTypes = ['video/mp4', 'video/webm', 'video/mov', 'video/avi', 'video/quicktime'];
    if (!file.type || !validTypes.includes(file.type)) {
      toast.error('Please select a valid video file (MP4, WebM, MOV, AVI)');
      return;
    }

    // Validate file size (max 1GB)
    const maxSize = 1024 * 1024 * 1024; // 1GB
    if (!file.size || file.size > maxSize) {
      toast.error('File size must be less than 1GB');
      return;
    }

    setSelectedFile(file);
    
    // Auto-generate title from filename
    const fileName = file.name ? file.name.replace(/\.[^/.]+$/, "") : "Untitled Video";
    setValue('title', fileName);
    
    // Generate thumbnail preview
    try {
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        video.currentTime = Math.min(5, video.duration / 2);
      };
      video.onseeked = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 320;
        canvas.height = 180;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((blob) => {
            if (blob) {
              setThumbnail(blob);
              setThumbnailPreview(URL.createObjectURL(blob));
            }
          });
        }
      };
      video.src = URL.createObjectURL(file);
    } catch (error) {
      console.warn('Could not generate thumbnail preview');
    }
  };

  const onFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const onThumbnailChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate image type
      if (!file.type.startsWith('image/')) {
        toast.error('Please select a valid image file');
        return;
      }
      
      setThumbnail(file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setThumbnail(null);
    setThumbnailPreview(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    if (thumbnailInputRef.current) {
      thumbnailInputRef.current.value = '';
    }
  };

  const onSubmit = async (data) => {
    try {
      console.log('🎬 Starting video upload process');
      
      // Basic validation
      if (!selectedFile) {
        toast.error('Please select a video file');
        return;
      }
      
      if (!data?.title?.trim()) {
        toast.error('Please enter a title');
        return;
      }
      
      if (!user) {
        toast.error('Please log in to upload videos');
        navigate('/login');
        return;
      }
      
      setIsUploading(true);
      setUploadProgress(0);

      // Create FormData
      const formData = new FormData();
      
      // Add required fields
      formData.append('original_file', selectedFile);
      formData.append('title', data.title.trim());
      
      // Add optional fields
      if (data.description) {
        formData.append('description', data.description);
      }
      
      formData.append('access_level', data.access_level || 'public');
      formData.append('is_premium', data.is_premium ? 'true' : 'false');
      
      if (data.price && (data.access_level === 'pay_per_view' || data.is_premium)) {
        formData.append('price', String(data.price));
      }
      
      if (data.categories) {
        formData.append('categories', String(data.categories));
      }
      
      if (data.tags) {
        formData.append('tags', String(data.tags));
      }

      if (thumbnail) {
        formData.append('thumbnail', thumbnail);
      }
      
      console.log(`📁 Ready to upload: ${selectedFile.name} (${(selectedFile.size / 1024 / 1024).toFixed(2)}MB)`);

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return prev;
          }
          return prev + Math.random() * 10;
        });
      }, 200);

      // Upload the video
      await uploadMutation.mutateAsync(formData);
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      // Clean up
      setTimeout(() => {
        setUploadProgress(0);
        setIsUploading(false);
      }, 1000);
      
    } catch (uploadError) {
      console.error('❌ Upload failed:', uploadError);
      
      const errorMessage = uploadError?.response?.data?.message || 
                          uploadError?.message || 
                          'Upload failed. Please try again.';
      toast.error(errorMessage);
    } finally {
      setIsUploading(false);
    }
  };

  const accessLevel = watch('access_level');
  const isPremium = watch('is_premium');

  // Component safety wrapper
  try {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Upload Your Video 🎬
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Share your content with the world - Upload videos from your desktop
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data" className="p-6">
              {/* File Upload Area */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Video File *
                </label>
                
                {!selectedFile ? (
                  <div
                    className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      dragActive
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      Drop your video here, or{' '}
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-primary-600 hover:text-primary-700 underline"
                      >
                        browse from desktop
                      </button>
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Supports MP4, WebM, MOV, AVI up to 1GB
                    </p>
                    
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      onChange={onFileInputChange}
                      className="hidden"
                    />
                  </div>
                ) : (
                  <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <Video className="h-8 w-8 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {selectedFile?.name || 'Unknown file'}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {selectedFile?.size ? (selectedFile.size / (1024 * 1024)).toFixed(1) : '0'} MB
                          </p>
                        </div>
                      </div>
                      
                      {!isUploading && (
                        <button
                          type="button"
                          onClick={removeFile}
                          className="p-1 text-gray-400 hover:text-red-500"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                    
                    {/* Upload Progress */}
                    {isUploading && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            Uploading...
                          </span>
                          <span className="text-gray-600 dark:text-gray-400">
                            {Math.round(uploadProgress || 0)}%
                          </span>
                        </div>
                        <div className="mt-2 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress || 0}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedFile && (
                <>
                  {/* Thumbnail Section */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Thumbnail
                    </label>
                    <div className="flex items-center space-x-4">
                      {thumbnailPreview && (
                        <img
                          src={thumbnailPreview}
                          alt="Thumbnail preview"
                          className="w-24 h-16 object-cover rounded border"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => thumbnailInputRef.current?.click()}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                      >
                        <Camera className="h-4 w-4 mr-2" />
                        {thumbnailPreview ? 'Change Thumbnail' : 'Upload Custom Thumbnail'}
                      </button>
                      <input
                        ref={thumbnailInputRef}
                        type="file"
                        accept="image/*"
                        onChange={onThumbnailChange}
                        className="hidden"
                      />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Auto-generated if not provided. Recommended: 1280x720px
                    </p>
                  </div>

                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Title */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Title *
                      </label>
                      <input
                        type="text"
                        {...register('title', { required: 'Title is required' })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                        placeholder="Enter a compelling title for your video"
                      />
                      {errors?.title && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                          {errors.title.message}
                        </p>
                      )}
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Category
                      </label>
                      <select
                        {...register('categories')}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Select a category</option>
                        {categories && Array.isArray(categories) ? categories.map((category) => (
                          <option key={category.id || category.slug || Math.random()} value={category.id || category.slug}>
                            {category.name || 'Unknown Category'}
                          </option>
                        )) : (
                          <option value="adult">Adult</option>
                        )}
                      </select>
                    </div>

                    {/* Access Level */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Access Level
                      </label>
                      <select
                        {...register('access_level')}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="public">Public</option>
                        <option value="subscribers">Subscribers Only</option>
                        <option value="pay_per_view">Pay Per View</option>
                        <option value="private">Private</option>
                      </select>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Description
                    </label>
                    <textarea
                      {...register('description')}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      placeholder="Describe your video content..."
                    />
                  </div>

                  {/* Premium and Pricing */}
                  <div className="mb-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          {...register('is_premium')}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                          Premium Content
                        </span>
                      </label>
                    </div>

                    {(isPremium || accessLevel === 'pay_per_view') && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Price ($)
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          {...register('price')}
                          className="w-full md:w-32 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                          placeholder="0.00"
                        />
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Tags
                    </label>
                    <input
                      type="text"
                      {...register('tags')}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      placeholder="Enter tags separated by commas (e.g., entertainment, music, dance)"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Add relevant tags to help users discover your content
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => navigate('/dashboard')}
                      className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={isUploading || uploadMutation.isLoading}
                      className="px-8 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                      {isUploading || uploadMutation.isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Video
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    );
  } catch (renderError) {
    console.error('Component render error:', renderError);
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">There was an error loading the upload page.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }
};

export default VideoUploadPage; 