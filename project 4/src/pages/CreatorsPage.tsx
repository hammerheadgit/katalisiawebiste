import React from 'react';
import { TrendingUp, BarChart3, DollarSign, Users, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';

const CreatorsPage = () => {
  const problems = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Low earnings from platform ads",
      description: "Traditional platform monetization limits your earning potential"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Hard to find brand deals",
      description: "Difficulty connecting with relevant brands for partnerships"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Unclear audience insights",
      description: "Limited understanding of your audience and content performance"
    }
  ];

  const solutions = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Direct brand partnerships for better pay",
      description: "Access exclusive campaigns with higher payouts than traditional ads"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "AI matches you with the right campaigns",
      description: "Smart algorithm connects you with brands that fit your audience"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Real-time analytics to grow smarter",
      description: "Deep insights and AI recommendations for optimal growth"
    }
  ];

  const features = [
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics",
      description: "See who's watching and why with comprehensive performance metrics",
      benefits: ["Real-time performance tracking", "Audience demographics", "Content optimization tips"]
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Monetization",
      description: "Get paid for in-content ads and direct brand partnerships",
      benefits: ["Higher earning potential", "Diverse revenue streams", "Transparent payouts"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Growth Tools",
      description: "AI tips for more views and better engagement",
      benefits: ["AI-powered recommendations", "Optimal posting times", "Content strategy insights"]
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Maximize Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
              Creator Journey
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-medium">
            Turn your passion into profit with smart tools and AI-powered insights
          </p>
          <Button variant="neon" size="lg" to="/signup" className="group">
            Start Free
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {/* Problems & Solutions */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                From Challenges to
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Success Stories
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Problems */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Common Creator Challenges</h3>
              <div className="space-y-6">
                {problems.map((problem, index) => (
                  <div key={index} className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 backdrop-blur-sm">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400 flex-shrink-0">
                        {problem.icon}
                      </div>
                      <div>
                        <div className="flex items-center mb-2">
                          <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                          <h4 className="text-lg font-semibold text-white">{problem.title}</h4>
                        </div>
                        <p className="text-white/70">{problem.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Solutions */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Katalisia Solutions</h3>
              <div className="space-y-6">
                {solutions.map((solution, index) => (
                  <div key={index} className="bg-accent-400/10 border border-accent-400/30 rounded-xl p-6 backdrop-blur-sm">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-accent-400/20 rounded-lg flex items-center justify-center text-accent-400 flex-shrink-0">
                        {solution.icon}
                      </div>
                      <div>
                        <div className="flex items-center mb-2">
                          <CheckCircle className="w-4 h-4 text-accent-400 mr-2" />
                          <h4 className="text-lg font-semibold text-white">{solution.title}</h4>
                        </div>
                        <p className="text-white/70">{solution.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Powerful Creator Tools
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Everything you need to grow, monetize, and succeed as a creator
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:shadow-neon group hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                  <span className="text-white">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/70 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center text-sm text-white/60">
                      <CheckCircle className="w-4 h-4 text-accent-400 mr-2 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Ready to Earn More?
            </span>
          </h2>
          <p className="text-xl text-white/70 mb-12">
            Join thousands of creators who are already growing their influence and income with Katalisia
          </p>
          <Button variant="neon" size="lg" to="/signup" className="group">
            Get Started
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default CreatorsPage;