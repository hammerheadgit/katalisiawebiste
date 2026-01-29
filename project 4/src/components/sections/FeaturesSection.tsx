import React from 'react';
import { BarChart3, DollarSign, TrendingUp, Users, Target, Zap, Eye, Brain, AlertCircle, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';

const FeaturesSection = () => {
  const creatorProblems = [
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
  ];

  const brandProblems = [
    {
      icon: <Users className="w-8 h-8" />,
      problem: "Can't find the right influencer?",
      solution: "AI analyzes audience fit, engagement quality, and performance history to find perfect matches.",
      gradient: 'from-neon-purple to-accent-400'
    },
    {
      icon: <Target className="w-8 h-8" />,
      problem: "Too manual?",
      solution: "Automated workflows handle everything from creator discovery to campaign tracking and payouts.",
      gradient: 'from-accent-400 to-neon-purple'
    },
    {
      icon: <Eye className="w-8 h-8" />,
      problem: "ROI unclear?",
      solution: "Transparent analytics show real-time performance metrics and guaranteed ROI validation.",
      gradient: 'from-neon-purple to-primary-600'
    }
  ];

  return (
    <section id="features" className="py-24 bg-hero-pattern relative overflow-hidden">
      {/* Background Effects */}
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
            {creatorProblems.map((item, index) => (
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
            {brandProblems.map((item, index) => (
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
  );
};

export default FeaturesSection;