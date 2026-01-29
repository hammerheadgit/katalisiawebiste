import React from 'react';
import { BarChart3, Users, DollarSign, Eye, Target, TrendingUp, Zap, Shield } from 'lucide-react';
import Button from '../components/ui/Button';

const FeaturesPage = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Powerful Features to
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Propel Your Success
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Katalisia offers a comprehensive, AI-powered suite of tools designed for creators and brands to achieve unprecedented growth and measurable ROI across all social media platforms.
          </p>
        </div>
      </section>

      {/* Analytics & AI Insights */}
      <section id="analytics" className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                Unrivaled Audience Insights & AI-Driven Growth
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Go beyond basic numbers. Our AI-first platform helps you understand who's watching, what they love, and how to keep them engaged, with actionable recommendations across your connected social profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: <Eye className="w-6 h-6" />,
                title: "Real-time Performance Metrics",
                description: "Track views, watch time, subscribers/followers, engagement metrics across all your social content."
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "Deep Audience Demographics",
                description: "Understand your audience's age, gender, geographic location, and follower/subscriber status."
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "Content Performance Breakdown",
                description: "Identify top-performing posts/videos, analyze audience retention, and understand traffic sources."
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Intelligent Content Recommendations",
                description: "Get AI-generated suggestions for optimal posting times, content topics, and engagement strategies."
              },
              {
                icon: <Target className="w-6 h-6" />,
                title: "Customizable Dashboards",
                description: "Tailor your view to focus on the metrics that matter most to your growth goals."
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Engagement Scorer",
                description: "Identifies fake vs. engaging views/interactions using watch time, CTR, and behavioral signals."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-secondary-800/50 rounded-xl p-6 border border-secondary-700 hover:border-accent-500/50 transition-all duration-300">
                <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center text-accent-400 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button variant="accent" size="lg" to="/signup">
              See Analytics in Action
            </Button>
          </div>
        </div>
      </section>

      {/* Campaign & Collaboration */}
      <section id="campaigns" className="py-24 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-600 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                Seamless, AI-Powered Brand Collaborations
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              From intelligent discovery to real-time performance tracking, manage all your brand partnerships effortlessly and with guaranteed ROI across diverse social media campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Campaign Management"
                className="w-full h-64 object-cover rounded-xl"
              />
            </div>
            <div className="space-y-6">
              {[
                {
                  title: "Smart Matchmaking Algorithm",
                  description: "Our Propensity Engine predicts creator suitability based on niche, past ROI, and audience fit, ensuring the perfect match for your campaign."
                },
                {
                  title: "Creator Shortlisting",
                  description: "Intelligently vet and select from a curated list of creators, with psycho-behavioral analysis to predict content tone and style."
                },
                {
                  title: "Campaign Brief Management",
                  description: "Centralize all campaign details, objectives, and content requirements for multi-platform campaigns."
                }
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-3"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Button variant="primary" size="lg" to="/signup">
              Explore Campaign Features
            </Button>
          </div>
        </div>
      </section>

      {/* Monetization */}
      <section id="monetization" className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-6">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                Diversify & Maximize Your Revenue Streams
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Unlock new income opportunities beyond traditional platform earnings, with full transparency and simplified earnings management for all your social media presence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-8">
              {[
                {
                  icon: <Target className="w-6 h-6" />,
                  title: "Access to Exclusive Campaigns",
                  description: "Discover a pipeline of brand sponsorship opportunities tailored to your content across various social media platforms."
                },
                {
                  icon: <Zap className="w-6 h-6" />,
                  title: "Direct Deal Facilitation",
                  description: "Streamline negotiations and agreements for direct partnerships, simplifying multi-platform deals."
                },
                {
                  icon: <BarChart3 className="w-6 h-6" />,
                  title: "Earnings Tracker",
                  description: "Monitor your earnings from all collaborations in real-time, providing a comprehensive view of your income."
                }
              ].map((feature, index) => (
                <div key={index} className="bg-secondary-800/50 rounded-xl p-6 border border-secondary-700 hover:border-accent-500/50 transition-all duration-300">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center text-accent-400 mr-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  </div>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              ))}
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Monetization Dashboard"
                className="w-full h-80 object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="text-center">
            <Button variant="accent" size="lg" to="/signup">
              Unlock Monetization Potential
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-b from-secondary-950 to-primary-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Ready to Transform Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Social Media Success?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Start your free trial today and experience the power of AI-driven growth and intelligent brand collaborations.
          </p>
          <Button variant="accent" size="lg" to="/signup">
            Start Your Free Trial
          </Button>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;