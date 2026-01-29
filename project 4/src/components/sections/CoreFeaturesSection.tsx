import React from 'react';
import { BarChart3, Users, DollarSign, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

const CoreFeaturesSection = () => {
  const features = [
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Intelligent Analytics",
      subtitle: "Know Your Audience. Optimize Your Content. Get AI-driven insights.",
      description: "Access real-time performance metrics, deep audience demographics, and AI-generated recommendations for optimal growth across all your social platforms.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
      cta: "Explore Analytics",
      gradient: "from-accent-500 to-primary-600"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Seamless Campaign Tools",
      subtitle: "Connect with Brands. Manage AI-matched Campaigns with Ease.",
      description: "Our smart matchmaking algorithm connects you with relevant brands through intelligent discovery, streamlined workflows, and integrated communication tools.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      cta: "See Campaign Tools",
      gradient: "from-primary-500 to-accent-600"
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Smart Monetization",
      subtitle: "Beyond Traditional Earnings. Unlock Exclusive Campaigns & Track Earnings.",
      description: "Diversify your revenue streams with exclusive brand partnerships, direct deals, and performance-based earnings tracking across all your social media platforms.",
      image: "https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=800",
      cta: "Discover Monetization",
      gradient: "from-accent-500 to-primary-600"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-secondary-950 to-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Your All-in-One Growth Engine,
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Powered by AI
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From intelligent analytics to powerful campaign tools, everything you need to scale your social media presence and brand partnerships.
          </p>
        </div>

        <div className="space-y-24">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 text-white`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-lg text-accent-400 font-medium mb-4">{feature.subtitle}</p>
                  <p className="text-gray-300 leading-relaxed mb-8">{feature.description}</p>
                </div>
                <Button variant="accent" className="group">
                  {feature.cta}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-500/20 to-primary-500/20 rounded-2xl transform rotate-3"></div>
                  <div className="relative bg-secondary-800 rounded-2xl p-6 border border-secondary-700 hover:border-accent-500/50 transition-all duration-300">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-64 object-cover rounded-lg mb-4"
                    />
                    <div className="space-y-3">
                      <div className="h-4 bg-gradient-to-r from-accent-500 to-primary-500 rounded-full w-3/4"></div>
                      <div className="h-3 bg-secondary-600 rounded-full w-1/2"></div>
                      <div className="h-3 bg-secondary-600 rounded-full w-2/3"></div>
                    </div>
                    <div className="absolute top-8 right-8 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Dashboard Snapshot
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreFeaturesSection;