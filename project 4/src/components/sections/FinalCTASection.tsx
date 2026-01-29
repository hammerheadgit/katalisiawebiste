import React from 'react';
import { TrendingUp, Users, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

const FinalCTASection = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-secondary-950 to-primary-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Ready to Grow Your Influence
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              with AI?
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Join the future of data-driven creator success and intelligent brand collaboration.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button variant="accent" size="lg" to="/signup" className="group animate-pulse-glow">
              Get Started Today
              <TrendingUp className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" to="/contact" className="group">
              Request a Demo (For Brands)
              <Users className="ml-2 w-6 h-6 group-hover:scale-110 transition-transform" />
            </Button>
          </div>

          {/* Visual Element */}
          <div className="relative max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-accent-500/20 to-primary-500/20 rounded-2xl p-8 border border-accent-500/30">
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-accent-400 mb-2">98%</div>
                  <div className="text-gray-400 text-sm">Creator Success Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary-400 mb-2">5x</div>
                  <div className="text-gray-400 text-sm">Average ROI Increase</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent-400 mb-2">24/7</div>
                  <div className="text-gray-400 text-sm">AI-Powered Insights</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;