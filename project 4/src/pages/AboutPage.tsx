import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, Target, Zap, Heart, ArrowRight, CheckCircle, 
  TrendingUp, BarChart3, DollarSign, Brain, Globe, 
  Award, Shield, Sparkles, Eye, Clock, MessageCircle,
  ChevronRight, Star, Quote, Calendar, Briefcase
} from 'lucide-react';
import Button from '../components/ui/Button';

const AboutPage = () => {
  const [currentMilestone, setCurrentMilestone] = useState(0);
  const [visibleStats, setVisibleStats] = useState(false);
  const [counts, setCounts] = useState({
    creators: 0,
    volume: 0,
    successRate: 0,
    timeline: 0,
    earnings: 0
  });
  const statsRef = useRef<HTMLDivElement>(null);

  const finalCounts = {
    creators: 10000,
    volume: 50,
    successRate: 98,
    timeline: 5,
    earnings: 30
  };

  // Animate counters when stats section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visibleStats) {
          setVisibleStats(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [visibleStats]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        creators: Math.floor(finalCounts.creators * easeOut),
        volume: Math.floor(finalCounts.volume * easeOut),
        successRate: Math.floor(finalCounts.successRate * easeOut),
        timeline: Math.floor(finalCounts.timeline * easeOut),
        earnings: Math.floor(finalCounts.earnings * easeOut)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts(finalCounts);
      }
    }, stepDuration);
  };

  const timeline = [
    {
      year: "2024",
      title: "Ideation Phase",
      description: "After researching 100+ creators",
      icon: <Brain className="w-6 h-6" />
    },
    {
      year: "Early 2025",
      title: "First Beta Tests",
      description: "With 25 creators & 10 brands",
      icon: <Users className="w-6 h-6" />
    },
    {
      year: "Mid 2025",
      title: "Official Launch",
      description: "Analytics + campaign engine",
      icon: <Zap className="w-6 h-6" />
    },
    {
      year: "Now",
      title: "Powering Growth",
      description: "10,000+ creators across 3 countries",
      icon: <Globe className="w-6 h-6" />
    }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Transparency",
      description: "We believe in complete transparency in analytics, earnings, and campaign performance. No hidden metrics, no unclear ROI.",
      gradient: "from-accent-400 to-neon-purple"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI-Driven Growth",
      description: "Every recommendation, every match, every insight is powered by advanced AI to ensure maximum impact and growth.",
      gradient: "from-neon-purple to-primary-600"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Innovation",
      description: "We continuously push the boundaries of what's possible in creator-brand collaboration through cutting-edge technology.",
      gradient: "from-accent-400 to-neon-purple"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Community",
      description: "We're building a supportive ecosystem where creators and brands can thrive together through meaningful partnerships.",
      gradient: "from-neon-purple to-primary-600"
    }
  ];

  const team = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-Founder",
      bio: "Former Product Lead at major social platforms with 8+ years in creator economy",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "My favorite feature is the AI growth advisor"
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-Founder",
      bio: "AI/ML expert with previous experience at leading tech companies, specializing in recommendation systems",
      image: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "Building the smartest creator-brand matching engine"
    },
    {
      name: "Priya Sharma",
      role: "Head of Creator Relations",
      bio: "Former influencer marketing manager with deep understanding of creator challenges and brand needs",
      image: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "Helping creators turn passion into profit"
    },
    {
      name: "David Kim",
      role: "Head of Engineering",
      bio: "Full-stack architect with expertise in building scalable platforms for high-growth startups",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
      quote: "Scaling technology for millions of creators"
    }
  ];

  const differentiators = [
    {
      title: "AI-first from Day 1",
      description: "Built with artificial intelligence at the core, not as an afterthought"
    },
    {
      title: "Creator-centric UX",
      description: "Designed by creators, for creators, with instant value delivery"
    },
    {
      title: "No fluff, just data",
      description: "Every insight is backed by real data and actionable recommendations"
    },
    {
      title: "Integrated invite system",
      description: "Seamless brand-creator collaboration from discovery to payout"
    },
    {
      title: "Built by experts",
      description: "Team of creators, marketers & engineers who understand the space"
    }
  ];

  const problemSolutions = [
    {
      creatorProblem: "Confusing analytics across platforms",
      solution: "Unified AI analytics dashboard",
      brandProblem: "Hard to find the right creators",
      brandSolution: "AI-powered creator shortlisting"
    },
    {
      creatorProblem: "No clear path to monetization",
      solution: "Brand invites + monetization tracker",
      brandProblem: "Poor ROI clarity",
      brandSolution: "Campaign tracking with ROI validator"
    },
    {
      creatorProblem: "Unpredictable growth",
      solution: "Daily growth insights & scheduling tips",
      brandProblem: "Inefficient workflows",
      brandSolution: "End-to-end ad management tools"
    },
    {
      creatorProblem: "Limited access to campaigns",
      solution: "Smart Invite engine to match you with brands",
      brandProblem: "Wasted ad spend",
      brandSolution: "Precision targeting and analytics"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-accent-400 mr-3 animate-pulse" />
              <span className="text-accent-400 font-semibold text-lg">About Katalisia</span>
              <Sparkles className="w-8 h-8 text-accent-400 ml-3 animate-pulse" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                We're Reimagining
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
                Creator & Brand Success
              </span>
            </h1>
            <p className="text-xl text-white/90 max-w-4xl mx-auto mb-12 font-medium">
              Katalisia is built for the modern creator economy — helping creators grow faster and brands collaborate smarter, with the power of data and artificial intelligence.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button variant="neon" size="lg" to="/signup" className="group">
              Join as a Creator
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" to="/contact" className="group">
              Book a Demo for Brands
              <Briefcase className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
          </div>

          {/* Split hero visual */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-6 border border-accent-400/30">
              <h3 className="text-lg font-bold text-white mb-4">Creator Growth Icons</h3>
              <div className="flex justify-center space-x-4">
                <TrendingUp className="w-8 h-8 text-accent-400 animate-pulse" />
                <BarChart3 className="w-8 h-8 text-neon-purple animate-pulse" style={{animationDelay: '0.5s'}} />
                <DollarSign className="w-8 h-8 text-accent-400 animate-pulse" style={{animationDelay: '1s'}} />
              </div>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-6 border border-neon-purple/30">
              <h3 className="text-lg font-bold text-white mb-4">Campaign Dashboard</h3>
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Campaign Dashboard"
                className="w-full h-24 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105 group">
              <div className="flex items-center mb-6">
                <Target className="w-12 h-12 text-accent-400 mr-4" />
                <h2 className="text-3xl font-bold text-white">Our Mission</h2>
              </div>
              <p className="text-xl text-white/80 leading-relaxed">
                "To make creator growth predictable and brand ROI measurable — with zero guesswork."
              </p>
              <div className="mt-6 flex space-x-4">
                <div className="w-3 h-3 bg-accent-400 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-neon-purple rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="w-3 h-3 bg-accent-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>

            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:scale-105 group">
              <div className="flex items-center mb-6">
                <Eye className="w-12 h-12 text-neon-purple mr-4" />
                <h2 className="text-3xl font-bold text-white">Our Vision</h2>
              </div>
              <p className="text-xl text-white/80 leading-relaxed">
                To build the most intelligent ecosystem for creators and brands to collaborate, grow, and monetize — seamlessly.
              </p>
              <div className="mt-6 flex space-x-4">
                <div className="w-3 h-3 bg-neon-purple rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-accent-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                <div className="w-3 h-3 bg-neon-purple rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Katalisia Exists */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Why We Built
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Katalisia
              </span>
            </h2>
          </div>

          <div className="space-y-12">
            {problemSolutions.map((item, index) => (
              <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Creator Problems & Solutions */}
                <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
                  <h3 className="text-xl font-bold text-accent-400 mb-6">Problem Creators Face</h3>
                  <div className="mb-6">
                    <div className="flex items-center mb-3">
                      <div className="w-3 h-3 bg-red-400 rounded-full mr-3"></div>
                      <span className="text-white font-medium">{item.creatorProblem}</span>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-green-400 mb-3">Katalisia's Solution</h4>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    <span className="text-white/80">{item.solution}</span>
                  </div>
                </div>

                {/* Brand Problems & Solutions */}
                <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30">
                  <h3 className="text-xl font-bold text-neon-purple mb-6">Problem Brands Face</h3>
                  <div className="mb-6">
                    <div className="flex items-center mb-3">
                      <div className="w-3 h-3 bg-red-400 rounded-full mr-3"></div>
                      <span className="text-white font-medium">{item.brandProblem}</span>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-green-400 mb-3">Katalisia's Solution</h4>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    <span className="text-white/80">{item.brandSolution}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline of Growth */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                The Katalisia Journey
              </span>
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-accent-400 to-neon-purple transform -translate-y-1/2 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {timeline.map((milestone, index) => (
                <div key={index} className="text-center group cursor-pointer" onClick={() => setCurrentMilestone(index)}>
                  <div className={`relative w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-full flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110 ${
                    currentMilestone === index ? 'scale-110 shadow-neon-lg' : ''
                  }`}>
                    <span className="text-white">{milestone.icon}</span>
                    {/* Pulse effect for current milestone */}
                    {currentMilestone === index && (
                      <div className="absolute inset-0 bg-accent-400 rounded-full animate-ping opacity-20"></div>
                    )}
                  </div>
                  <div className="bg-secondary-800 text-accent-400 px-3 py-1 rounded-full text-sm font-medium mb-3 inline-block">
                    {milestone.year}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{milestone.title}</h3>
                  <p className="text-white/70 text-sm">{milestone.description}</p>
                  
                  {/* Small testimonial chip */}
                  {index === 1 && (
                    <div className="mt-4 bg-accent-500/20 rounded-lg p-3 text-xs text-accent-400">
                      "Amazing feedback from early users!"
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                What Sets Katalisia
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Apart
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((item, index) => (
              <div key={index} className="group">
                <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:scale-105 h-full">
                  <div className="flex items-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400 mr-4" />
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-white/70 leading-relaxed">{item.description}</p>
                  
                  {/* Hover effect */}
                  <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-full h-1 bg-gradient-to-r from-accent-400 to-neon-purple rounded-full"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Built by a Team Obsessed with Growth
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-4xl mx-auto">
              We're a small, focused team of creators, developers, data scientists, and dreamers — unified by one belief: Growth should be predictable, transparent, and fair for every creator and brand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 mx-auto rounded-2xl object-cover border-4 border-secondary-700 group-hover:border-accent-500/50 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-accent-500/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Quote on hover */}
                  <div className="absolute bottom-4 left-4 right-4 bg-secondary-800/90 backdrop-blur-sm rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-xs italic">"{member.quote}"</p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-accent-400 font-medium mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>

          {/* Team filters (optional) */}
          <div className="text-center mt-12">
            <div className="inline-flex bg-secondary-800 rounded-lg p-1">
              {['All', 'Product', 'Engineering', 'Marketing'].map((filter, index) => (
                <button
                  key={index}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    index === 0 ? 'bg-accent-500 text-white' : 'text-white/70 hover:text-white hover:bg-secondary-700'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact Stats */}
      <section ref={statsRef} className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Powering Results Across
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                the Creator Economy
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
                <Users className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">{counts.creators.toLocaleString()}+</div>
              <div className="text-white/70 font-medium">creators empowered</div>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-neon-purple to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300 group-hover:scale-110">
                <DollarSign className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">₹{counts.volume}+ Cr</div>
              <div className="text-white/70 font-medium">campaign volume tracked</div>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
                <Award className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">{counts.successRate}%</div>
              <div className="text-white/70 font-medium">campaign success rate</div>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-neon-purple to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300 group-hover:scale-110">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">{counts.timeline}x</div>
              <div className="text-white/70 font-medium">faster brand-collaboration timelines</div>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">{counts.earnings}%</div>
              <div className="text-white/70 font-medium">avg increase in creator earnings</div>
            </div>
          </div>

          {/* Background with moving graphs */}
          <div className="mt-16 bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="w-full h-full bg-gradient-to-r from-accent-400 via-neon-purple to-accent-400 animate-pulse"></div>
            </div>
            <div className="relative text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Real Impact, Real Numbers</h3>
              <p className="text-white/70">These aren't projections — they're the actual results from our growing community</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Our Mission & Values
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              The core principles that guide everything we do at Katalisia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-secondary-800/50 rounded-xl p-8 border border-secondary-700 hover:border-accent-500/50 transition-all duration-300 hover:scale-105 group">
                <div className={`w-16 h-16 bg-gradient-to-r ${value.gradient} rounded-xl flex items-center justify-center text-white mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Mission */}
      <section className="py-24 bg-gradient-to-b from-secondary-950 to-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Whether You're a Creator or a Brand
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                We'd Love to Work With You
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* For Creators */}
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-neon-purple rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">For Creators</h3>
              <p className="text-white/70 mb-6">Growing tree metaphor - nurture your content, watch your influence bloom</p>
              <Button variant="neon" size="lg" to="/signup" className="group">
                Start for Free as Creator
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* For Brands */}
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-neon-purple to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-purple-neon">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">For Brands</h3>
              <p className="text-white/70 mb-6">Magnifying glass metaphor - discover the perfect creators for your message</p>
              <Button variant="primary" size="lg" to="/contact" className="group">
                Request Brand Demo
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Careers CTA */}
          <div className="text-center">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 inline-block">
              <h3 className="text-xl font-bold text-white mb-4">Want to Join Our Team?</h3>
              <p className="text-white/70 mb-6">Help us build the future of creator-brand collaboration</p>
              <Button variant="outline" size="lg" to="/careers" className="group">
                Explore Careers
                <Briefcase className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;