import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, User, Calendar, Crown, Eye, LogIn, Trash2, RefreshCw } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const LocalUserManager = ({ isOpen, onClose }) => {
  const { getLocalUsers, switchToLocalUser, user: currentUser } = useAuth();
  const [localUsers, setLocalUsers] = useState([]);

  useEffect(() => {
    if (isOpen) {
      const users = getLocalUsers();
      setLocalUsers(users);
    }
  }, [isOpen, getLocalUsers]);

  const handleSwitchUser = (email) => {
    switchToLocalUser(email);
    onClose();
  };

  const handleDeleteUser = (email) => {
    try {
      const users = getLocalUsers();
      const filteredUsers = users.filter(u => u.user.email !== email);
      localStorage.setItem('erostream_users', JSON.stringify(filteredUsers));
      setLocalUsers(filteredUsers);
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleRefresh = () => {
    const users = getLocalUsers();
    setLocalUsers(users);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
        <div className="flex min-h-full items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary-100 dark:bg-primary-900/20 rounded-lg">
                  <Users className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Local User Accounts
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {localUsers.length} account{localUsers.length !== 1 ? 's' : ''} stored locally
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleRefresh}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <RefreshCw className="h-5 w-5" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Users List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {localUsers.length > 0 ? (
                localUsers.map((userData, index) => (
                  <motion.div
                    key={userData.user.email}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`border rounded-lg p-4 transition-colors ${
                      currentUser?.email === userData.user.email
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/10'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            userData.user.user_type === 'creator' 
                              ? 'bg-purple-100 dark:bg-purple-900/20' 
                              : 'bg-blue-100 dark:bg-blue-900/20'
                          }`}>
                            {userData.user.user_type === 'creator' ? (
                              <Crown className="h-6 w-6 text-purple-600" />
                            ) : (
                              <User className="h-6 w-6 text-blue-600" />
                            )}
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium text-gray-900 dark:text-white truncate">
                              {userData.user.display_name}
                            </h3>
                            {currentUser?.email === userData.user.email && (
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                            {userData.user.email}
                          </p>
                          <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500 dark:text-gray-400">
                            <span className="flex items-center space-x-1">
                              <Crown className="h-3 w-3" />
                              <span className="capitalize">{userData.user.user_type}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3" />
                              <span>{new Date(userData.timestamp).toLocaleDateString()}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {currentUser?.email !== userData.user.email && (
                          <>
                            <button
                              onClick={() => handleSwitchUser(userData.user.email)}
                              className="flex items-center space-x-1 px-3 py-1 bg-primary-600 text-white text-sm rounded-lg hover:bg-primary-700 transition-colors"
                            >
                              <LogIn className="h-3 w-3" />
                              <span>Switch</span>
                            </button>
                            <button
                              onClick={() => handleDeleteUser(userData.user.email)}
                              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 dark:text-gray-400 mb-2">
                    No local accounts found
                  </p>
                  <p className="text-sm text-gray-400">
                    Register or login to save accounts locally
                  </p>
                </div>
              )}
            </div>

            {/* Info Footer */}
            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                <Eye className="h-4 w-4" />
                <span>
                  User accounts are stored locally on this computer for quick access. 
                  This feature helps you switch between different accounts without re-entering credentials.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default LocalUserManager; 