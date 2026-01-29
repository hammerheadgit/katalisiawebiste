import React, { useState } from 'react';
import { Calendar, User, ArrowRight, TrendingUp, Search, Filter, BookOpen, Sparkles, Eye, Clock, Share2, Bookmark, ChevronRight, Star, Quote, Mail, Bell, Edit3, Target, BarChart3, Zap, Users, Brain, Globe, Award, MessageCircle, Heart, Lightbulb } from 'lucide-react';
import Button from '../components/ui/Button';

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    'All', 'Analytics', 'Monetization', 'Growth', 'Engagement', 
    'AI & Technology', 'Strategy', 'Case Studies', 'Product Updates', 'Creator Stories'
  ];

  const featuredPosts = [
    {
      id: 1,
      title: "How AI is Changing Creator Discovery in 2025",
      excerpt: "Discover how artificial intelligence is revolutionizing the way brands find and collaborate with creators, making the process more efficient and data-driven than ever before.",
      author: "Sarah Chen",
      authorAvatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 15, 2024",
      readTime: "8 min read",
      category: "AI & Technology",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      views: "2.4k",
      featured: true,
      trending: true
    },
    {
      id: 2,
      title: "10 Revenue Streams Every Creator Should Build",
      excerpt: "Beyond traditional platform monetization, explore diverse income opportunities that successful creators use to build sustainable, multi-faceted businesses.",
      author: "Marcus Rodriguez",
      authorAvatar: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 12, 2024",
      readTime: "12 min read",
      category: "Monetization",
      image: "https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=800",
      views: "3.1k",
      featured: true
    },
    {
      id: 3,
      title: "The Rise of the Creator Economy: Trends, Numbers & Insights",
      excerpt: "A comprehensive analysis of the creator economy's explosive growth, backed by real data and insights into what's driving this digital revolution.",
      author: "Priya Sharma",
      authorAvatar: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 10, 2024",
      readTime: "15 min read",
      category: "Strategy",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      views: "4.2k",
      featured: true
    }
  ];

  const allPosts = [
    ...featuredPosts,
    {
      id: 4,
      title: "How to Build a Content Strategy that Actually Works",
      excerpt: "Stop posting randomly. Learn how to create a systematic approach to content that drives engagement, builds audience, and achieves your goals.",
      author: "David Kim",
      authorAvatar: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 8, 2024",
      readTime: "10 min read",
      category: "Strategy",
      image: "https://images.pexels.com/photos/3184421/pexels-photo-3184421.jpeg?auto=compress&cs=tinysrgb&w=800",
      views: "1.8k"
    },
    {
      id: 5,
      title: "Your Dashboard Decoded: What Those Metrics Actually Mean",
      excerpt: "Understanding your analytics is crucial for growth. We break down the most important metrics and what they tell you about your content performance.",
      author: "Sarah Chen",
      authorAvatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 5, 2024",
      readTime: "7 min read",
      category: "Analytics",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800",
      views: "2.1k"
    },
    {
      id: 6,
      title: "How to Negotiate Brand Deals (Without an Agent)",
      excerpt: "Master the art of brand deal negotiations. Learn proven strategies to secure better rates, terms, and partnerships that align with your values.",
      author: "Marcus Rodriguez",
      authorAvatar: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400",
      date: "March 3, 2024",
      readTime: "11 min read",
      category: "Monetization",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      views: "3.5k"
    }
  ];

  const trendingPosts = allPosts.filter(post => post.trending || post.views > "2k").slice(0, 4);

  const editorsPicks = [
    {
      title: "AI x Influence: What 2025 Looks Like",
      category: "AI & Technology",
      readTime: "6 min"
    },
    {
      title: "The Rise of Micro-Brands",
      category: "Strategy",
      readTime: "8 min"
    },
    {
      title: "Platform Wars: Who Wins, Who Pays?",
      category: "Analytics",
      readTime: "12 min"
    }
  ];

  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: string) => {
    const icons = {
      'Analytics': <BarChart3 className="w-4 h-4" />,
      'Monetization': <Target className="w-4 h-4" />,
      'Growth': <TrendingUp className="w-4 h-4" />,
      'Engagement': <Heart className="w-4 h-4" />,
      'AI & Technology': <Brain className="w-4 h-4" />,
      'Strategy': <Lightbulb className="w-4 h-4" />,
      'Case Studies': <Award className="w-4 h-4" />,
      'Product Updates': <Zap className="w-4 h-4" />,
      'Creator Stories': <Users className="w-4 h-4" />
    };
    return icons[category] || <BookOpen className="w-4 h-4" />;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Analytics': 'bg-blue-500',
      'Monetization': 'bg-green-500',
      'Growth': 'bg-purple-500',
      'Engagement': 'bg-pink-500',
      'AI & Technology': 'bg-cyan-500',
      'Strategy': 'bg-orange-500',
      'Case Studies': 'bg-yellow-500',
      'Product Updates': 'bg-red-500',
      'Creator Stories': 'bg-indigo-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern relative overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-16 h-16 text-accent-400/20 animate-float">
            <BookOpen className="w-full h-full" />
          </div>
          <div className="absolute top-32 right-20 w-12 h-12 text-neon-purple/20 animate-float" style={{animationDelay: '1s'}}>
            <Edit3 className="w-full h-full" />
          </div>
          <div className="absolute bottom-32 left-1/4 w-14 h-14 text-accent-400/20 animate-float" style={{animationDelay: '2s'}}>
            <Lightbulb className="w-full h-full" />
          </div>
          <div className="absolute top-1/2 right-1/3 w-10 h-10 text-neon-purple/20 animate-float" style={{animationDelay: '0.5s'}}>
            <Brain className="w-full h-full" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-accent-400 mr-3 animate-pulse" />
            <span className="text-accent-400 font-semibold text-lg">Katalisia Knowledge Hub</span>
            <Sparkles className="w-8 h-8 text-accent-400 ml-3 animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Insights & Strategies for
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
              Social Media Success
            </span>
          </h1>
          
          <p className="text-xl text-white/90 max-w-4xl mx-auto mb-12 font-medium">
            Explore expert-written articles, AI-powered guides, and trend analysis to help creators and brands thrive in the evolving world of digital influence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button variant="neon" size="lg" className="group">
              <Search className="w-5 h-5 mr-2" />
              Explore All Posts
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Edit3 className="w-5 h-5 mr-2" />
              Write for Us
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Editor's Pick Spotlight */}
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-6 border border-accent-400/30 max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Star className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="text-white font-semibold">Editor's Pick</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">AI x Influence: What 2025 Looks Like</h3>
            <p className="text-accent-400 text-sm">The future of creator-brand collaboration</p>
          </div>
        </div>
      </section>

      {/* Search and Filter Bar */}
      <section className="py-12 bg-secondary-900 border-b border-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-secondary-800 border border-secondary-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-accent-500 text-white shadow-neon'
                      : 'bg-secondary-800 text-gray-400 hover:text-white hover:bg-secondary-700 border border-secondary-700 hover:border-secondary-600'
                  }`}
                >
                  {category !== 'All' && getCategoryIcon(category)}
                  <span>{category}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now Carousel */}
      <section className="py-16 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <TrendingUp className="w-6 h-6 text-accent-400 mr-3" />
              <h2 className="text-2xl font-bold text-white">Trending Now</h2>
            </div>
            <div className="flex items-center text-accent-400 text-sm">
              <Eye className="w-4 h-4 mr-1" />
              <span>Most viewed this week</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingPosts.map((post, index) => (
              <div key={post.id} className="group cursor-pointer">
                <div className="bg-secondary-800/50 rounded-xl overflow-hidden border border-secondary-700 hover:border-accent-500/50 transition-all duration-300 hover:scale-105 hover:shadow-neon">
                  <div className="relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 flex items-center space-x-2">
                      <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Trending
                      </span>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs">
                      {post.views} views
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold mb-2 line-clamp-2 group-hover:text-accent-400 transition-colors">
                      {post.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{post.readTime}</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Blog Posts Grid */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Articles</h2>
            <div className="flex items-center text-gray-400">
              <Filter className="w-4 h-4 mr-2" />
              <span>{filteredPosts.length} articles</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(0, 6).map((post, index) => (
              <article key={post.id} className="group cursor-pointer">
                <div className="bg-secondary-800/50 rounded-2xl overflow-hidden border border-secondary-700 hover:border-accent-500/50 transition-all duration-300 hover:scale-105 hover:shadow-neon">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`${getCategoryColor(post.category)} text-white px-3 py-1 rounded-full text-sm font-medium flex items-center`}>
                        {getCategoryIcon(post.category)}
                        <span className="ml-1">{post.category}</span>
                      </span>
                    </div>
                    {post.featured && (
                      <div className="absolute top-4 right-4 bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-bold">
                        Featured
                      </div>
                    )}
                    <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center">
                      <Eye className="w-3 h-3 mr-1" />
                      {post.views}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-400 mb-3">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{post.date}</span>
                      <span className="mx-2">•</span>
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h2 className="text-xl font-bold text-white mb-3 group-hover:text-accent-400 transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    
                    <p className="text-gray-400 mb-6 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <img
                          src={post.authorAvatar}
                          alt={post.author}
                          className="w-8 h-8 rounded-full object-cover mr-3"
                        />
                        <div>
                          <p className="text-sm font-medium text-white">{post.author}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="text-gray-400 hover:text-accent-400 transition-colors">
                          <Bookmark className="w-4 h-4" />
                        </button>
                        <button className="text-gray-400 hover:text-accent-400 transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button className="text-accent-400 hover:text-accent-300 transition-colors group">
                          Read More
                          <ArrowRight className="w-4 h-4 ml-1 inline group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length > 6 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="group">
                Load More Articles
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Editor's Picks Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center mb-6">
                <Star className="w-8 h-8 text-yellow-400 mr-3" />
                <h2 className="text-3xl md:text-4xl font-bold text-white">Editor's Pick: Must-Reads</h2>
              </div>
              <p className="text-xl text-white/70 mb-8">
                Handpicked articles that are shaping the future of creator economy and digital influence.
              </p>
              
              <div className="space-y-6">
                {editorsPicks.map((pick, index) => (
                  <div key={index} className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105 group cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent-400 transition-colors">
                          {pick.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className={`${getCategoryColor(pick.category)} text-white px-2 py-1 rounded-full text-xs flex items-center`}>
                            {getCategoryIcon(pick.category)}
                            <span className="ml-1">{pick.category}</span>
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {pick.readTime}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-accent-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
                <Quote className="w-12 h-12 text-accent-400 mb-6" />
                <blockquote className="text-xl text-white/90 leading-relaxed mb-6 italic">
                  "The future belongs to creators who understand data, embrace AI, and build authentic connections with their audience."
                </blockquote>
                <div className="flex items-center">
                  <img
                    src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Sarah Chen"
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="text-white font-semibold">Sarah Chen</p>
                    <p className="text-accent-400 text-sm">Head of Content, Katalisia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-accent-500/10 to-neon-purple/10 rounded-2xl p-12 border border-accent-500/20">
            <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon">
              <Bell className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Stay Updated with AI Insights
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Get the latest creator growth strategies, AI-powered tips, and industry trends delivered to your inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-6">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-secondary-800 border border-secondary-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
              <Button variant="accent" className="group">
                Subscribe
                <Mail className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
            <p className="text-sm text-white/60">
              Join 10,000+ creators and brands getting smarter about social media
            </p>
          </div>
        </div>
      </section>

      {/* Contribute Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-12 border border-neon-purple/30">
            <Edit3 className="w-16 h-16 text-neon-purple mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want to Share Your Voice?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              We're building the best knowledge hub for creators and marketers. If you have valuable insights, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" href="mailto:contribute@katalisia.com" className="group">
                Submit a Blog Idea
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group">
                View Guidelines
                <BookOpen className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;