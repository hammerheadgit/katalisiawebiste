import React from 'react';
import { TrendingUp, Users, DollarSign, Target, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';

const CaseStudiesPage = () => {
  const caseStudies = [
    {
      title: "300% Growth in Q3",
      subtitle: "Gaming Creator Breakthrough",
      creator: "@GamingGuru",
      followers: "1.2M Followers",
      avatar: "https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400",
      challenge: "Struggling to monetize gaming content despite high engagement. Limited brand partnerships and unclear growth strategy.",
      solution: "Implemented Katalisia's AI recommendations for content optimization and leveraged smart brand matching for gaming-focused partnerships.",
      results: [
        { metric: "Follower Growth", value: "300%", icon: <Users className="w-5 h-5" /> },
        { metric: "Monthly Earnings", value: "₹2.5L", icon: <DollarSign className="w-5 h-5" /> },
        { metric: "Brand Partnerships", value: "12", icon: <Target className="w-5 h-5" /> },
        { metric: "Engagement Rate", value: "+85%", icon: <TrendingUp className="w-5 h-5" /> }
      ],
      quote: "Katalisia's AI insights completely transformed my content strategy. I went from struggling to monetize to earning consistently with brands that actually align with my audience.",
      image: "https://images.pexels.com/photos/3943716/pexels-photo-3943716.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Creator Success"
    },
    {
      title: "5x Campaign ROI",
      subtitle: "Tech Brand Marketing Success",
      brand: "TechFlow Solutions",
      industry: "Technology",
      logo: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400",
      challenge: "Previous influencer campaigns had poor ROI due to mismatched creators and lack of performance transparency.",
      solution: "Used Katalisia's AI-powered creator shortlisting and real-time campaign analytics to optimize targeting and measure true impact.",
      results: [
        { metric: "Campaign ROI", value: "5x", icon: <TrendingUp className="w-5 h-5" /> },
        { metric: "Conversion Rate", value: "12.5%", icon: <Target className="w-5 h-5" /> },
        { metric: "Cost per Acquisition", value: "-60%", icon: <DollarSign className="w-5 h-5" /> },
        { metric: "Brand Awareness", value: "+200%", icon: <Users className="w-5 h-5" /> }
      ],
      quote: "Katalisia's intelligent matching saved us months of manual research. The transparency in analytics and guaranteed ROI gave us confidence to scale our influencer marketing.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Brand Success"
    },
    {
      title: "From Zero to ₹5L Monthly",
      subtitle: "Lifestyle Creator Journey",
      creator: "@LifestyleLuna",
      followers: "800K Followers",
      avatar: "https://images.pexels.com/photos/1587009/pexels-photo-1587009.jpeg?auto=compress&cs=tinysrgb&w=400",
      challenge: "New creator with growing audience but no monetization strategy. Difficulty finding relevant brand partnerships in lifestyle niche.",
      solution: "Leveraged Katalisia's growth recommendations and exclusive brand network to build sustainable income streams.",
      results: [
        { metric: "Monthly Revenue", value: "₹5L", icon: <DollarSign className="w-5 h-5" /> },
        { metric: "Brand Deals", value: "25", icon: <Target className="w-5 h-5" /> },
        { metric: "Audience Growth", value: "400%", icon: <Users className="w-5 h-5" /> },
        { metric: "Engagement Quality", value: "+150%", icon: <TrendingUp className="w-5 h-5" /> }
      ],
      quote: "I went from zero brand partnerships to earning ₹5L monthly in just 6 months. Katalisia's AI helped me understand my audience better and connect with perfect brand matches.",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Creator Success"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Real Results.
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Real Impact.
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See how Katalisia's intelligent platform has helped creators and brands achieve their goals and drive measurable ROI across various social media platforms.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {caseStudies.map((study, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}>
                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="mb-6">
                    <div className="flex items-center mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        study.category === 'Creator Success' 
                          ? 'bg-accent-500/20 text-accent-400' 
                          : 'bg-primary-500/20 text-primary-400'
                      }`}>
                        {study.category}
                      </span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{study.title}</h2>
                    <p className="text-xl text-gray-400 mb-6">{study.subtitle}</p>

                    {/* Profile Info */}
                    <div className="flex items-center mb-8">
                      {study.avatar ? (
                        <>
                          <img
                            src={study.avatar}
                            alt={study.creator}
                            className="w-16 h-16 rounded-full object-cover border-2 border-accent-500 mr-4"
                          />
                          <div>
                            <div className="text-lg font-semibold text-white">{study.creator}</div>
                            <div className="text-accent-400">{study.followers}</div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mr-4">
                            <img
                              src={study.logo}
                              alt={study.brand}
                              className="w-12 h-12 object-contain"
                            />
                          </div>
                          <div>
                            <div className="text-lg font-semibold text-white">{study.brand}</div>
                            <div className="text-primary-400">{study.industry}</div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="space-y-6 mb-8">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Challenge</h3>
                      <p className="text-gray-300">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Solution</h3>
                      <p className="text-gray-300">{study.solution}</p>
                    </div>
                  </div>

                  {/* Results Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {study.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="bg-secondary-800/50 rounded-lg p-4 border border-secondary-700">
                        <div className="flex items-center mb-2">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                            study.category === 'Creator Success' 
                              ? 'bg-accent-500/20 text-accent-400' 
                              : 'bg-primary-500/20 text-primary-400'
                          }`}>
                            {result.icon}
                          </div>
                          <div className="text-2xl font-bold text-white">{result.value}</div>
                        </div>
                        <div className="text-sm text-gray-400">{result.metric}</div>
                      </div>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="border-l-4 border-accent-500 pl-6 italic text-gray-300 mb-8">
                    "{study.quote}"
                  </blockquote>
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="relative">
                    <div className={`absolute inset-0 ${
                      study.category === 'Creator Success' 
                        ? 'bg-gradient-to-r from-accent-500/20 to-primary-500/20' 
                        : 'bg-gradient-to-r from-primary-500/20 to-accent-500/20'
                    } rounded-2xl transform rotate-3`}></div>
                    <div className="relative bg-secondary-800 rounded-2xl p-6 border border-secondary-700">
                      <img
                        src={study.image}
                        alt={study.title}
                        className="w-full h-80 object-cover rounded-lg"
                      />
                      <div className={`absolute top-8 right-8 ${
                        study.category === 'Creator Success' ? 'bg-accent-500' : 'bg-primary-600'
                      } text-white px-4 py-2 rounded-full text-sm font-medium`}>
                        Success Story
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                Platform-Wide Impact
              </span>
            </h2>
            <p className="text-xl text-gray-400">
              The collective success of our creator and brand community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: "10,000+", label: "Active Creators", icon: <Users className="w-8 h-8" /> },
              { value: "₹50Cr+", label: "Creator Earnings", icon: <DollarSign className="w-8 h-8" /> },
              { value: "500+", label: "Brand Partners", icon: <Target className="w-8 h-8" /> },
              { value: "95%", label: "Success Rate", icon: <TrendingUp className="w-8 h-8" /> }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-600 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-secondary-950 to-primary-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Ready to Write Your
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Success Story?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Join thousands of creators and brands who are already achieving remarkable results with Katalisia's AI-powered platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" to="/signup" className="group">
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" to="/contact">
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;