import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { useQuery, useQueryClient } from 'react-query';
import toast from 'react-hot-toast';
import { authAPI } from '../services/api';

const AuthContext = createContext();

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  isAuthenticated: false,
  isLoading: true,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isLoading: true,
      };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
};

// Local Storage Helper Functions
const saveUserToLocalStorage = (user, token) => {
  try {
    const userData = {
      user,
      token,
      timestamp: new Date().toISOString(),
    };
    
    // Get existing users from localStorage
    const existingUsers = JSON.parse(localStorage.getItem('erostream_users') || '[]');
    
    // Check if user already exists (by email)
    const userIndex = existingUsers.findIndex(u => u.user.email === user.email);
    
    if (userIndex >= 0) {
      // Update existing user
      existingUsers[userIndex] = userData;
    } else {
      // Add new user
      existingUsers.push(userData);
    }
    
    // Save back to localStorage
    localStorage.setItem('erostream_users', JSON.stringify(existingUsers));
    localStorage.setItem('erostream_current_user', JSON.stringify(userData));
    
    console.log('✅ User data saved to local storage:', user.email);
  } catch (error) {
    console.error('❌ Error saving user to localStorage:', error);
  }
};

const getUsersFromLocalStorage = () => {
  try {
    return JSON.parse(localStorage.getItem('erostream_users') || '[]');
  } catch (error) {
    console.error('❌ Error getting users from localStorage:', error);
    return [];
  }
};

const getCurrentUserFromLocalStorage = () => {
  try {
    return JSON.parse(localStorage.getItem('erostream_current_user') || 'null');
  } catch (error) {
    console.error('❌ Error getting current user from localStorage:', error);
    return null;
  }
};

