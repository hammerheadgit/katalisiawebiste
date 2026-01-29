import React from 'react';
import { ArrowRight, Play, TrendingUp, Users, Sparkles, Check, Zap, DollarSign } from 'lucide-react';
import Button from '../ui/Button';

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-pattern">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-neon-purple/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-accent-400/20 rounded-full blur-xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent-400/30 rounded-full blur-lg animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-neon-purple/25 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-8 animate-fade-in-up">
            <div className="inline-flex items-center bg-secondary-800/50 backdrop-blur-sm border border-accent-400/30 rounded-full px-6 py-3 text-sm font-medium text-white/90 shadow-neon">
              <Check className="w-4 h-4 text-green-400 mr-2" />
              <span className="text-green-400">Used by 10,000+ creators</span>
              <span className="mx-2 text-white/50">|</span>
              <Zap className="w-4 h-4 text-accent-400 mr-2" />
              <span className="text-accent-400">Powered by AI</span>
              <span className="mx-2 text-white/50">|</span>
              <DollarSign className="w-4 h-4 text-neon-purple mr-2" />
              <span className="text-neon-purple">Monetization Made Simple</span>
            </div>
          </div>

          {/* Main Headline */}
          <div className="mb-6 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold">
              <span className="bg-gradient-to-r from-white via-white to-accent-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Turn your content into revenue.
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
                Automatically.
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in-up font-medium" style={{animationDelay: '0.2s'}}>
            AI-powered platform for creators to <span className="text-accent-400 font-semibold">grow smarter & monetize faster</span> — while brands discover the <span className="text-neon-purple font-semibold">perfect voice for their message.</span>
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <Button variant="neon" size="lg" to="/signup" className="group min-w-[220px]">
              Start Free as a Creator
              <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" to="/signup" className="group min-w-[220px]">
              Run a Campaign as a Brand
              <Users className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
          </div>

          {/* Visual Elements with Enhanced Micro-copy */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:shadow-neon group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mb-6 mx-auto shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">AI-Powered Analytics</h3>
              <p className="text-accent-400 text-sm font-medium mb-2">See what works. Fix what doesn't.</p>
              <p className="text-white/70 leading-relaxed text-sm">Deep insights and intelligent recommendations for exponential growth</p>
            </div>

            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-neon-purple/30 hover:border-neon-purple/60 transition-all duration-300 hover:shadow-purple-neon group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center mb-6 mx-auto shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Smart Matching</h3>
              <p className="text-neon-purple text-sm font-medium mb-2">We connect creators with high-fit brands.</p>
              <p className="text-white/70 leading-relaxed text-sm">Intelligent creator-brand pairing for maximum campaign ROI</p>
            </div>

            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/60 transition-all duration-300 hover:shadow-neon group hover:scale-105">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mb-6 mx-auto shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                <Play className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Seamless Campaigns</h3>
              <p className="text-accent-400 text-sm font-medium mb-2">From invite to payout, in one smooth flow.</p>
              <p className="text-white/70 leading-relaxed text-sm">End-to-end campaign management with real-time performance tracking</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent-400 rounded-full flex justify-center shadow-neon">
          <div className="w-1 h-3 bg-accent-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;