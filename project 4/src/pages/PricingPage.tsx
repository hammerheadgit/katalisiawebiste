import React, { useState } from 'react';
import { Check, X, Star, Zap, Crown, ArrowRight, Sparkles, TrendingUp, Users, DollarSign, Shield, Globe, Award } from 'lucide-react';
import Button from '../components/ui/Button';

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annually'>('monthly');

  const creatorPlans = [
    {
      name: "Free",
      price: { monthly: 0, annually: 0 },
      description: "Perfect for getting started",
      icon: <Star className="w-6 h-6" />,
      features: [
        "Basic analytics dashboard",
        "Connect up to 2 social profiles",
        "Monthly growth insights",
        "Community support",
        "Basic campaign opportunities"
      ],
      limitations: [
        "Limited AI recommendations",
        "No direct brand matching",
        "Standard support only"
      ],
      cta: "Get Started Free",
      popular: false,
      gradient: "from-secondary-600 to-secondary-700"
    },
    {
      name: "Growth Plan",
      price: { monthly: 2000, annually: 20000 },
      description: "Built for creators ready to scale",
      icon: <Zap className="w-6 h-6" />,
      features: [
        "Full AI suite with advanced insights",
        "Unlimited social profile connections",
        "Real-time performance analytics",
        "AI-powered content recommendations",
        "Unlimited campaign invites",
        "Direct brand messaging",
        "Priority support",
        "Performance-based earnings tracking",
        "Custom dashboard widgets"
      ],
      limitations: [],
      cta: "Start Growing",
      popular: true,
      gradient: "from-accent-400 to-neon-purple"
    }
  ];

  const brandPlans = [
    {
      name: "Campaign Starter",
      price: "₹5,000",
      description: "Ideal for small to mid-size teams",
      icon: <Crown className="w-6 h-6" />,
      features: [
        "AI-powered creator matching",
        "Campaign management dashboard",
        "Real-time performance tracking",
        "Direct creator communication",
        "Standard analytics reports",
        "Up to 5 active campaigns",
        "Email support",
        "Campaign templates"
      ],
      gradient: "from-neon-purple to-primary-600"
    },
    {
      name: "Enterprise",
      price: "Custom pricing",
      description: "For scaling marketing operations",
      icon: <Crown className="w-6 h-6" />,
      features: [
        "White-label solution available",
        "Advanced analytics & insights",
        "Dedicated account manager",
        "Custom integrations",
        "Bulk creator management",
        "Unlimited campaigns",
        "Priority support & onboarding",
        "Custom reporting",
        "API access"
      ],
      gradient: "from-primary-600 to-accent-400"
    }
  ];

  const faqs = [
    {
      question: "Can I switch plans anytime?",
      answer: "Yes. You can upgrade or downgrade your plan anytime from the dashboard. Changes will be reflected in your next billing cycle, and we'll prorate any differences."
    },
    {
      question: "Do you charge brands a setup fee?",
      answer: "No. Your plan covers full campaign setup. Just choose your ad budget and start. We believe in transparent pricing with no hidden costs."
    },
    {
      question: "What payment methods are supported?",
      answer: "We accept all major credit/debit cards, UPI, and bank transfers for Indian customers. International payments are supported via Stripe."
    },
    {
      question: "Do creators get paid directly?",
      answer: "Yes. Earnings are tracked transparently and creators are paid directly based on campaign agreement. Payments are processed within 7 business days after content approval."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 7-day money-back guarantee for creator subscriptions. For brand campaigns, we have an ROI guarantee system - if targets aren't met, partial refunds may apply."
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-accent-400 mr-3 animate-pulse" />
            <span className="text-accent-400 font-semibold text-lg">Flexible Pricing</span>
            <Sparkles className="w-8 h-8 text-accent-400 ml-3 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
              Plans for Every
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
              Stage of Growth
            </span>
          </h1>
          <p className="text-xl text-white/90 max-w-4xl mx-auto mb-12 font-medium drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            Katalisia offers powerful, scalable solutions for creators and brands. Choose the perfect plan to grow smarter, earn faster, and measure every campaign with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button variant="neon" size="lg" to="/signup" className="group">
              Start Free
              <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" to="/contact" className="group">
              Book a Demo
              <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* For Creators */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                For Creators
              </span>
            </h2>
            <p className="text-xl text-white/80 mb-8">Choose the plan that fits your growth stage</p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-white/60'}`}>Monthly</span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annually' : 'monthly')}
                className={`relative w-16 h-8 rounded-full transition-colors ${
                  billingCycle === 'annually' ? 'bg-accent-400' : 'bg-secondary-700'
                }`}
              >
                <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  billingCycle === 'annually' ? 'translate-x-8' : 'translate-x-1'
                }`}></div>
              </button>
              <span className={`font-medium ${billingCycle === 'annually' ? 'text-white' : 'text-white/60'}`}>
                Annually <span className="text-accent-400 text-sm font-semibold">(Save 17%)</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {creatorPlans.map((plan, index) => (
              <div key={index} className={`relative bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border-2 transition-all duration-300 hover:shadow-xl ${
                plan.popular 
                  ? 'border-accent-400 shadow-lg shadow-accent-400/20 scale-105' 
                  : 'border-secondary-700 hover:border-secondary-600'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-accent-400 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-neon">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`w-20 h-20 bg-gradient-to-br ${plan.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-neon`}>
                    {plan.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/70 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-white">
                      {plan.price.monthly === 0 
                        ? 'Free' 
                        : formatPrice(billingCycle === 'monthly' ? plan.price.monthly : plan.price.annually)
                      }
                    </span>
                    {plan.price.monthly > 0 && (
                      <span className="text-white/60 text-lg">
                        /{billingCycle === 'monthly' ? 'month' : 'year'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-accent-400 flex-shrink-0" />
                      <span className="text-white/80">{feature}</span>
                    </div>
                  ))}
                  {plan.limitations.map((limitation, limitationIndex) => (
                    <div key={limitationIndex} className="flex items-center space-x-3">
                      <X className="w-5 h-5 text-red-400 flex-shrink-0" />
                      <span className="text-white/60">{limitation}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant={plan.popular ? 'neon' : 'outline'}
                  size="lg"
                  to="/signup"
                  className="w-full group"
                >
                  {plan.cta}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            ))}
          </div>

          {/* Tooltip */}
          <div className="text-center mt-8">
            <p className="text-white/60 text-sm">
              💬 Switch between plans anytime. No lock-ins. Smart growth at your pace.
            </p>
          </div>
        </div>
      </section>

      {/* For Brands & Agencies */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-neon-purple to-accent-400 bg-clip-text text-transparent">
                For Brands & Agencies
              </span>
            </h2>
            <p className="text-xl text-white/80">Flexible solutions for every campaign size</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {brandPlans.map((plan, index) => (
              <div key={index} className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:shadow-purple-neon hover:scale-105">
                <div className="text-center mb-8">
                  <div className={`w-20 h-20 bg-gradient-to-br ${plan.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-purple-neon`}>
                    <span className="text-white">{plan.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/70 mb-6">{plan.description}</p>
                  <div className="text-4xl font-bold text-white">{plan.price}</div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-neon-purple flex-shrink-0" />
                      <span className="text-white/80">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant={index === 1 ? 'primary' : 'outline'}
                  size="lg"
                  to={index === 1 ? "/contact" : "/signup"}
                  className="w-full group"
                >
                  {index === 1 ? 'Contact Sales' : 'Get Started'}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Frequently Asked Questions
              </span>
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-secondary-800/50 backdrop-blur-sm rounded-xl p-6 border border-secondary-700 hover:border-accent-400/50 transition-all duration-300">
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-white/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-4 shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">7-Day Guarantee</h3>
              <p className="text-white/70 text-sm">Money-back guarantee for creator plans</p>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Global Support</h3>
              <p className="text-white/70 text-sm">24/7 support across all time zones</p>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-4 shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">No Hidden Fees</h3>
              <p className="text-white/70 text-sm">Transparent pricing with no surprises</p>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">ROI Guarantee</h3>
              <p className="text-white/70 text-sm">Performance guarantees for brand campaigns</p>
            </div>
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
                Ready to Get Started?
              </span>
            </h2>
            <p className="text-xl text-white/70 mb-12">
              Join thousands of creators and brands already growing with Katalisia's AI-powered platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="neon" size="lg" to="/signup" className="group">
                Start Free Trial
                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" to="/contact" className="group">
                Contact Sales
                <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;