const removeUserFromLocalStorage = () => {
  try {
    localStorage.removeItem('erostream_current_user');
    console.log('✅ Current user removed from local storage');
  } catch (error) {
    console.error('❌ Error removing user from localStorage:', error);
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const queryClient = useQueryClient();

  // Load user from localStorage on app start
  useEffect(() => {
    const localUser = getCurrentUserFromLocalStorage();
    if (localUser && localUser.token && !state.token) {
      localStorage.setItem('token', localUser.token);
      localStorage.setItem('refreshToken', localUser.refresh || '');
    }
  }, []);

  // Fetch user data if token exists
  const { data: userData, isLoading: userLoading } = useQuery(
    ['user', state.token],
    () => authAPI.getProfile(),
    {
      enabled: !!state.token,
      retry: false,
      onSuccess: (response) => {
        const user = response.data;
        dispatch({ type: 'UPDATE_USER', payload: user });
        if (state.token) {
          dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: state.token } });
          // Update local storage with fresh user data
          saveUserToLocalStorage(user, state.token);
        }
      },
      onError: () => {
        dispatch({ type: 'LOGIN_FAILURE' });
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        removeUserFromLocalStorage();
      },
    }
  );

  useEffect(() => {
    if (!state.token) {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.token]);

  const login = async (credentials) => {
    try {
      dispatch({ type: 'LOGIN_START' });
      
      console.log('🚀 Attempting login with email:', credentials.email);
      
      // Try backend first
      try {
        const response = await authAPI.login(credentials);
        const { user, access, refresh } = response.data;
        
        localStorage.setItem('token', access);
        localStorage.setItem('refreshToken', refresh);
        
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: access } });
        
        // Save to local storage
        saveUserToLocalStorage(user, access);
        
        toast.success(`Welcome back, ${user.display_name}! 🎬`);
        
        return { success: true };
      } catch (backendError) {
        console.log('⚠️ Backend not available, checking local storage');
        
        // Check local storage for user
        const existingUsers = getUsersFromLocalStorage();
        const localUser = existingUsers.find(u => u.user.email === credentials.email);
        
        if (localUser) {
          // Create a mock JWT token
          const mockToken = btoa(JSON.stringify({
            user_id: localUser.user.id,
            email: localUser.user.email,
            exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
          }));
          
          localStorage.setItem('token', mockToken);
          localStorage.setItem('refreshToken', mockToken);
          
          dispatch({ type: 'LOGIN_SUCCESS', payload: { user: localUser.user, token: mockToken } });
          
          // Update current user in localStorage
          localStorage.setItem('erostream_current_user', JSON.stringify({
            user: localUser.user,
            token: mockToken,
            timestamp: new Date().toISOString()
          }));
          
          toast.success(`Welcome back, ${localUser.user.display_name}! 🎬 (Local Mode)`);
          
          return { success: true };
        } else {
          toast.error('Invalid email or password.');
          dispatch({ type: 'LOGIN_FAILURE' });
          return { success: false, error: 'Invalid email or password.' };
        }
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      
      console.error('❌ Login error:', error);
      
      toast.error('Login failed. Please try again.');
      
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const register = async (userData) => {
    try {
      dispatch({ type: 'LOGIN_START' });
      
      console.log('🚀 Attempting registration with data:', userData);
      
      // Try backend first
      try {
        const response = await authAPI.register(userData);
        const { user, access, refresh } = response.data;
        
        localStorage.setItem('token', access);
        localStorage.setItem('refreshToken', refresh);
        
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: access } });
        
        // Save to local storage
        saveUserToLocalStorage(user, access);
        
        toast.success(`Welcome to EroStream, ${user.display_name}! 🎬✨`);
        
        return { success: true };
      } catch (backendError) {
        console.log('⚠️ Backend not available, using local storage fallback');
        
        // Check if email already exists in local storage
        const existingUsers = getUsersFromLocalStorage();
        const existingUser = existingUsers.find(u => u.user.email === userData.email);
        
        if (existingUser) {
          toast.error('Email already registered. Please use a different email.');
          dispatch({ type: 'LOGIN_FAILURE' });
          return { 
            success: false, 
            error: 'Email already registered. Please use a different email.',
            fieldErrors: { email: 'Email already registered. Please use a different email.' }
          };
        }
        
        // Create user object for local storage
        const newUser = {
          id: Date.now().toString(),
          email: userData.email,
          display_name: userData.display_name,
          user_type: userData.user_type || 'viewer',
          avatar: null,
          bio: null,
          country: null,
          is_verified: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        
        // Create a mock JWT token
        const mockToken = btoa(JSON.stringify({
          user_id: newUser.id,
          email: newUser.email,
          exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
        }));
        
        localStorage.setItem('token', mockToken);
        localStorage.setItem('refreshToken', mockToken);
        
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user: newUser, token: mockToken } });
        
        // Save to local storage
        saveUserToLocalStorage(newUser, mockToken);
        
        toast.success(`Welcome to EroStream, ${newUser.display_name}! 🎬✨ (Local Mode)`);
        
        return { success: true };
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      
      console.error('❌ Registration error:', error);
      
      toast.error('Registration failed. Please try again.');
      
      return { 
        success: false, 
        error: 'Registration failed. Please try again.',
        fieldErrors: {}
      };
    }
  };

  const logout = async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken) {
        await authAPI.logout({ refresh: refreshToken });
      }
    } catch (error) {
      // Ignore logout errors
    } finally {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
      removeUserFromLocalStorage();
    
    dispatch({ type: 'LOGOUT' });
    queryClient.clear();
    
      toast.success('Logged out successfully! See you soon! 👋');
    }
  };

  const updateUser = (userData) => {
    dispatch({ type: 'UPDATE_USER', payload: userData });
    // Update local storage
    if (state.token) {
      saveUserToLocalStorage(userData, state.token);
    }
  };

  const refreshToken = async () => {
    try {
      const refresh = localStorage.getItem('refreshToken');
      if (!refresh) throw new Error('No refresh token');
      
      const response = await authAPI.refreshToken({ refresh });
      const { access } = response.data;
      
      localStorage.setItem('token', access);
      
      return access;
    } catch (error) {
      logout();
      throw error;
    }
  };

  // Function to get all local users (for debugging or admin purposes)
  const getLocalUsers = () => {
    try {
      return getUsersFromLocalStorage() || [];
    } catch (error) {
      console.error('Error getting local users:', error);
      return [];
    }
  };

  // Function to switch between local users (for testing)
  const switchToLocalUser = (email) => {
    try {
      if (!email) return;
      
      const users = getUsersFromLocalStorage() || [];
      const user = users.find(u => u && u.user && u.user.email === email);
      
      if (user && user.token) {
        localStorage.setItem('token', user.token);
        localStorage.setItem('erostream_current_user', JSON.stringify(user));
        window.location.reload(); // Reload to trigger auth check
      }
    } catch (error) {
      console.error('Error switching to local user:', error);
    }
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    updateUser,
    refreshToken,
    getLocalUsers,
    switchToLocalUser,
    isLoading: state.isLoading || userLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 