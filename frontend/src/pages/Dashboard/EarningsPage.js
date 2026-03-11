import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import { 
  DollarSign, TrendingUp, TrendingDown, Eye, Calendar, Download, 
  CreditCard, Banknote, Gift, Users, BarChart3, PieChart, 
  ArrowUpRight, ArrowDownRight, Filter, RefreshCw
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useUserStats } from '../../contexts/UserStatsContext';
import { analyticsAPI } from '../../services/api';

const EarningsPage = () => {
  const { user } = useAuth();
  const { userStats, addEarnings } = useUserStats();
  const [timeframe, setTimeframe] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Demo function to simulate earning money (for testing purposes)
  const simulateEarning = (amount, source) => {
    addEarnings(amount, source);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getChangeIcon = (change) => {
    return change >= 0 ? (
      <ArrowUpRight className="h-4 w-4 text-green-500" />
    ) : (
      <ArrowDownRight className="h-4 w-4 text-red-500" />
    );
  };

  const getChangeColor = (change) => {
    return change >= 0 ? 'text-green-600' : 'text-red-600';
  };

  // Mock recent transactions (in a real app, these would come from the API based on user activity)
  const recentTransactions = [
    ...(userStats.total_earnings > 0 ? [
      {
        id: '1',
        type: 'views',
        amount: userStats.earnings_from_views * 0.2, // Last 20% of view earnings
        description: 'Ad revenue from video views',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
        status: 'completed'
      }
    ] : []),
    ...(userStats.earnings_from_premium > 0 ? [
      {
        id: '2',
        type: 'premium',
        amount: userStats.earnings_from_premium * 0.3, // Last 30% of premium earnings
        description: 'Premium video purchase',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        status: 'completed'
      }
    ] : []),
    ...(userStats.earnings_from_tips > 0 ? [
      {
        id: '3',
        type: 'tips',
        amount: userStats.earnings_from_tips * 0.5, // Last 50% of tip earnings
        description: 'Fan tip',
        date: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
        status: 'completed'
      }
    ] : [])
  ];

  const payoutMethods = [
    {
      id: '1',
      type: 'bank',
      name: 'Bank Account ****1234',
      is_primary: true,
      verified: true
    },
    {
      id: '2',
      type: 'paypal',
      name: 'PayPal - user@example.com',
      is_primary: false,
      verified: true
    }
  ];

  const getMinimumPayout = () => 50; // $50 minimum payout
  const canRequestPayout = userStats.total_earnings >= getMinimumPayout();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Earnings Dashboard 💰
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track your revenue and manage payouts
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            
            {process.env.NODE_ENV === 'development' && (
              <div className="flex space-x-2">
                <button
                  onClick={() => simulateEarning(5.0, 'views')}
                  className="px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                >
                  +$5 Views
                </button>
                <button
                  onClick={() => simulateEarning(10.0, 'premium')}
                  className="px-3 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700"
                >
                  +$10 Premium
                </button>
                <button
                  onClick={() => simulateEarning(25.0, 'tips')}
                  className="px-3 py-2 bg-pink-600 text-white text-sm rounded-lg hover:bg-pink-700"
                >
                  +$25 Tips
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex items-center">
                {getChangeIcon(userStats.earnings_change)}
                <span className={`ml-1 text-sm font-medium ${getChangeColor(userStats.earnings_change)}`}>
                  {Math.abs(userStats.earnings_change)}%
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Earnings</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(userStats.total_earnings)}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex items-center">
                <ArrowUpRight className="h-4 w-4 text-green-500" />
                <span className="ml-1 text-sm font-medium text-green-600">
                  8.3%
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">This Month</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(userStats.monthly_earnings)}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                <Banknote className="h-6 w-6 text-orange-600" />
              </div>
              <div className="flex items-center">
                <ArrowDownRight className="h-4 w-4 text-red-500" />
                <span className="ml-1 text-sm font-medium text-red-600">
                  5.2%
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending Payouts</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatCurrency(Math.max(0, userStats.total_earnings - 50))} {/* Simulate pending amount */}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                <CreditCard className="h-6 w-6 text-purple-600" />
              </div>
              <button
                disabled={!canRequestPayout}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                  canRequestPayout
                    ? 'bg-green-100 text-green-800 hover:bg-green-200 cursor-pointer'
                    : 'bg-gray-100 text-gray-500 cursor-not-allowed'
                }`}
              >
                {canRequestPayout ? 'Request Payout' : `Min $${getMinimumPayout()}`}
              </button>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Last Payout</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {userStats.total_earnings > 50 ? formatCurrency(50) : formatCurrency(0)}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Earnings Breakdown */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Revenue Breakdown
              </h2>
              <PieChart className="h-5 w-5 text-gray-400" />
            </div>

            {userStats.total_earnings > 0 ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg mr-3">
                      <Eye className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Ad Revenue</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">From video views</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {formatCurrency(userStats.earnings_from_views)}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {userStats.total_earnings > 0 ? 
                        ((userStats.earnings_from_views / userStats.total_earnings) * 100).toFixed(1) : 0}%
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg mr-3">
                      <Gift className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Premium Content</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Paid video access</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {formatCurrency(userStats.earnings_from_premium)}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {userStats.total_earnings > 0 ? 
                        ((userStats.earnings_from_premium / userStats.total_earnings) * 100).toFixed(1) : 0}%
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 bg-pink-100 dark:bg-pink-900/20 rounded-lg mr-3">
                      <Gift className="h-5 w-5 text-pink-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Tips & Donations</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Fan support</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {formatCurrency(userStats.earnings_from_tips)}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {userStats.total_earnings > 0 ? 
                        ((userStats.earnings_from_tips / userStats.total_earnings) * 100).toFixed(1) : 0}%
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg mr-3">
                      <Users className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Subscriptions</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Monthly subscribers</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {formatCurrency(userStats.earnings_from_subscriptions)}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {userStats.total_earnings > 0 ? 
                        ((userStats.earnings_from_subscriptions / userStats.total_earnings) * 100).toFixed(1) : 0}%
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <DollarSign className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No earnings yet
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  Start earning by uploading videos and gaining views, subscribers, and engagement!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <Eye className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-300">Views</p>
                    <p className="text-xs text-blue-700 dark:text-blue-400">$1.25 per 1K views</p>
                  </div>
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <Gift className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                    <p className="text-sm font-medium text-purple-900 dark:text-purple-300">Premium</p>
                    <p className="text-xs text-purple-700 dark:text-purple-400">Set your own price</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {/* Recent Transactions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Recent Transactions
              </h3>
              
              {recentTransactions.length > 0 ? (
                <div className="space-y-3">
                  {recentTransactions.slice(0, 5).map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mr-3">
                          <DollarSign className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {transaction.description}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {formatDate(transaction.date)}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-green-600">
                        +{formatCurrency(transaction.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <BarChart3 className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No transactions yet
                  </p>
                </div>
              )}
            </div>

            {/* Payout Methods */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Payout Methods
              </h3>
              
              <div className="space-y-3">
                {payoutMethods.map((method) => (
                  <div
                    key={method.id}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mr-3">
                        <CreditCard className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {method.name}
                        </p>
                        <div className="flex items-center space-x-2">
                          {method.is_primary && (
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                              Primary
                            </span>
                          )}
                          {method.verified && (
                            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                              Verified
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button className="w-full p-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  + Add Payment Method
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningsPage; 