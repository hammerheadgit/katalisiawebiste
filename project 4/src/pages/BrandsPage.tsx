import React from 'react';
import { Target, Users, BarChart3, Megaphone, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../components/ui/Button';

const BrandsPage = () => {
  const problems = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Finding the right influencers is tough",
      description: "Manual research and vetting takes too much time and resources"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Campaigns take too long to set up",
      description: "Complex workflows and coordination slow down campaign launches"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Hard to measure ad success",
      description: "Lack of transparent metrics and ROI tracking"
    }
  ];

  const solutions = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "AI finds creators that match your goals",
      description: "Smart algorithm identifies perfect creator-brand fits based on audience and performance"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Launch ads in minutes, not days",
      description: "Streamlined campaign setup and automated workflow management"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "See your ROI instantly",
      description: "Real-time analytics and transparent performance tracking"
    }
  ];

  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Influencer Matching",
      description: "Target by audience, not just followers with AI-powered matching",
      benefits: ["Psycho-behavioral analysis", "Audience fit scoring", "Performance prediction"]
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Campaign Tools",
      description: "Simple setup, real-time tracking for all your campaigns",
      benefits: ["Streamlined workflows", "Automated invitations", "Content approval system"]
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics",
      description: "See your ROI instantly with comprehensive performance metrics",
      benefits: ["Real-time reporting", "ROI validation", "Transparent metrics"]
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Reach Your Audience
            </span>
            <br />
            <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(107,72,255,0.5)]">
              with Ease
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-medium">
            Find influencers and run campaigns that work with AI-powered precision
          </p>
          <Button variant="primary" size="lg" to="/signup" className="group">
            Launch a Campaign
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
                Transform Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                Marketing Strategy
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Problems */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Marketing Challenges</h3>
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
                  <div key={index} className="bg-neon-purple/10 border border-neon-purple/30 rounded-xl p-6 backdrop-blur-sm">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center text-neon-purple flex-shrink-0">
                        {solution.icon}
                      </div>
                      <div>
                        <div className="flex items-center mb-2">
                          <CheckCircle className="w-4 h-4 text-neon-purple mr-2" />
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
              <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                Intelligent Brand Tools
              </span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Everything you need to run successful influencer marketing campaigns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:shadow-purple-neon group hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-accent-400 rounded-xl flex items-center justify-center mb-6 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300">
                  <span className="text-white">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/70 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center text-sm text-white/60">
                      <CheckCircle className="w-4 h-4 text-neon-purple mr-2 flex-shrink-0" />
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
              Grow Your Brand Now!
            </span>
          </h2>
          <p className="text-xl text-white/70 mb-12">
            Join leading brands who are already achieving exceptional ROI with Katalisia's AI-powered platform
          </p>
          <Button variant="primary" size="lg" to="/signup" className="group">
            Start a Campaign
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default BrandsPage;