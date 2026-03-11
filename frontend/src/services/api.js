import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors and token refresh
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle network errors
    if (!error.response) {
      console.warn('Network error or server unavailable:', error.message);
      return Promise.reject({
        message: 'Network error. Please check your connection.',
        isNetworkError: true
      });
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) {
          throw new Error('No refresh token');
        }

        const response = await axios.post(`${API_BASE_URL}/token/refresh/`, {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('token', access);

        // Retry the original request with new token
        originalRequest.headers.Authorization = `Bearer ${access}`;
        return axios(originalRequest);
      } catch (refreshError) {
        // Refresh failed, clear tokens and redirect to login
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        
        // Only redirect if we're not already on auth pages
        if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
          window.location.href = '/login';
        }
        
        return Promise.reject(refreshError);
      }
    }

    // Handle other errors gracefully
    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  login: (credentials) => api.post('/login/', credentials),
  register: (userData) => api.post('/register/', userData),
  logout: (data) => api.post('/logout/', data),
  refreshToken: (refresh) => api.post('/token/refresh/', refresh),
  getProfile: () => api.get('/profile/'),
  updateProfile: (data) => api.patch('/profile/', data),
  changePassword: (data) => api.post('/change-password/', data),
  becomeCreator: () => api.post('/become-creator/'),
  getCreatorProfile: () => api.get('/creator-profile/'),
  updateCreatorProfile: (data) => api.patch('/creator-profile/', data),
  uploadAvatar: (file) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return api.post('/upload-avatar/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  uploadCover: (file) => {
    const formData = new FormData();
    formData.append('cover_image', file);
    return api.post('/upload-cover/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const verificationAPI = {
  submitVerification: (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      formData.append(key, data[key]);
    });
    return api.post('/verification/request/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getVerificationStatus: () => api.get('/verification/status/'),
};

export const contentAPI = {
  getVideos: (params) => api.get('/videos/', { params }),
  getVideo: (id) => api.get(`/videos/${id}/`),
  uploadVideo: (data) => {
    console.log('🚀 Starting video upload...');
    
    // Basic validation
    if (!data || !data.has) {
      throw new Error('Invalid FormData object provided');
    }
    
    // Verify required fields
    if (!data.has('title') || !data.get('title').trim()) {
      throw new Error('Title is required');
    }
    
    if (!data.has('original_file')) {
      throw new Error('Video file is required');
    }
    
    const file = data.get('original_file');
    if (!file || !file.name || typeof file.size !== 'number') {
      throw new Error('Invalid video file');
    }
    
    console.log(`✅ Uploading: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)}MB)`);
    
    return api.post('/videos/upload/', data, {
      headers: {
        // Don't set Content-Type - let browser handle multipart/form-data boundary
      },
      timeout: 300000, // 5 minutes timeout for large files
    }).then(response => {
      console.log('✅ Video upload successful!');
      return response;
    }).catch(error => {
      console.error('❌ Video upload failed:', error.response?.data || error.message);
      throw error;
    });
  },
  updateVideo: (id, data) => api.patch(`/videos/${id}/`, data),
  deleteVideo: (id) => api.delete(`/videos/${id}/`),
  likeVideo: (id, value) => api.post(`/videos/${id}/like/`, { value }),
  unlikeVideo: (id) => api.delete(`/videos/${id}/like/`),
  getComments: (videoId) => api.get(`/videos/${videoId}/comments/`),
  addComment: (videoId, data) => api.post(`/videos/${videoId}/comments/`, data),
  likeComment: (commentId, value) => api.post(`/comments/${commentId}/like/`, { value }),
  unlikeComment: (commentId) => api.delete(`/comments/${commentId}/like/`),
  reportVideo: (id, data) => api.post(`/videos/${id}/report/`, data),
  shareVideo: (id, data) => api.post(`/videos/${id}/share/`, data),
  downloadVideo: (id) => api.get(`/videos/${id}/download/`),
  getCategories: () => {
    return api.get('/categories/').then(response => {
      console.log('✅ Categories loaded:', response.data?.length || 'unknown count');
      return response;
    }).catch(error => {
      console.error('❌ Categories loading failed:', error);
      throw error;
    });
  },
  getCategoriesWithStats: () => api.get('/categories/stats/'),
  getCategoryVideos: (categorySlug) => api.get(`/categories/${categorySlug}/`),
  getTags: () => api.get('/tags/'),
  getHomepageContent: () => {
    console.log('📡 Fetching homepage content...');
    return api.get('/homepage/').then(response => {
      console.log('✅ Homepage API response received');
      console.log('📊 Response status:', response.status);
      return response;
    }).catch(error => {
      console.error('❌ Homepage API failed:', error);
      throw error;
    });
  },
};

export const searchAPI = {
  search: (query, params) => api.get('/search/', { params: { q: query, ...params } }),
  getCategories: () => api.get('/categories/'),
  getTags: () => api.get('/tags/'),
  getTrending: () => api.get('/videos/trending/'),
  getRecommended: () => api.get('/videos/recommended/'),
};

export const subscriptionAPI = {
  getSubscriptions: () => api.get('/subscriptions/'),
  subscribe: (creatorId, data) => api.post(`/subscriptions/${creatorId}/`, data),
  unsubscribe: (creatorId) => api.delete(`/subscriptions/${creatorId}/`),
  getSubscribers: () => api.get('/subscribers/'),
};

export const paymentAPI = {
  getPaymentMethods: () => api.get('/payment-methods/'),
  addPaymentMethod: (data) => api.post('/payment-methods/', data),
  removePaymentMethod: (id) => api.delete(`/payment-methods/${id}/`),
  getPayoutMethods: () => api.get('/payout-methods/'),
  addPayoutMethod: (data) => api.post('/payout-methods/', data),
  removePayoutMethod: (id) => api.delete(`/payout-methods/${id}/`),
  getEarnings: (params) => api.get('/earnings/', { params }),
  requestPayout: (data) => api.post('/payouts/', data),
  getPayouts: () => api.get('/payouts/'),
  tipCreator: (creatorId, data) => api.post(`/tips/${creatorId}/`, data),
  purchaseVideo: (videoId, data) => api.post(`/videos/${videoId}/purchase/`, data),
};

export const analyticsAPI = {
  getStats: () => api.get('/stats/'),
  getVideoStats: (videoId) => api.get(`/videos/${videoId}/stats/`),
  getCreatorStats: (creatorId) => api.get(`/creators/${creatorId}/stats/`),
};

export default api; 