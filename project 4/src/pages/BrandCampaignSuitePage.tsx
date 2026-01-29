import React, { useState } from 'react';
import { 
  Target, Users, BarChart3, Zap, ArrowRight, CheckCircle, 
  TrendingUp, MessageCircle, Calendar, Globe, Shield,
  Sparkles, Search, DollarSign, Eye, Clock, Award,
  Play, ChevronRight, Star, Quote
} from 'lucide-react';
import Button from '../components/ui/Button';

const BrandCampaignSuitePage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const features = [
    {
      icon: <Target className="w-12 h-12" />,
      title: "Precision Targeting",
      description: "Choose your ideal audience across platforms with filters by location, age group, and content category.",
      gradient: "from-neon-purple to-primary-600"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Campaign Setup Made Easy",
      description: "From setting your goals to selecting ad placements, the Katalisia builder handles it all.",
      gradient: "from-primary-600 to-accent-400"
    },
    {
      icon: <Search className="w-12 h-12" />,
      title: "Smart Creator Matchmaking",
      description: "We use AI to shortlist creators most likely to drive ROI — with transparent reach and engagement data.",
      gradient: "from-neon-purple to-primary-600"
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Real-Time Insights & ROI",
      description: "Track campaign performance with KPIs like views, CTR, engagement rate, and conversion impact.",
      gradient: "from-primary-600 to-accent-400"
    },
    {
      icon: <MessageCircle className="w-12 h-12" />,
      title: "Built-in Brand-Creator Collaboration",
      description: "Chat with creators, give feedback, and approve content — all inside the Katalisia dashboard.",
      gradient: "from-neon-purple to-primary-600"
    },
    {
      icon: <Calendar className="w-12 h-12" />,
      title: "Scalable Workflows",
      description: "Launch multiple campaigns at once and manage them like a pro using our visual board-style dashboards.",
      gradient: "from-primary-600 to-accent-400"
    }
  ];

  const campaignFlow = [
    {
      step: 1,
      icon: <Target className="w-8 h-8" />,
      title: "Define Campaign Goal",
      description: "Conversion, Awareness, Product Launch, etc."
    },
    {
      step: 2,
      icon: <Globe className="w-8 h-8" />,
      title: "Select Platform & Placements",
      description: "Choose where your campaign will run"
    },
    {
      step: 3,
      icon: <Users className="w-8 h-8" />,
      title: "Input Target Audience & Budget",
      description: "Define your ideal audience and budget"
    },
    {
      step: 4,
      icon: <Search className="w-8 h-8" />,
      title: "Get AI-Powered Creator Shortlist",
      description: "Our AI finds the perfect creators for you"
    },
    {
      step: 5,
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Review, Invite, Collaborate",
      description: "Manage the entire collaboration process"
    },
    {
      step: 6,
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Track Results on Smart Dashboards",
      description: "Monitor performance in real-time"
    }
  ];

  const useCases = [
    {
      title: "D2C eCommerce brands",
      description: "launching new products",
      icon: <Target className="w-8 h-8" />,
      color: "from-neon-purple to-primary-600"
    },
    {
      title: "Performance marketers",
      description: "looking for ROI-focused campaigns",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "from-primary-600 to-accent-400"
    },
    {
      title: "Agencies",
      description: "managing multiple brand portfolios",
      icon: <Users className="w-8 h-8" />,
      color: "from-neon-purple to-primary-600"
    },
    {
      title: "SaaS platforms",
      description: "running thought leadership campaigns",
      icon: <Zap className="w-8 h-8" />,
      color: "from-primary-600 to-accent-400"
    }
  ];

  const whyKatalisia = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "AI-Powered Creator Matching",
      description: "Discover high-fit creators by niche, region, size, and engagement."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Campaign Publishing Suite",
      description: "Launch single or multi-channel campaigns in minutes."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Performance Dashboard",
      description: "Track views, clicks, ROI, and engagement in real-time."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Flexible Budgeting Tools",
      description: "Smart budget estimator based on audience, ad type, and placement."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Collaboration Inbox",
      description: "Message creators, approve creatives, and manage tasks from one place."
    }
  ];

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
                    Your Brand Deserves
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                    Smarter Influence.
                  </span>
                </h1>
                <p className="text-xl text-white/80 mb-8 leading-relaxed">
                  Launch performance campaigns powered by AI matching, deep creator insights, and real-time ROI tracking.
                </p>
                <p className="text-lg text-white/70 mb-8">
                  Say goodbye to random influencer outreach. Katalisia helps you connect with the right voices, at the right price, for the right audience.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button variant="primary" size="lg" to="/signup" className="group">
                  Launch Your First Campaign
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" to="/contact" className="group">
                  Get a Demo
                  <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </Button>
              </div>
            </div>

            {/* Right Side - Visual */}
            <div className="relative">
              <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30">
                <img
                  src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Campaign Dashboard"
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <div className="space-y-3">
                  <div className="h-4 bg-gradient-to-r from-neon-purple to-primary-600 rounded-full w-3/4"></div>
                  <div className="h-3 bg-secondary-600 rounded-full w-1/2"></div>
                  <div className="h-3 bg-secondary-600 rounded-full w-2/3"></div>
                </div>
                <div className="absolute top-8 right-8 bg-neon-purple text-white px-3 py-1 rounded-full text-sm font-medium">
                  Campaign Builder
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Katalisia for Brands */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Built to Eliminate Guesswork.
              </span>
              <br />
              <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                Powered to Maximize Results.
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-4xl mx-auto">
              Katalisia empowers growth marketers and brand managers with all the tools needed to plan, run, and optimize high-impact influencer campaigns without wasting time or budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyKatalisia.map((item, index) => (
              <div key={index} className="flex items-start space-x-4 bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center text-neon-purple flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Breakdown */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                What You Get
              </span>
            </h2>
            <p className="text-xl text-white/70">Comprehensive tools for successful influencer campaigns</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:scale-105 group">
                <div className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-6 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300`}>
                  <span className="text-white">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Flow */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                The Campaign Flow
              </span>
            </h2>
            <p className="text-xl text-white/70">From concept to results in 6 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaignFlow.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-neon-purple to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300 group-hover:scale-110">
                    <span className="text-white">{step.icon}</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-white/70 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                How Brands Win
              </span>
              <br />
              <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                with Katalisia
              </span>
            </h2>
            <p className="text-xl text-white/70">Ideal for various business types and campaign goals</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:scale-105 group">
                <div className={`w-16 h-16 bg-gradient-to-br ${useCase.color} rounded-xl flex items-center justify-center mb-6 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300`}>
                  <span className="text-white">{useCase.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{useCase.title}</h3>
                <p className="text-neon-purple font-medium">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                What Brands Are Saying
              </span>
            </h2>
          </div>

          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-secondary-700">
            <div className="text-center">
              <Quote className="w-12 h-12 text-neon-purple mx-auto mb-6" />
              
              <blockquote className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 font-medium">
                "We ran 3 campaigns with Katalisia and saw 3x ROI over other influencer platforms. The creator-match engine is a game changer."
              </blockquote>

              <div className="flex items-center justify-center space-x-4">
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                  <img
                    src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Brand Logo"
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <div className="text-left">
                  <div className="text-lg font-semibold text-white">
                    Performance Head
                  </div>
                  <div className="text-neon-purple font-medium">
                    Retail Brand
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-b from-secondary-950 to-primary-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-12 border border-neon-purple/30">
            <Sparkles className="w-16 h-16 text-neon-purple mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Ready to Scale with
              </span>
              <br />
              <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                Smarter Campaigns?
              </span>
            </h2>
            <p className="text-xl text-white/70 mb-12">
              Whether you're a startup brand or a global enterprise, Katalisia simplifies influencer marketing while maximizing impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" to="/signup" className="group">
                Get Started Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" to="/contact" className="group">
                Request a Demo
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrandCampaignSuitePage;