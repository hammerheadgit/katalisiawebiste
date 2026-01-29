import React, { useState } from 'react';
import { 
  TrendingUp, BarChart3, DollarSign, Users, ArrowRight, CheckCircle, 
  Eye, Clock, Target, Brain, Zap, Play, ChevronLeft, ChevronRight,
  Upload, Award, Calendar, PieChart, Star, MessageCircle, Shield,
  Sparkles, Search, Handshake, CreditCard, Globe, AlertCircle, X
} from 'lucide-react';
import Button from '../components/ui/Button';

const CreatorSuitePage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentScreenshot, setCurrentScreenshot] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const testimonials = [
    {
      quote: "I used to check 3 different apps. Now, I just log into Katalisia and get my growth plan for the week.",
      author: "@vlogwithriya",
      category: "Daily Vlogger",
      avatar: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      quote: "It felt like my channel got a manager overnight. I know exactly what to post every week.",
      author: "@TechTalkKiran",
      category: "Tech Reviewer",
      avatar: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      quote: "I made more in 3 weeks than the last 6 months — just from brand deals I didn't have to chase.",
      author: "@StyleWithAnanya",
      category: "Lifestyle Creator",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  const screenshots = [
    {
      title: "Dashboard Homepage",
      caption: "Shows your next best video idea",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      highlight: "AI-powered content suggestions"
    },
    {
      title: "Creator Earnings Page",
      caption: "Your monthly growth trend",
      image: "https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=800",
      highlight: "Real-time earnings tracking"
    },
    {
      title: "Campaign Invite Notification",
      caption: "Instant payout eligibility",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      highlight: "Smart brand matching"
    },
    {
      title: "Channel Health Score",
      caption: "Performance optimization insights",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800",
      highlight: "Growth recommendations"
    }
  ];

  const faqs = [
    {
      question: "How does Katalisia know which campaigns to invite me to?",
      answer: "Our AI analyzes your audience demographics, content niche, engagement patterns, and performance history to match you with brands that align perfectly with your content style and audience interests."
    },
    {
      question: "What kind of brands use Katalisia?",
      answer: "From startups to major brands — mostly looking for niche creators with strong engagement. We work with D2C brands, tech companies, lifestyle brands, gaming companies, and more across various industries."
    },
    {
      question: "Do I have to pay?",
      answer: "No — joining and using the Creator Suite is 100% free. You get access to analytics, campaign opportunities, and basic AI recommendations at no cost. Upgrade to Growth Plan for advanced features."
    },
    {
      question: "How do I get paid?",
      answer: "Payments are processed securely after content approval — no more chasing invoices. Track all earnings in real-time through your dashboard with multiple payout options available."
    }
  ];

  const creatorProblems = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Too much noise",
      description: "You're posting regularly, but growth feels random. No idea what's working."
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "No income clarity",
      description: "Brand deals are rare, inconsistent, or one-sided. No structure. No fairness."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "No growth plan",
      description: "You're stuck guessing what content to make, when to post, and what your audience likes."
    }
  ];

  const katalisiaSolutions = [
    {
      problem: "Posting blindly",
      solution: "Real-time analytics that tell you what's working",
      icon: <BarChart3 className="w-6 h-6" />
    },
    {
      problem: "Inconsistent income",
      solution: "Brand campaigns matched to you with transparent payouts",
      icon: <DollarSign className="w-6 h-6" />
    },
    {
      problem: "No growth plan",
      solution: "AI recommendations tailored to your audience & niche",
      icon: <Brain className="w-6 h-6" />
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextScreenshot = () => {
    setCurrentScreenshot((prev) => (prev + 1) % screenshots.length);
  };

  const prevScreenshot = () => {
    setCurrentScreenshot((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Side - Content */}
            <div className="text-left">
              <div className="mb-6">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent">
                    Grow Smarter.
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                    Earn Faster.
                  </span>
                </h1>
                <p className="text-xl text-white/80 mb-6 leading-relaxed">
                  Everything a creator needs to scale — powered by AI and built for <span className="text-accent-400 font-semibold">YOU</span>.
                </p>
                <p className="text-lg text-white/70 mb-8">
                  Katalisia is your growth co-pilot. From real-time insights and monetization tools to campaign invites that pay — we help creators like you go from "posting" to "profiting."
                </p>
                <p className="text-base text-white/60 mb-8">
                  Unlock analytics, brand invites, campaign tools & more — all in one clean dashboard.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button variant="neon" size="lg" to="/signup" className="group">
                  Start Free as a Creator
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" to="/demo" className="group">
                  See Demo Video
                  <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </Button>
              </div>
            </div>

            {/* Right Side - Benefits */}
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
              <h3 className="text-2xl font-bold text-white mb-6">What You Get with Katalisia</h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center">
                    <Search className="w-6 h-6 text-accent-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Actionable Insights</h4>
                    <p className="text-white/70">Know exactly what content works and when to post</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center">
                    <Handshake className="w-6 h-6 text-neon-purple" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Brand Deals</h4>
                    <p className="text-white/70">Get matched with brands that fit your audience</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-accent-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white">Monetization Dashboard</h4>
                    <p className="text-white/70">Track earnings and optimize revenue streams</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get Introduction */}
      <section className="py-16 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              We've built Katalisia to solve the creator struggle
            </h2>
            <p className="text-xl text-white/70 max-w-4xl mx-auto mb-8">
              The endless cycle of creating content, waiting for virality, and hoping for brand deals. Our tools are designed for clarity, control, and consistent income.
            </p>
            <p className="text-lg text-white/60 mb-12">
              You get 3 powerful pillars:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">🧠 Analytics</h3>
                <p className="text-white/70">Know what's working</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-neon-purple to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-purple-neon">
                  <DollarSign className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">💸 Monetization</h3>
                <p className="text-white/70">Get paid faster</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">🚀 Growth Tools</h3>
                <p className="text-white/70">Build your audience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Row 1: Analytics */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">🔍 Analytics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105">
                <BarChart3 className="w-12 h-12 text-accent-400 mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Content Performance Reports</h4>
                <p className="text-white/70">Understand which videos drive watch time, retention, and subscriptions — and why.</p>
              </div>
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105">
                <TrendingUp className="w-12 h-12 text-accent-400 mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Trending Video Signals</h4>
                <p className="text-white/70">We surface rising topics based on your niche and audience, so you never run out of content ideas.</p>
              </div>
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105">
                <Brain className="w-12 h-12 text-accent-400 mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Growth Advisor</h4>
                <p className="text-white/70">AI-based suggestions that tell you when to post, what type of content to try next, and how to grow faster.</p>
              </div>
            </div>
          </div>

          {/* Row 2: Monetization */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">💰 Monetization</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:scale-105">
                <MessageCircle className="w-12 h-12 text-neon-purple mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Campaign Invites</h4>
                <p className="text-white/70">Get matched with campaigns that fit your content, audience, and style. Accept or decline with one click.</p>
              </div>
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:scale-105">
                <PieChart className="w-12 h-12 text-neon-purple mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Brand Deal Dashboard</h4>
                <p className="text-white/70">Track your campaigns, payouts, deliverables, and deadlines in one clean view.</p>
              </div>
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:scale-105">
                <DollarSign className="w-12 h-12 text-neon-purple mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Smart Earnings Tracker</h4>
                <p className="text-white/70">Estimate how much you'll earn from campaigns, and set income goals.</p>
              </div>
            </div>
          </div>

          {/* Row 3: Growth Tools */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 text-center">🧩 Growth Tools</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105">
                <Award className="w-12 h-12 text-accent-400 mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Niche Insights</h4>
                <p className="text-white/70">Understand your best-performing content categories and lean into them.</p>
              </div>
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105">
                <Clock className="w-12 h-12 text-accent-400 mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Best Time to Post</h4>
                <p className="text-white/70">Never guess again. We analyze audience behavior and tell you the best publishing time.</p>
              </div>
              <div className="bg-secondary-800/50 rounded-xl p-6 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105">
                <Users className="w-12 h-12 text-accent-400 mb-4" />
                <h4 className="text-lg font-bold text-white mb-3">Audience Deep Dive</h4>
                <p className="text-white/70">See who your fans really are — by location, age, gender, and behavior.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Real Problem Creators Face */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                The Real Problem
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Creators Face
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {creatorProblems.map((problem, index) => (
              <div key={index} className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 backdrop-blur-sm text-center">
                <div className="w-16 h-16 bg-red-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-red-400" />
                </div>
                <h3 className="text-xl font-bold text-red-400 mb-3">❌ {problem.title}</h3>
                <p className="text-white/70">{problem.description}</p>
              </div>
            ))}
          </div>

          {/* What Katalisia Fixes */}
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">✅ What Katalisia Fixes</h3>
            <div className="space-y-6">
              {katalisiaSolutions.map((item, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="flex items-center space-x-4">
                    <X className="w-6 h-6 text-red-400" />
                    <div>
                      <h4 className="text-lg font-semibold text-red-400">Problem</h4>
                      <p className="text-white/70">{item.problem}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <div>
                      <h4 className="text-lg font-semibold text-green-400">Solution</h4>
                      <p className="text-white/70">{item.solution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Creator Journey */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Your Creator Journey
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                with Katalisia
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                icon: <Upload className="w-8 h-8" />,
                title: "Join & Connect Channel",
                description: "Secure YouTube login → instant dashboard access."
              },
              {
                step: 2,
                icon: <BarChart3 className="w-8 h-8" />,
                title: "See Your Analytics",
                description: "Get reports in seconds: what's growing, what's failing, where to focus."
              },
              {
                step: 3,
                icon: <Handshake className="w-8 h-8" />,
                title: "Get Invited to Campaigns",
                description: "Only see campaigns that match your profile. Accept in one click."
              },
              {
                step: 4,
                icon: <DollarSign className="w-8 h-8" />,
                title: "Launch, Deliver, Get Paid",
                description: "No emails or DMs. You collaborate and get paid — right from the Katalisia dashboard."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon">
                  {item.icon}
                </div>
                <div className="bg-secondary-800 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  Step {item.step}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-white/70 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshot Carousel */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                See it. Believe it.
              </span>
            </h2>
            <p className="text-xl text-white/70">Real screenshots from our creator dashboard</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Navigation Buttons */}
            <button
              onClick={prevScreenshot}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 w-12 h-12 bg-secondary-800 hover:bg-secondary-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextScreenshot}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 w-12 h-12 bg-secondary-800 hover:bg-secondary-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Screenshot Display */}
            <div className="bg-secondary-800/50 rounded-2xl p-8 border border-secondary-700">
              <div className="relative">
                <img
                  src={screenshots[currentScreenshot].image}
                  alt={screenshots[currentScreenshot].title}
                  className="w-full h-80 object-cover rounded-lg mb-6"
                />
                <div className="absolute top-4 right-4 bg-accent-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {screenshots[currentScreenshot].highlight}
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">{screenshots[currentScreenshot].title}</h3>
                <p className="text-accent-400 font-medium text-lg">{screenshots[currentScreenshot].caption}</p>
              </div>
            </div>

            {/* Indicators */}
            <div className="flex justify-center space-x-2 mt-8">
              {screenshots.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentScreenshot(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentScreenshot 
                      ? 'bg-accent-500 w-8' 
                      : 'bg-secondary-600 hover:bg-secondary-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Creator Testimonials */}
      <section className="py-24 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Creator Success Stories
              </span>
            </h2>
            <p className="text-xl text-white/70">Hear from creators who are already growing with Katalisia</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 w-12 h-12 bg-secondary-800 hover:bg-secondary-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 w-12 h-12 bg-secondary-800 hover:bg-secondary-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Testimonial Card */}
            <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-secondary-700 min-h-[300px] flex flex-col justify-center">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 font-medium">
                  "{testimonials[currentTestimonial].quote}"
                </blockquote>

                <div className="flex items-center justify-center space-x-4">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].author}
                    className="w-16 h-16 rounded-full object-cover border-2 border-accent-500"
                  />
                  <div className="text-left">
                    <div className="text-lg font-semibold text-white">
                      {testimonials[currentTestimonial].author}
                    </div>
                    <div className="text-accent-400 font-medium">
                      {testimonials[currentTestimonial].category}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Indicators */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-accent-500 w-8' 
                      : 'bg-secondary-600 hover:bg-secondary-500'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" to="/case-studies">
              See All Creator Stories
            </Button>
          </div>
        </div>
      </section>

      {/* Why Creators Love Us */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Why Creators Love Us
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { icon: <Brain className="w-8 h-8" />, title: "No guesswork", description: "AI-powered insights eliminate the guesswork from content strategy" },
              { icon: <Zap className="w-8 h-8" />, title: "AI does the heavy lifting", description: "Automated analytics and recommendations save you hours" },
              { icon: <Handshake className="w-8 h-8" />, title: "Smooth brand collaboration", description: "Seamless workflow from invite to payout" },
              { icon: <Eye className="w-8 h-8" />, title: "Real-time stats", description: "Live data, not outdated numbers from last week" },
              { icon: <Clock className="w-8 h-8" />, title: "Save time. Grow more.", description: "Focus on creating while we handle the analytics" }
            ].map((benefit, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
                  <span className="text-white">{benefit.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Still Have Questions?
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-secondary-700/50 transition-colors"
                >
                  <span className="text-lg font-semibold text-white">{faq.question}</span>
                  <ChevronRight className={`w-5 h-5 text-accent-400 transition-transform ${
                    openFaq === index ? 'rotate-90' : ''
                  }`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-white/80 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-b from-secondary-950 to-primary-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-12 border border-accent-400/30">
            <Sparkles className="w-16 h-16 text-accent-400 mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Start Smarter, Grow Faster
              </span>
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Katalisia is built to turn your content into a career.
            </p>
            <p className="text-lg text-white/60 mb-12">
              Join thousands of creators already growing smarter, earning faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="neon" size="lg" to="/signup" className="group">
                Join Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" to="/contact?type=creator-demo" className="group">
                Book Demo
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CreatorSuitePage;