import React, { useState } from 'react';
import { 
  UserPlus, Zap, Handshake, TrendingUp, Target, BarChart3, 
  ArrowRight, Play, Users, Brain, Eye, Clock, MessageCircle,
  CheckCircle, X, Sparkles, Globe, Shield, Award, DollarSign,
  ChevronDown, ChevronRight
} from 'lucide-react';
import Button from '../components/ui/Button';

const HowItWorksPage = () => {
  const [activeTab, setActiveTab] = useState('creators');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const creatorSteps = [
    {
      number: 1,
      icon: <UserPlus className="w-8 h-8" />,
      title: "Connect & Sync",
      description: "Link your socials and let Katalisia ingest real-time performance metrics.",
      details: "Connect your social media profiles securely via platform OAuth in minutes. Katalisia instantly ingests your analytics: views, watch time, engagement, demographics, and traffic sources – providing a holistic view of your performance.",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Secure OAuth connection", "Real-time data sync", "Multi-platform support"]
    },
    {
      number: 2,
      icon: <Zap className="w-8 h-8" />,
      title: "Get Smart Insights",
      description: "See trending content signals, profile diagnostics, and growth suggestions.",
      details: "Your personalized dashboard shows daily updated analytics including trending content, profile health, and deep audience behavior. Our AI engine delivers intelligent growth suggestions like optimal posting times, content improvements, and engagement strategies.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["AI-powered recommendations", "Trending content alerts", "Audience insights"]
    },
    {
      number: 3,
      icon: <Handshake className="w-8 h-8" />,
      title: "Join Brand Campaigns",
      description: "Get exclusive invites based on niche, content, and audience.",
      details: "Katalisia intelligently matches you with relevant brands. Get 'Smart Invites' via email and your dashboard for campaigns tailored to your audience and content style. Upon acceptance, our platform guides you through the collaboration workflow.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Smart brand matching", "Campaign invitations", "Collaboration tools"]
    },
    {
      number: 4,
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Earn & Analyze",
      description: "Track earnings, optimize performance, and grow with feedback.",
      details: "Go beyond traditional platform monetization. Our platform facilitates direct brand deals and tracks your earnings in real-time. Once content is published, Katalisia verifies it and monitors its performance, ensuring transparent payouts.",
      image: "https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Real-time earnings tracking", "Performance monitoring", "Transparent payouts"]
    }
  ];

  const brandSteps = [
    {
      number: 1,
      icon: <Target className="w-8 h-8" />,
      title: "Define Your Campaign",
      description: "Set budget, goal (awareness/conversion), and audience targeting.",
      details: "Easily launch a campaign by defining your product, target audience region, content category, and desired creator size. Set clear objectives (Brand Awareness or Conversions), timelines, and budgets.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Campaign objectives", "Budget planning", "Audience targeting"]
    },
    {
      number: 2,
      icon: <Zap className="w-8 h-8" />,
      title: "AI-Based Matching",
      description: "Our engine identifies and scores the best-fit creators across categories.",
      details: "Our proprietary AI shortlisting engine identifies the ideal creators across social media. It matches based on predicted engaging audience, factors in creator performance trends, runs psycho-behavioral analysis based on content tone and conversion traits.",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["AI creator scoring", "Performance prediction", "Behavioral analysis"]
    },
    {
      number: 3,
      icon: <Handshake className="w-8 h-8" />,
      title: "Streamlined Collaboration",
      description: "Invite, brief, and track content from a single interface.",
      details: "Send 'Smart Invites' to shortlisted creators. Once accepted, manage the entire collaboration within Katalisia. Track content publication deadlines, verify live content, and communicate directly through the platform.",
      image: "https://images.pexels.com/photos/3184421/pexels-photo-3184421.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Smart invitations", "Content management", "Direct communication"]
    },
    {
      number: 4,
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Performance Insights",
      description: "Monitor CTR, reach, engagement, and ROI through Katalisia's reporting suite.",
      details: "Access real-time campaign reports showing views, likes, comments on ad placements, geography, device, and watch duration. Our ROI Validator calculates final impact against your budget. If campaign goals are unmet, partial refund logic can be triggered.",
      image: "https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=800",
      features: ["Real-time reporting", "ROI validation", "Performance guarantees"]
    }
  ];

  const behindTheScenes = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Data-Driven Matching",
      description: "We analyze content tone, creator history, audience engagement, and category fit."
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Dynamic Pricing Engine",
      description: "Real-time budget estimates ensure optimal allocation based on your goals."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Learning Loop",
      description: "Our models learn from every campaign to keep improving future results."
    }
  ];

  const comparison = [
    {
      feature: "Manual shortlisting",
      traditional: true,
      katalisia: false
    },
    {
      feature: "AI-based creator matchmaking",
      traditional: false,
      katalisia: true
    },
    {
      feature: "Campaign transparency",
      traditional: false,
      katalisia: true
    },
    {
      feature: "Real-time insights",
      traditional: false,
      katalisia: true
    },
    {
      feature: "Self-serve setup",
      traditional: false,
      katalisia: true
    }
  ];

  const faqs = [
    {
      question: "Do I need a certain follower count?",
      answer: "No minimum follower count required! We focus on engagement quality and audience fit rather than just numbers. Micro-creators with engaged audiences often perform better than mega-influencers."
    },
    {
      question: "What platforms does Katalisia support?",
      answer: "We currently support YouTube, Instagram, TikTok, and Twitter. We're continuously adding new platforms based on user demand and market trends."
    },
    {
      question: "How does payout work for creators?",
      answer: "Creators get paid directly through our secure payment system after content approval. Payments are processed within 7 business days with multiple payout options including bank transfer and digital wallets."
    },
    {
      question: "Can I run global campaigns as a brand?",
      answer: "Absolutely! Our platform supports global campaigns with creators from different regions. You can target specific countries or run worldwide campaigns based on your objectives."
    }
  ];

  const activeSteps = activeTab === 'creators' ? creatorSteps : brandSteps;

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-accent-400 mr-3 animate-pulse" />
              <span className="text-accent-400 font-semibold text-lg">AI-Powered Workflow</span>
              <Sparkles className="w-8 h-8 text-accent-400 ml-3 animate-pulse" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                From Signup to Success
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
                The Katalisia Workflow
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-4xl mx-auto mb-12 font-medium">
              See how creators and brands use Katalisia to turn data into growth and campaigns into ROI.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button variant="neon" size="lg" to="/signup" className="group">
              Get Started as a Creator
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" to="/contact" className="group">
              Request Brand Demo
              <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
          </div>

          {/* Split-screen animation placeholder */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-6 border border-accent-400/30">
              <h3 className="text-lg font-bold text-white mb-4">Creator Dashboard</h3>
              <img
                src="https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Creator Dashboard"
                className="w-full h-32 object-cover rounded-lg"
              />
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-6 border border-neon-purple/30">
              <h3 className="text-lg font-bold text-white mb-4">Brand Campaign Flow</h3>
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Brand Campaign"
                className="w-full h-32 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                One Platform. Two Journeys.
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Endless Possibilities.
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-4xl mx-auto">
              Whether you're a creator seeking monetization or a brand aiming for efficient influencer marketing — Katalisia gives you the intelligence, tools, and workflows to win.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Creator Path */}
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Creator Path</h3>
                <p className="text-white/70">Turn your passion into sustainable income</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent-400" />
                  <span className="text-white/80">AI insights for optimal growth</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent-400" />
                  <span className="text-white/80">Smart campaign invitations</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-accent-400" />
                  <span className="text-white/80">Transparent earnings tracking</span>
                </div>
              </div>
            </div>

            {/* Brand Path */}
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-neon-purple to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-purple-neon">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Brand Path</h3>
                <p className="text-white/70">Launch campaigns with confidence and precision</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-neon-purple" />
                  <span className="text-white/80">AI-powered creator matching</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-neon-purple" />
                  <span className="text-white/80">Streamlined campaign setup</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-neon-purple" />
                  <span className="text-white/80">Real-time performance tracking</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-12 bg-secondary-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="bg-secondary-800 p-2 rounded-lg">
              <button
                onClick={() => setActiveTab('creators')}
                className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === 'creators'
                    ? 'bg-accent-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-secondary-700'
                }`}
              >
                For Creators
              </button>
              <button
                onClick={() => setActiveTab('brands')}
                className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === 'brands'
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-secondary-700'
                }`}
              >
                For Brands
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Content */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {activeTab === 'creators' ? (
                <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                  The Creator's AI-Powered Journey
                </span>
              ) : (
                <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                  The Brand's Intelligent Campaign Workflow
                </span>
              )}
            </h2>
            <p className="text-xl text-white/70">
              {activeTab === 'creators' 
                ? 'From connecting your profiles to earning consistently'
                : 'From campaign concept to measurable results'
              }
            </p>
          </div>

          <div className="space-y-24">
            {activeSteps.map((step, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 ${
                      activeTab === 'creators' 
                        ? 'bg-gradient-to-r from-accent-500 to-neon-purple' 
                        : 'bg-gradient-to-r from-neon-purple to-primary-600'
                    } rounded-xl flex items-center justify-center text-white font-bold text-xl mr-6 shadow-neon`}>
                      {step.number}
                    </div>
                    <div className={`w-12 h-12 ${
                      activeTab === 'creators' ? 'bg-accent-500/20' : 'bg-neon-purple/20'
                    } rounded-lg flex items-center justify-center ${
                      activeTab === 'creators' ? 'text-accent-400' : 'text-neon-purple'
                    }`}>
                      {step.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {step.number}. {step.title}
                  </h3>
                  
                  <p className="text-lg text-white/80 mb-6 font-medium">
                    {step.description}
                  </p>
                  
                  <p className="text-white/70 leading-relaxed mb-8">
                    {step.details}
                  </p>

                  <div className="space-y-3">
                    {step.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className={`w-5 h-5 ${
                          activeTab === 'creators' ? 'text-accent-400' : 'text-neon-purple'
                        }`} />
                        <span className="text-white/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="relative">
                    <div className={`absolute inset-0 ${
                      activeTab === 'creators' 
                        ? 'bg-gradient-to-r from-accent-500/20 to-neon-purple/20' 
                        : 'bg-gradient-to-r from-neon-purple/20 to-primary-500/20'
                    } rounded-2xl transform rotate-3`}></div>
                    <div className="relative bg-secondary-800 rounded-2xl p-6 border border-secondary-700 hover:border-accent-500/50 transition-all duration-300">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-64 object-cover rounded-lg mb-4"
                      />
                      <div className="space-y-3">
                        <div className={`h-4 bg-gradient-to-r ${
                          activeTab === 'creators' 
                            ? 'from-accent-500 to-neon-purple' 
                            : 'from-neon-purple to-primary-500'
                        } rounded-full w-3/4`}></div>
                        <div className="h-3 bg-secondary-600 rounded-full w-1/2"></div>
                        <div className="h-3 bg-secondary-600 rounded-full w-2/3"></div>
                      </div>
                      <div className={`absolute top-8 right-8 ${
                        activeTab === 'creators' ? 'bg-accent-500' : 'bg-neon-purple'
                      } text-white px-3 py-1 rounded-full text-sm font-medium`}>
                        Step {step.number}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                How the Magic Happens
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                (Under the Hood)
              </span>
            </h2>
            <p className="text-xl text-white/70">The AI technology powering your success</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {behindTheScenes.map((item, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
                  <span className="text-white">{item.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-white/70">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Animated flow visualization */}
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-500/20 rounded-lg flex items-center justify-center mb-3">
                  <Globe className="w-8 h-8 text-accent-400" />
                </div>
                <p className="text-white/70 text-sm">Data Input</p>
              </div>
              <ArrowRight className="w-6 h-6 text-accent-400" />
              <div className="text-center">
                <div className="w-16 h-16 bg-neon-purple/20 rounded-lg flex items-center justify-center mb-3">
                  <Brain className="w-8 h-8 text-neon-purple" />
                </div>
                <p className="text-white/70 text-sm">AI Processing</p>
              </div>
              <ArrowRight className="w-6 h-6 text-neon-purple" />
              <div className="text-center">
                <div className="w-16 h-16 bg-accent-500/20 rounded-lg flex items-center justify-center mb-3">
                  <Award className="w-8 h-8 text-accent-400" />
                </div>
                <p className="text-white/70 text-sm">Smart Output</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Results */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Our Workflow.
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Their Wins.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
              <h3 className="text-xl font-bold text-white mb-4">Creator Success</h3>
              <p className="text-white/70 mb-6">
                "How a creator increased earnings 300% after joining Katalisia."
              </p>
              <div className="flex items-center space-x-4">
                <img
                  src="https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Creator"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-white font-medium">@StyleWithAnanya</p>
                  <p className="text-accent-400 text-sm">Lifestyle Creator</p>
                </div>
              </div>
            </div>

            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30">
              <h3 className="text-xl font-bold text-white mb-4">Brand Success</h3>
              <p className="text-white/70 mb-6">
                "How a brand achieved 5x ROI with niche micro-creators."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  <img
                    src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Brand"
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div>
                  <p className="text-white font-medium">TechFlow Solutions</p>
                  <p className="text-neon-purple text-sm">Technology Brand</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" to="/case-studies">
              View All Case Studies
            </Button>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Why Katalisia Is Different
              </span>
            </h2>
            <p className="text-xl text-white/70">See how we compare to traditional platforms</p>
          </div>

          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl border border-secondary-700 overflow-hidden">
            <div className="grid grid-cols-3 gap-0">
              {/* Header */}
              <div className="p-6 border-b border-secondary-700">
                <h3 className="text-lg font-bold text-white">Feature</h3>
              </div>
              <div className="p-6 border-b border-l border-secondary-700 text-center">
                <h3 className="text-lg font-bold text-white">Traditional Agencies</h3>
              </div>
              <div className="p-6 border-b border-l border-secondary-700 text-center bg-accent-500/10">
                <h3 className="text-lg font-bold text-accent-400">Katalisia</h3>
              </div>

              {/* Rows */}
              {comparison.map((item, index) => (
                <React.Fragment key={index}>
                  <div className="p-6 border-b border-secondary-700">
                    <p className="text-white font-medium">{item.feature}</p>
                  </div>
                  <div className="p-6 border-b border-l border-secondary-700 text-center">
                    {item.traditional ? (
                      <CheckCircle className="w-6 h-6 text-green-400 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-red-400 mx-auto" />
                    )}
                  </div>
                  <div className="p-6 border-b border-l border-secondary-700 text-center bg-accent-500/5">
                    {item.katalisia ? (
                      <CheckCircle className="w-6 h-6 text-accent-400 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-red-400 mx-auto" />
                    )}
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Frequently Asked Questions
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
                  <ChevronDown className={`w-5 h-5 text-accent-400 transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 border-t border-secondary-700">
                    <p className="text-white/80 leading-relaxed pt-4">{faq.answer}</p>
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
                Ready to Make It Work
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                for You?
              </span>
            </h2>
            <p className="text-xl text-white/70 mb-12">
              Start your journey with Katalisia — AI-powered growth made simple.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="neon" size="lg" to="/creators" className="group">
                I'm a Creator
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
              <Button variant="primary" size="lg" to="/brands" className="group">
                I'm a Brand
                <Target className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;