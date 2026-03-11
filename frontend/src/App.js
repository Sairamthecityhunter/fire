import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import AgeVerificationWrapper from './components/AgeVerification/AgeVerificationWrapper';
import ErrorBoundary from './components/ErrorBoundary';
import { Helmet } from 'react-helmet-async';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ExplorePage from './pages/ExplorePage';
import CategoryPage from './pages/CategoryPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import VideoDetailPage from './pages/Video/VideoDetailPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import VideoUploadPage from './pages/Dashboard/VideoUploadPage';
import MyVideosPage from './pages/Dashboard/MyVideosPage';
import SubscriptionsPage from './pages/Dashboard/SubscriptionsPage';
import EarningsPage from './pages/Dashboard/EarningsPage';
import AnalyticsPage from './pages/Dashboard/AnalyticsPage';
import SettingsPage from './pages/Dashboard/SettingsPage';
import ProfilePage from './pages/Dashboard/ProfilePage';
import SubscribersPage from './pages/Dashboard/SubscribersPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <AgeVerificationWrapper>
      <ErrorBoundary>
        <div className="App">
          <Helmet>
            <title>EroStream - Premium Adult Content Platform</title>
            <meta name="description" content="EroStream is a premium adult content platform for creators and viewers. Share, discover, and monetize adult content safely and securely." />
            <meta name="keywords" content="adult content, video platform, creator monetization, adult entertainment" />
            <meta property="og:title" content="EroStream - Premium Adult Content Platform" />
            <meta property="og:description" content="Share, discover, and monetize adult content safely and securely." />
            <meta property="og:type" content="website" />
            <meta name="robots" content="noindex, nofollow" />
            {/* Age verification meta tags */}
            <meta name="rating" content="adult" />
            <meta name="adult" content="yes" />
            <meta name="RATING" content="RTA-5042-1996-1400-1577-RTA" />
          </Helmet>

          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Layout><HomePage /></Layout>} />
            <Route path="/explore" element={<Layout><ExplorePage /></Layout>} />
            <Route path="/category/:categorySlug" element={<Layout><CategoryPage /></Layout>} />
            <Route path="/about" element={<Layout><AboutPage /></Layout>} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/video/:videoId" element={<Layout><VideoDetailPage /></Layout>} />
            
            {/* Protected routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Layout><DashboardPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard/upload" element={
              <ProtectedRoute>
                <Layout><VideoUploadPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard/my-videos" element={
              <ProtectedRoute>
                <Layout><MyVideosPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard/subscriptions" element={
              <ProtectedRoute>
                <Layout><SubscriptionsPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard/earnings" element={
              <ProtectedRoute>
                <Layout><EarningsPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard/analytics" element={
              <ProtectedRoute>
                <Layout><AnalyticsPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard/settings" element={
              <ProtectedRoute>
                <Layout><SettingsPage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard/profile" element={
              <ProtectedRoute>
                <Layout><ProfilePage /></Layout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard/subscribers" element={
              <ProtectedRoute>
                <Layout><SubscribersPage /></Layout>
              </ProtectedRoute>
            } />
            
            {/* 404 route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </ErrorBoundary>
    </AgeVerificationWrapper>
  );
}

export default App; 