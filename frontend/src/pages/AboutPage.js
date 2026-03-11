import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Shield, 
  Star,
  Upload,
  Eye,
  Heart,
  Clock,
  CheckCircle,
  ArrowRight,
  Globe,
  Zap,
  Award,
  Lock,
  Smartphone,
  Monitor
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { contentAPI } from '../services/api';

const AboutPage = () => {
  const { isAuthenticated } = useAuth();
  const [liveStats, setLiveStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch live statistics from API
  useEffect(() => {
    const fetchLiveStats = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/analytics/public/stats/');
        if (response.ok) {
          const data = await response.json();
          setLiveStats(data);
        } else {
          console.warn('Failed to fetch live stats, using fallback data');
        }
      } catch (error) {
        console.warn('Error fetching live stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLiveStats();
  }, []);

  const features = [
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Advanced verification and moderation systems ensure a safe environment for all users.',
    },
    {
      icon: DollarSign,
      title: 'Monetize Content',
      description: 'Earn money through subscriptions, pay-per-view, and tips from your audience.',
    },
    {
      icon: Users,
      title: 'Global Community',
      description: 'Connect with creators and viewers from around the world.',
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Insights',
      description: 'Track your performance with detailed analytics and audience insights.',
    },
    {
      icon: Upload,
      title: 'Easy Upload',
      description: 'Simple and fast video upload process with automatic thumbnail generation.',
    },
    {
      icon: Globe,
      title: 'Worldwide Reach',
      description: 'Reach audiences globally with multi-language support and localization.',
    },
    {
      icon: Award,
      title: 'Creator Support',
      description: 'Dedicated support team and resources to help creators succeed.',
    },
    {
      icon: Lock,
      title: 'Privacy Control',
      description: 'Full control over your content visibility and audience access levels.',
    }
  ];

  // Use live stats if available, otherwise fallback to static data
  const stats = liveStats ? [
    { 
      label: 'Active Creators', 
      value: liveStats.active_creators.formatted, 
      icon: Users, 
      color: 'text-blue-500',
      growth: liveStats.active_creators.growth 
    },
    { 
      label: 'Total Videos', 
      value: liveStats.total_videos.formatted, 
      icon: Play, 
      color: 'text-purple-500',
      growth: liveStats.total_videos.growth 
    },
    { 
      label: 'Monthly Views', 
      value: liveStats.monthly_views.formatted, 
      icon: Eye, 
      color: 'text-green-500',
      growth: liveStats.monthly_views.growth 
    },
    { 
      label: 'Creator Earnings', 
      value: liveStats.creator_earnings.formatted, 
      icon: DollarSign, 
      color: 'text-yellow-500',
      growth: liveStats.creator_earnings.growth 
    },
  ] : [
    { label: 'Active Creators', value: '10,000+', icon: Users, color: 'text-blue-500' },
    { label: 'Total Videos', value: '500,000+', icon: Play, color: 'text-purple-500' },
    { label: 'Monthly Views', value: '50M+', icon: Eye, color: 'text-green-500' },
    { label: 'Creator Earnings', value: '$5M+', icon: DollarSign, color: 'text-yellow-500' },
  ];

  const benefits = [
    {
      icon: DollarSign,
      title: 'Multiple Revenue Streams',
      points: [
        'Subscription-based monetization',
        'Pay-per-view content',
        'Tips and donations',
        'Premium content tiers',
        'Live streaming revenue'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Growth & Analytics',
      points: [
        'Detailed performance analytics',
        'Audience insights and demographics',
        'Revenue tracking and forecasting',
        'Content optimization suggestions',
        'Growth trend analysis'
      ]
    },
    {
      icon: Shield,
      title: 'Safety & Security',
      points: [
        'Advanced content moderation',
        'Identity verification system',
        'Secure payment processing',
        'Privacy protection tools',
        'Anti-piracy measures'
      ]
    },
    {
      icon: Users,
      title: 'Community Features',
      points: [
        'Interactive chat and messaging',
        'Fan club creation',
        'Collaborative content tools',
        'Creator networking',
        'Community events and contests'
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Sophie Martinez',
      role: 'Content Creator',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612ff02?w=100&h=100&fit=crop&crop=face',
      content: 'EroStream has completely transformed my career. The monetization tools are incredible and the community is so supportive.',
      rating: 5,
      earnings: '$15,000/month'
    },
    {
      name: 'Alex Johnson',
      role: 'Premium Creator',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      content: 'The analytics and insights help me understand my audience better. I\'ve grown my subscriber base by 300% in just 6 months.',
      rating: 5,
      earnings: '$8,500/month'
    },
    {
      name: 'Emma Wilson',
      role: 'Rising Star',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      content: 'Starting on EroStream was the best decision I made. The platform is safe, secure, and the earning potential is amazing.',
      rating: 5,
      earnings: '$12,200/month'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                The Premier Platform for{' '}
                <span className="text-accent-300">Adult Content</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
                Share, discover, and monetize adult content safely and securely. 
                Join thousands of creators building their audience on EroStream.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                {!isAuthenticated ? (
                  <>
                    <Link
                      to="/register"
                      className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Upload className="mr-2 h-5 w-5" />
                      Start Creating
                    </Link>
                    <Link
                      to="/explore"
                      className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
                    >
                      <Play className="mr-2 h-5 w-5" />
                      Explore Content
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/dashboard/upload"
                      className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <Upload className="mr-2 h-5 w-5" />
                      Upload Video
                    </Link>
                    <Link
                      to="/dashboard"
                      className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-600 transition-colors"
                    >
                      <TrendingUp className="mr-2 h-5 w-5" />
                      View Dashboard
                    </Link>
                  </>
                )}
              </div>
            </motion.div>

            {/* Hero Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-primary-100 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Platform Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              EroStream by the Numbers 📊
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              See why thousands of creators and millions of viewers choose EroStream as their preferred platform.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-gray-900 rounded-xl p-8 text-center shadow-lg">
                <stat.icon className={`h-12 w-12 ${stat.color} mx-auto mb-4`} />
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {loading ? '...' : stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
                {stat.growth && (
                  <div className="text-sm text-green-600 mt-2">↗ {stat.growth}</div>
                )}
                {!stat.growth && !loading && (
                  <div className="text-sm text-green-600 mt-2">
                    {stat.label === 'Active Creators' && '↗ +15% this month'}
                    {stat.label === 'Total Videos' && '↗ +2,500 daily'}
                    {stat.label === 'Monthly Views' && '↗ +12% growth'}
                    {stat.label === 'Creator Earnings' && '↗ $500K monthly'}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose EroStream? 🚀
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              We provide the tools and community you need to succeed as an adult content creator.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 text-center hover:shadow-lg transition-shadow"
              >
                <feature.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Succeed 💼
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              From monetization to analytics, we provide comprehensive tools for content creators.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg"
              >
                <div className="flex items-center mb-6">
                  <benefit.icon className="h-8 w-8 text-primary-600 mr-4" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {benefit.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {benefit.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-center text-gray-600 dark:text-gray-400">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Creators Say 💬
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Real success stories from creators who have built thriving businesses on EroStream.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  "{testimonial.content}"
                </p>
                
                <div className="bg-green-100 dark:bg-green-900/20 rounded-lg p-3">
                  <p className="text-green-800 dark:text-green-400 font-semibold text-center">
                    Monthly Earnings: {testimonial.earnings}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey? 🚀
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are already earning on EroStream. 
            Start uploading your content today and build your audience.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {!isAuthenticated ? (
              <>
                <Link
                  to="/register"
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center"
                >
                  <Star className="h-5 w-5 mr-2" />
                  Start Creating
                </Link>
                <Link
                  to="/explore"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
                >
                  Explore Content
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard/upload"
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center"
                >
                  <Upload className="h-5 w-5 mr-2" />
                  Upload Video
                </Link>
                <Link
                  to="/dashboard"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors flex items-center"
                >
                  <TrendingUp className="h-5 w-5 mr-2" />
                  View Dashboard
                </Link>
              </>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage; 