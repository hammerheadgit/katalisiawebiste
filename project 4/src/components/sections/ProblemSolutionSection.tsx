import React from 'react';
import { AlertCircle, CheckCircle, TrendingDown, Target, DollarSign, BarChart3, Users, Zap } from 'lucide-react';

const ProblemSolutionSection = () => {
  const creatorProblems = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      problem: "No easy access to monetization beyond traditional platform earnings",
      solution: "Streamlined workflow with diverse revenue streams and exclusive brand partnerships"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      problem: "No clarity on what's working or how to grow (fragmented analytics)",
      solution: "Deep insights with AI-powered recommendations across all your platforms"
    },
    {
      icon: <Users className="w-6 h-6" />,
      problem: "No consistent pipeline of brand collaborations",
      solution: "Real connections with intelligent brand matching and ongoing opportunities"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      problem: "No AI-based growth suggestions",
      solution: "AI-powered recommendations for content, timing, and audience engagement"
    }
  ];

  const brandProblems = [
    {
      icon: <Target className="w-6 h-6" />,
      problem: "No intelligent way to shortlist the right creators (manual effort)",
      solution: "AI-driven matching with psycho-behavioral analysis and performance prediction"
    },
    {
      icon: <Users className="w-6 h-6" />,
      problem: "No standardization of campaign execution (inefficiency)",
      solution: "Standardized workflows with integrated communication and approval systems"
    },
    {
      icon: <TrendingDown className="w-6 h-6" />,
      problem: "Low ROI and lack of transparent performance metrics",
      solution: "Transparent reporting with real-time analytics and ROI validation"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      problem: "Difficulty measuring true impact across influencer campaigns",
      solution: "Performance tracking with comprehensive metrics and impact analysis"
    }
  ];

  return (
    <section className="py-24 bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Tired of Guesswork?
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Unlock Data-Driven Decisions.
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Katalisia solves the core challenges faced by creators seeking sustainable income and brands striving for measurable influencer marketing ROI across social platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* For Creators */}
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">For Creators</h3>
              <p className="text-gray-400">Overcome the barriers to sustainable creator success</p>
            </div>
            
            <div className="space-y-6">
              {creatorProblems.map((item, index) => (
                <div key={index} className="bg-secondary-800/50 rounded-xl p-6 border border-secondary-700 hover:border-accent-500/50 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400 mb-4">
                        {item.icon}
                      </div>
                      <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center text-green-400">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="mb-4">
                        <div className="flex items-center mb-2">
                          <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                          <span className="text-sm text-red-400 font-medium">Problem</span>
                        </div>
                        <p className="text-gray-300 text-sm">{item.problem}</p>
                      </div>
                      <div>
                        <div className="flex items-center mb-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                          <span className="text-sm text-green-400 font-medium">Katalisia's Solution</span>
                        </div>
                        <p className="text-gray-300 text-sm">{item.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For Brands */}
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">For Brands</h3>
              <p className="text-gray-400">Transform your influencer marketing strategy</p>
            </div>
            
            <div className="space-y-6">
              {brandProblems.map((item, index) => (
                <div key={index} className="bg-secondary-800/50 rounded-xl p-6 border border-secondary-700 hover:border-primary-500/50 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center text-red-400 mb-4">
                        {item.icon}
                      </div>
                      <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center text-green-400">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="mb-4">
                        <div className="flex items-center mb-2">
                          <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                          <span className="text-sm text-red-400 font-medium">Problem</span>
                        </div>
                        <p className="text-gray-300 text-sm">{item.problem}</p>
                      </div>
                      <div>
                        <div className="flex items-center mb-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                          <span className="text-sm text-green-400 font-medium">Katalisia's Solution</span>
                        </div>
                        <p className="text-gray-300 text-sm">{item.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;