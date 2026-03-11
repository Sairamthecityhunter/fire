import React from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import Sidebar from './Sidebar';
import { useAuth } from '../../contexts/AuthContext';

const Layout = ({ children }) => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Header />
      
      <div className="flex pt-16"> {/* Add top padding for fixed header */}
        {isAuthenticated && (
          <div className="w-64 flex-shrink-0 hidden lg:block">
            <Sidebar />
          </div>
        )}
        
        <motion.main 
          className="flex-1 min-h-screen"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="w-full h-full p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </motion.main>
      </div>
    </div>
  );
};

export default Layout; 