import React from 'react';
import { ArrowRight, Play, TrendingUp, Users, DollarSign, BarChart3, Zap, Target, Brain, CheckCircle, AlertCircle, Eye, Clock, MessageCircle, Award, Star, Quote, Sparkles, Globe, Shield, UserPlus, Handshake } from 'lucide-react';
import Button from '../components/ui/Button';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-pattern">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-neon-purple/20 rounded-full blur-xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-accent-400/20 rounded-full blur-xl animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent-400/30 rounded-full blur-lg animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-neon-purple/25 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="mb-8 animate-fade-in-up">
              <div className="inline-flex items-center bg-secondary-800/50 backdrop-blur-sm border border-accent-400/30 rounded-full px-6 py-3 text-sm font-medium text-white/90 shadow-neon">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                <span className="text-green-400">Used by 10,000+ creators</span>
                <span className="mx-2 text-white/50">|</span>
                <Zap className="w-4 h-4 text-accent-400 mr-2" />
                <span className="text-accent-400">Powered by AI</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="mb-6 animate-fade-in-up">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold">
                <span className="bg-gradient-to-r from-white via-white to-accent-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  Turn Content into Revenue.
                </span>
                <br />
                <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
                  Automatically.
                </span>
              </h1>
            </div>

            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in-up font-medium" style={{animationDelay: '0.2s'}}>
              AI-powered platform for creators to <span className="text-accent-400 font-semibold">grow smarter & monetize faster</span> — while brands discover the <span className="text-neon-purple font-semibold">perfect voice for their message.</span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <Button variant="neon" size="lg" to="/signup" className="group min-w-[250px]">
                Start Free as a Creator
                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" to="/signup" className="group min-w-[250px]">
                Launch a Campaign as a Brand
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>

            {/* Enhanced Dashboard Mockups */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto animate-fade-in-up" style={{animationDelay: '0.6s'}}>
              {/* Creator Suite */}
              <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:shadow-neon group hover:scale-105">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/60 mb-1">📍 Now on YouTube</div>
                    <div className="text-xs text-accent-400">Coming: Instagram, TikTok</div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-white">Creator Suite</h3>
                <p className="text-accent-400 text-sm font-medium mb-4">Built for small & medium creators</p>
                
                <div className="space-y-3 mb-6">
                  <div className="h-4 bg-gradient-to-r from-accent-400 to-neon-purple rounded-full w-3/4 animate-pulse"></div>
                  <div className="h-3 bg-secondary-600 rounded-full w-1/2"></div>
                  <div className="h-3 bg-secondary-600 rounded-full w-2/3"></div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-xs text-white/80">
                    <CheckCircle className="w-3 h-3 text-green-400 mr-2" />
                    AI tells you what to post, when, and why
                  </div>
                  <div className="flex items-center text-xs text-white/80">
                    <CheckCircle className="w-3 h-3 text-green-400 mr-2" />
                    Track growth, engagement, and brand interest
                  </div>
                  <div className="flex items-center text-xs text-white/80">
                    <CheckCircle className="w-3 h-3 text-green-400 mr-2" />
                    Unlock brand deals without chasing
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-white/70">
                  <span>Monthly Growth: +127%</span>
                  <span className="text-green-400 flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></div>
                    Active
                  </span>
                </div>
                
                <div className="mt-4 text-center">
                  <p className="text-accent-400 font-semibold text-sm">Create smart. Earn faster.</p>
                </div>
              </div>

              {/* Campaign Suite */}
              <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:shadow-purple-neon group hover:scale-105">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/60 mb-1">🎯 Target by region</div>
                    <div className="text-xs text-neon-purple">persona & content type</div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-white">Campaign Suite</h3>
                <p className="text-neon-purple text-sm font-medium mb-4">For brands running influencer campaigns</p>
                
                <div className="space-y-3 mb-6">
                  <div className="h-4 bg-gradient-to-r from-neon-purple to-primary-600 rounded-full w-4/5 animate-pulse"></div>
                  <div className="h-3 bg-secondary-600 rounded-full w-3/5"></div>
                  <div className="h-3 bg-secondary-600 rounded-full w-2/3"></div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-xs text-white/80">
                    <CheckCircle className="w-3 h-3 text-green-400 mr-2" />
                    Auto-match best-fit creators
                  </div>
                  <div className="flex items-center text-xs text-white/80">
                    <CheckCircle className="w-3 h-3 text-green-400 mr-2" />
                    Assured engagement & ROI tracking
                  </div>
                  <div className="flex items-center text-xs text-white/80">
                    <CheckCircle className="w-3 h-3 text-green-400 mr-2" />
                    Skip DMs, fake stats & manual vetting
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-white/70">
                  <span>Campaign ROI: 5.2x</span>
                  <span className="text-green-400 flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></div>
                    Live
                  </span>
                </div>
                
                <div className="mt-4 text-center">
                  <p className="text-neon-purple font-semibold text-sm">Smarter campaigns. Zero guesswork.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-accent-400 rounded-full flex justify-center shadow-neon">
            <div className="w-1 h-3 bg-accent-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Why It Matters - Value in 3 Cards */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Your All-in-One Growth Engine,
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                Powered by AI
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              From intelligent analytics to powerful campaign tools, everything you need to scale your social media presence and brand partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:shadow-neon group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Intelligent Analytics</h3>
              <p className="text-accent-400 text-sm font-medium mb-2">Know Your Audience. Optimize Your Content.</p>
              <p className="text-white/70 leading-relaxed text-sm">Access real-time performance metrics, deep audience demographics, and AI-generated recommendations for optimal growth across all your social platforms.</p>
            </div>

            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:shadow-purple-neon group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center mb-6 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Seamless Campaign Tools</h3>
              <p className="text-neon-purple text-sm font-medium mb-2">Connect with Brands. Manage AI-matched Campaigns.</p>
              <p className="text-white/70 leading-relaxed text-sm">Our smart matchmaking algorithm connects you with relevant brands through intelligent discovery, streamlined workflows, and integrated communication tools.</p>
            </div>

            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:shadow-neon group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Smart Monetization</h3>
              <p className="text-accent-400 text-sm font-medium mb-2">Beyond Traditional Earnings. Unlock Exclusive Campaigns.</p>
              <p className="text-white/70 leading-relaxed text-sm">Diversify your revenue streams with exclusive brand partnerships, direct deals, and performance-based earnings tracking across all your social media platforms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Metrics - Animated Counter */}
      <section id="stats" className="py-24 bg-secondary-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-1/4 w-64 h-64 bg-accent-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Powering Success
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Across the Platform
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Real numbers from our growing community of creators and brands
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "10,000+", label: "Creators Empowered", icon: <Users className="w-8 h-8" />, color: "from-accent-400 to-neon-purple" },
              { value: "₹50Cr+", label: "Creator Earnings", icon: <DollarSign className="w-8 h-8" />, color: "from-neon-purple to-primary-600" },
              { value: "500+", label: "Brand Partners", icon: <Target className="w-8 h-8" />, color: "from-accent-400 to-neon-purple" },
              { value: "95%", label: "Success Rate", icon: <TrendingUp className="w-8 h-8" />, color: "from-neon-purple to-accent-400" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110`}>
                  <span className="text-white">{stat.icon}</span>
                </div>
                <div className={`text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent animate-counter`}>
                  {stat.value}
                </div>
                <div className="text-white/70 font-medium text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem-Solution Match */}
      <section id="features" className="py-24 bg-hero-pattern relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-96 h-96 bg-accent-400/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <Brain className="w-10 h-10 text-accent-400 mr-3 animate-pulse" />
              <span className="text-accent-400 font-semibold text-lg">Everything You Need to Succeed</span>
              <Brain className="w-10 h-10 text-accent-400 ml-3 animate-pulse" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Real Problems.
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Smart Solutions.
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              We solve the core challenges that hold creators and brands back from achieving their full potential.
            </p>
          </div>

          {/* For Creators Section */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">
                <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                  For Creators
                </span>
              </h3>
              <p className="text-white/70 text-lg">Turn your passion into sustainable income with smart tools</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <TrendingUp className="w-8 h-8" />,
                  problem: "Struggling to grow?",
                  solution: "AI-powered analytics show exactly what content works and when to post for maximum reach.",
                  gradient: 'from-accent-400 to-neon-purple'
                },
                {
                  icon: <DollarSign className="w-8 h-8" />,
                  problem: "Not getting brand deals?",
                  solution: "Smart matching connects you with brands that perfectly fit your audience and content style.",
                  gradient: 'from-neon-purple to-primary-600'
                },
                {
                  icon: <BarChart3 className="w-8 h-8" />,
                  problem: "Unsure what content works?",
                  solution: "Real-time insights and AI recommendations guide your content strategy for better engagement.",
                  gradient: 'from-accent-400 to-neon-purple'
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:shadow-neon group hover:scale-105"
                >
                  {/* Problem */}
                  <div className="mb-6">
                    <div className="flex items-center mb-4">
                      <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
                      <h4 className="text-lg font-bold text-red-400">Problem</h4>
                    </div>
                    <p className="text-xl font-semibold text-white mb-4">{item.problem}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <div className="flex items-center mb-4">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                      <h4 className="text-lg font-bold text-green-400">Solution</h4>
                    </div>
                    <p className="text-white/80 leading-relaxed">{item.solution}</p>
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mx-auto shadow-neon group-hover:shadow-neon-lg transition-all duration-300`}>
                    <span className="text-white">{item.icon}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="neon" size="lg" to="/creators" className="group">
                Start Growing as a Creator
                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* For Brands Section */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">
                <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                  For Brands
                </span>
              </h3>
              <p className="text-white/70 text-lg">Reach your audience with precision and measurable results</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Users className="w-8 h-8" />,
                  problem: "Can't find the right influencer?",
                  solution: "AI analyzes audience fit, engagement quality, and performance history to find perfect matches.",
                  gradient: 'from-neon-purple to-primary-600'
                },
                {
                  icon: <Target className="w-8 h-8" />,
                  problem: "Too manual?",
                  solution: "Automated workflows handle everything from creator discovery to campaign tracking and payouts.",
                  gradient: 'from-primary-600 to-accent-400'
                },
                {
                  icon: <Eye className="w-8 h-8" />,
                  problem: "ROI unclear?",
                  solution: "Transparent analytics show real-time performance metrics and guaranteed ROI validation.",
                  gradient: 'from-neon-purple to-primary-600'
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:shadow-purple-neon group hover:scale-105"
                >
                  {/* Problem */}
                  <div className="mb-6">
                    <div className="flex items-center mb-4">
                      <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
                      <h4 className="text-lg font-bold text-red-400">Problem</h4>
                    </div>
                    <p className="text-xl font-semibold text-white mb-4">{item.problem}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <div className="flex items-center mb-4">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                      <h4 className="text-lg font-bold text-green-400">Solution</h4>
                    </div>
                    <p className="text-white/80 leading-relaxed">{item.solution}</p>
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mx-auto shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300`}>
                    <span className="text-white">{item.icon}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="primary" size="lg" to="/brands" className="group">
                Launch Your First Campaign
                <Target className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Walkthrough - How Katalisia Works */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Simple Steps to Skyrocket
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                Your Influence & ROI
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Katalisia's end-to-end platform makes growth and successful collaborations straightforward across all social media.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* For Creators */}
            <div>
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-white mb-4">For Creators</h3>
                <p className="text-gray-400">Your journey to exponential growth</p>
              </div>

              <div className="space-y-8">
                {[
                  {
                    step: 1,
                    icon: <UserPlus className="w-8 h-8" />,
                    title: "Connect Your Profile",
                    description: "OAuth + Data Sync - Connect your social profiles securely and sync your analytics instantly"
                  },
                  {
                    step: 2,
                    icon: <Zap className="w-8 h-8" />,
                    title: "View Smart Growth Recommendations",
                    description: "Get personalized growth recommendations and actionable insights powered by AI"
                  },
                  {
                    step: 3,
                    icon: <Handshake className="w-8 h-8" />,
                    title: "Accept Brand Campaigns",
                    description: "Receive smart brand invites and manage campaigns seamlessly through our platform"
                  },
                  {
                    step: 4,
                    icon: <TrendingUp className="w-8 h-8" />,
                    title: "Track Earnings & Content Impact",
                    description: "Monitor earnings and profile health with real-time analytics and performance tracking"
                  }
                ].map((step, index) => (
                  <div key={index} className="flex items-start space-x-6 relative">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-neon">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-secondary-800/50 rounded-xl p-6 border border-secondary-700 hover:border-accent-500/50 transition-all duration-300">
                        <div className="flex items-center mb-4">
                          <div className="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center text-accent-400 mr-4">
                            {step.icon}
                          </div>
                          <h4 className="text-xl font-semibold text-white">{step.title}</h4>
                        </div>
                        <p className="text-gray-300">{step.description}</p>
                      </div>
                    </div>
                    {index < 3 && (
                      <div className="absolute left-8 top-20 w-0.5 h-8 bg-gradient-to-b from-accent-500 to-primary-600"></div>
                    )}
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <Button variant="accent" to="/creators" className="group">
                  Learn More (Creators)
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>

            {/* For Brands */}
            <div>
              <div className="text-center mb-12">
                <h3 className="text-2xl font-bold text-white mb-4">For Brands</h3>
                <p className="text-gray-400">Your path to intelligent campaigns</p>
              </div>

              <div className="space-y-8">
                {[
                  {
                    step: 1,
                    icon: <Target className="w-8 h-8" />,
                    title: "Define Campaign Objectives",
                    description: "Set up your campaign objectives, target audience, and budget with our intuitive builder"
                  },
                  {
                    step: 2,
                    icon: <Brain className="w-8 h-8" />,
                    title: "Let AI Match Creators",
                    description: "Our AI identifies the perfect creators based on your requirements and audience fit"
                  },
                  {
                    step: 3,
                    icon: <Zap className="w-8 h-8" />,
                    title: "Launch in Minutes",
                    description: "Send invites and manage collaboration through our streamlined platform workflow"
                  },
                  {
                    step: 4,
                    icon: <BarChart3 className="w-8 h-8" />,
                    title: "Track ROI & Scale",
                    description: "Monitor performance in real-time with transparent analytics and ROI validation"
                  }
                ].map((step, index) => (
                  <div key={index} className="flex items-start space-x-6 relative">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-purple-neon">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-secondary-800/50 rounded-xl p-6 border border-secondary-700 hover:border-primary-500/50 transition-all duration-300">
                        <div className="flex items-center mb-4">
                          <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 mr-4">
                            {step.icon}
                          </div>
                          <h4 className="text-xl font-semibold text-white">{step.title}</h4>
                        </div>
                        <p className="text-gray-300">{step.description}</p>
                      </div>
                    </div>
                    {index < 3 && (
                      <div className="absolute left-8 top-20 w-0.5 h-8 bg-gradient-to-b from-primary-500 to-accent-600"></div>
                    )}
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <Button variant="primary" to="/brands" className="group">
                  Learn More (Brands)
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-24 bg-gradient-to-b from-secondary-900 to-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Don't Just Take Our Word For It.
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Hear from creators and brands who are already seeing exponential results with Katalisia's intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Creator Testimonial */}
            <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <blockquote className="text-xl text-gray-200 leading-relaxed mb-8 font-medium text-center">
                "Katalisia transformed my content growth strategy. The AI insights are incredibly actionable, and I've landed dream brand deals across multiple platforms!"
              </blockquote>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Creator"
                  className="w-16 h-16 rounded-full object-cover border-2 border-accent-500"
                />
                <div className="text-center">
                  <div className="text-lg font-semibold text-white">@CreatorPro</div>
                  <div className="text-accent-400 font-medium">500K+ Followers</div>
                </div>
              </div>
            </div>

            {/* Brand Testimonial */}
            <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <blockquote className="text-xl text-gray-200 leading-relaxed mb-8 font-medium text-center">
                "Finding authentic creators used to be a nightmare. Katalisia's intelligent targeting and transparent analytics made our last campaign the most successful yet. True ROI!"
              </blockquote>

              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                  <img
                    src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Brand"
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-white">Marketing Director</div>
                  <div className="text-neon-purple font-medium">Leading Tech Brand</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-b from-secondary-950 to-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Ready to Grow Your Influence
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                with AI?
              </span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
              Join the future of data-driven creator success and intelligent brand collaboration.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Button variant="accent" size="lg" to="/signup" className="group animate-pulse-glow">
                Get Started Today
                <TrendingUp className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" to="/contact" className="group">
                Request a Demo (For Brands)
                <Users className="ml-2 w-6 h-6 group-hover:scale-110 transition-transform" />
              </Button>
            </div>

            {/* Visual Element */}
            <div className="relative max-w-2xl mx-auto">
              <div className="bg-gradient-to-r from-accent-500/20 to-primary-500/20 rounded-2xl p-8 border border-accent-500/30">
                <div className="grid grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-3xl font-bold text-accent-400 mb-2">98%</div>
                    <div className="text-gray-400 text-sm">Creator Success Rate</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary-400 mb-2">5x</div>
                    <div className="text-gray-400 text-sm">Average ROI Increase</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent-400 mb-2">24/7</div>
                    <div className="text-gray-400 text-sm">AI-Powered Insights</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;