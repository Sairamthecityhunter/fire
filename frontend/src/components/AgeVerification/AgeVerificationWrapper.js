import React, { useState, useEffect } from 'react';
import AgeVerificationModal from './AgeVerificationModal';

const UnderageRedirect = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
        <div className="mb-6">
          <div className="mx-auto flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full mb-4">
            <span className="text-2xl">🚫</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Access Restricted
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            This website contains adult content and is restricted to users 18 years of age and older.
          </p>
        </div>
        
        <div className="space-y-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            If you're looking for age-appropriate content, we recommend:
          </p>
          
          <div className="space-y-2">
            <a 
              href="https://www.youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              YouTube
            </a>
            <a 
              href="https://www.netflix.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Netflix
            </a>
            <a 
              href="https://www.twitch.tv" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Twitch
            </a>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Thank you for your understanding. We take age verification seriously to ensure compliance with all applicable laws.
          </p>
        </div>
      </div>
    </div>
  );
};

const AgeVerificationWrapper = ({ children }) => {
  const [isVerified, setIsVerified] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showUnderageRedirect, setShowUnderageRedirect] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user has already been verified
    const checkAgeVerification = () => {
      try {
        const verificationData = localStorage.getItem('ageVerified');
        if (verificationData) {
          const data = JSON.parse(verificationData);
          const verificationDate = new Date(data.timestamp);
          const now = new Date();
          
          // Check if verification is still valid (24 hours)
          const timeDiff = now.getTime() - verificationDate.getTime();
          const hoursDiff = timeDiff / (1000 * 3600);
          
          if (hoursDiff < 24 && data.verified) {
            setIsVerified(true);
          } else {
            // Clear expired verification
            localStorage.removeItem('ageVerified');
            setShowModal(true);
          }
        } else {
          setShowModal(true);
        }
      } catch (error) {
        console.error('Error checking age verification:', error);
        setShowModal(true);
      } finally {
        setIsLoading(false);
      }
    };

    checkAgeVerification();
  }, []);

  const handleAgeVerification = (verificationData) => {
    setIsVerified(true);
    setShowModal(false);
    
    // Track verification event (for analytics)
    if (window.gtag) {
      window.gtag('event', 'age_verification', {
        event_category: 'compliance',
        event_label: 'verified',
      });
    }
  };

  const handleDeclineVerification = () => {
    setShowModal(false);
    setShowUnderageRedirect(true);
    
    // Track decline event (for analytics)
    if (window.gtag) {
      window.gtag('event', 'age_verification', {
        event_category: 'compliance',
        event_label: 'declined',
      });
    }
  };

  // Show loading spinner while checking verification
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Show underage redirect if user declined verification
  if (showUnderageRedirect) {
    return <UnderageRedirect />;
  }

  return (
    <>
      {/* Age Verification Modal */}
      <AgeVerificationModal
        isOpen={showModal}
        onVerify={handleAgeVerification}
        onDecline={handleDeclineVerification}
      />
      
      {/* Main App Content (only shown if verified) */}
      {isVerified && children}
    </>
  );
};

export default AgeVerificationWrapper; 