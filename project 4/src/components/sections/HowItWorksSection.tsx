import React from 'react';
import { ArrowRight, UserPlus, Zap, Handshake, TrendingUp } from 'lucide-react';
import Button from '../ui/Button';

const HowItWorksSection = () => {
  const creatorSteps = [
    {
      icon: <UserPlus className="w-8 h-8" />,
      title: "Onboard & Connect",
      description: "Connect your social profiles securely and sync your analytics instantly"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI-Powered Insights",
      description: "Get personalized growth recommendations and actionable insights"
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: "Collaborate & Execute",
      description: "Receive smart brand invites and manage campaigns seamlessly"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Track & Grow",
      description: "Monitor earnings and profile health with real-time analytics"
    }
  ];

  const brandSteps = [
    {
      icon: <UserPlus className="w-8 h-8" />,
      title: "Define Campaign",
      description: "Set up your campaign objectives, target audience, and budget"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "AI Creator Matching",
      description: "Our AI identifies the perfect creators based on your requirements"
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: "Streamlined Workflow",
      description: "Send invites and manage collaboration through our platform"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Monitor ROI",
      description: "Track performance in real-time with transparent analytics"
    }
  ];

  return (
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
              {creatorSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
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
                  {index < creatorSteps.length - 1 && (
                    <div className="absolute left-8 mt-20 w-0.5 h-8 bg-gradient-to-b from-accent-500 to-primary-600"></div>
                  )}
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="accent" to="/how-it-works" className="group">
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
              {brandSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      {index + 1}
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
                  {index < brandSteps.length - 1 && (
                    <div className="absolute left-8 mt-20 w-0.5 h-8 bg-gradient-to-b from-primary-500 to-accent-600"></div>
                  )}
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="primary" to="/how-it-works" className="group">
                Learn More (Brands)
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;