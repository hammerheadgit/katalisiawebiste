import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Linkedin, Twitter, Facebook, Mail } from 'lucide-react';
import Logo from '../ui/Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-900 border-t border-accent-400/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Mission - Optimized Layout */}
          <div className="lg:col-span-1">
            {/* Logo Container with Optimized Spacing */}
            <div className="mb-6">
              <Link to="/" className="inline-block">
                <div className="p-4"> {/* 16px padding around logo */}
                  <Logo size="footer" />
                </div>
              </Link>
            </div>
            
            {/* Mission Statement */}
            <div className="mb-6">
              <p className="text-white/70 text-sm leading-relaxed">
                Katalisia: AI-powered growth for creators & intelligent campaigns for brands across social media.
              </p>
            </div>
            
            {/* Newsletter Signup */}
            <div className="mb-6">
              <h4 className="text-white font-semibold mb-3">Stay Updated</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-secondary-800 border border-secondary-700 rounded-l-lg text-white placeholder-white/50 focus:outline-none focus:border-accent-400 focus:shadow-neon text-sm"
                />
                <button className="bg-accent-400 hover:bg-accent-500 px-4 py-2 rounded-r-lg transition-all duration-300 hover:shadow-neon group">
                  <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white/70 hover:text-accent-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] text-sm">Home</Link></li>
              <li><Link to="/how-it-works" className="text-white/70 hover:text-accent-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] text-sm">How It Works</Link></li>
              <li><Link to="/features" className="text-white/70 hover:text-accent-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] text-sm">Features</Link></li>
              <li><Link to="/pricing" className="text-white/70 hover:text-accent-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] text-sm">Pricing</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link to="/blog" className="text-white/70 hover:text-accent-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] text-sm">Blog</Link></li>
              <li><Link to="/case-studies" className="text-white/70 hover:text-accent-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] text-sm">Case Studies</Link></li>
              <li><Link to="/about" className="text-white/70 hover:text-accent-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] text-sm">About Us</Link></li>
              <li><Link to="/contact" className="text-white/70 hover:text-accent-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)] text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Connect & Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a 
                href="https://www.instagram.com/katalisia_official/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-neon-purple transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(107,72,255,0.6)]"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/katalisia/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-accent-400 transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]"
                aria-label="Connect with us on LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/70 hover:text-accent-400 transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/70 hover:text-neon-purple transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(107,72,255,0.6)]">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-2">
              <p className="text-white/70 text-sm">support@katalisia.com</p>
              <p className="text-white/70 text-sm">sales@katalisia.com</p>
            </div>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="border-t border-accent-400/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-wrap justify-center md:justify-start space-x-6 mb-4 md:mb-0">
              <Link to="/privacy" className="text-white/70 hover:text-accent-400 text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-white/70 hover:text-accent-400 text-sm transition-colors">Terms of Service</Link>
              <Link to="/refund" className="text-white/70 hover:text-accent-400 text-sm transition-colors">Refund Policy</Link>
              <Link to="/about" className="text-white/70 hover:text-accent-400 text-sm transition-colors">About Us</Link>
              <Link to="/contact" className="text-white/70 hover:text-accent-400 text-sm transition-colors">Contact Us</Link>
            </div>
            <p className="text-white/70 text-sm text-center md:text-right">
              © {currentYear} Katalisia. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;