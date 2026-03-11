import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Home,
  Compass,
  Upload,
  User,
  Heart,
  DollarSign,
  Settings,
  BarChart3,
  Users,
  Video,
  TrendingUp,
  PlayCircle,
  Info
} from 'lucide-react';

const Sidebar = () => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  const navigation = [
    {
      name: 'Home',
      href: '/',
      icon: Home,
      current: location.pathname === '/',
      public: true,
    },
    {
      name: 'Explore',
      href: '/explore',
      icon: Compass,
      current: location.pathname === '/explore',
      public: true,
    },
    {
      name: 'About',
      href: '/about',
      icon: Info,
      current: location.pathname === '/about',
      public: true,
    },
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: BarChart3,
      current: location.pathname === '/dashboard',
      authRequired: true,
    },
    {
      name: 'Upload Video',
      href: '/dashboard/upload',
      icon: Upload,
      current: location.pathname === '/dashboard/upload',
      authRequired: true,
    },
    {
      name: 'My Videos',
      href: '/dashboard/my-videos',
      icon: Video,
      current: location.pathname === '/dashboard/my-videos',
      authRequired: true,
    },
    {
      name: 'Subscriptions',
      href: '/dashboard/subscriptions',
      icon: Heart,
      current: location.pathname === '/dashboard/subscriptions',
      authRequired: true,
    },
    {
      name: 'Earnings',
      href: '/dashboard/earnings',
      icon: DollarSign,
      current: location.pathname === '/dashboard/earnings',
      authRequired: true,
    },
    {
      name: 'Analytics',
      href: '/dashboard/analytics',
      icon: TrendingUp,
      current: location.pathname === '/dashboard/analytics',
      authRequired: true,
    },
    {
      name: 'Subscribers',
      href: '/dashboard/subscribers',
      icon: Users,
      current: location.pathname === '/dashboard/subscribers',
      authRequired: true,
    },
    {
      name: 'Profile',
      href: '/dashboard/profile',
      icon: User,
      current: location.pathname === '/dashboard/profile',
      authRequired: true,
    },
    {
      name: 'Settings',
      href: '/dashboard/settings',
      icon: Settings,
      current: location.pathname === '/dashboard/settings',
      authRequired: true,
    },
  ];

  // Show public items always, and auth items only when authenticated
  const filteredNavigation = navigation.filter(item => {
    if (item.public) return true;
    if (item.authRequired) return isAuthenticated;
    return true;
  });

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-full flex flex-col overflow-hidden">
      {/* Logo */}
      <div className="p-6 flex-shrink-0">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center">
            <PlayCircle className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">EroStream</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6 pb-6 overflow-y-auto">
        <div className="space-y-1">
          {filteredNavigation.map((item) => {
            const isDisabled = item.authRequired && !isAuthenticated;
            
            return (
              <Link
                key={item.name}
                to={isDisabled ? '#' : item.href}
                onClick={(e) => {
                  if (isDisabled) {
                    e.preventDefault();
                  }
                }}
                className={`group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isDisabled
                    ? 'text-gray-400 dark:text-gray-500 cursor-not-allowed opacity-60'
                    : item.current
                    ? 'bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white hover:scale-105'
                }`}
                title={isDisabled ? 'Please login to access this feature' : item.name}
              >
                <item.icon
                  className={`mr-3 h-5 w-5 transition-all duration-200 ${
                    isDisabled
                      ? 'text-gray-400 dark:text-gray-500'
                      : item.current
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300'
                  }`}
                />
                <span className="truncate">{item.name}</span>
                {isDisabled && (
                  <span className="ml-auto text-xs text-gray-400">🔒</span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Login prompt for unauthenticated users */}
        {!isAuthenticated && (
          <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
            <p className="text-sm text-primary-700 dark:text-primary-300 mb-3">
              Login to access all features!
            </p>
            <div className="space-y-2">
              <Link
                to="/login"
                className="block w-full text-center px-3 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block w-full text-center px-3 py-2 border border-primary-600 text-primary-600 dark:text-primary-400 text-sm font-medium rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* User Info */}
      {isAuthenticated && user && (
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {user.display_name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {user.display_name || user.email}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate flex items-center">
                {user.user_type === 'creator' ? (
                  <>
                    <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-1"></span>
                    Creator
                  </>
                ) : (
                  <>
                    <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mr-1"></span>
                    Viewer
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar; 