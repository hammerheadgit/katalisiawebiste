import React, { useState } from 'react';
import { Shield, Eye, Lock, Globe, Users, Database, Mail, Phone, MapPin, ChevronDown, ChevronRight, CheckCircle, AlertTriangle, Download, ExternalLink, Calendar, Clock, Sparkles, ArrowRight, FileText, Heart, Brain, Zap } from 'lucide-react';
import Button from '../components/ui/Button';

const PrivacyPolicyPage = () => {
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', newsletterEmail);
    alert('Successfully subscribed to privacy updates!');
    setNewsletterEmail('');
  };

  const privacySections = [
    {
      title: "What Information We Collect",
      icon: <Database className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
              <Users className="w-5 h-5 text-accent-400 mr-2" />
              A. Personal Information You Provide
            </h4>
            <ul className="space-y-2 text-white/80 ml-7">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Full name, email, contact details
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Login credentials (OAuth-based)
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Social media account info (via platform OAuth)
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Billing/payment information
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Channel performance & analytics data
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Campaign-related brand/creator metadata
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
              <Globe className="w-5 h-5 text-neon-purple mr-2" />
              B. From Integrated Platforms (YouTube, Instagram, etc.)
            </h4>
            <ul className="space-y-2 text-white/80 ml-7">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Channel & video-level data (views, engagement)
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Monetization status, channel membership
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                These power our analytics, insights, and matchmaking engine
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
              <Eye className="w-5 h-5 text-accent-400 mr-2" />
              C. Technical Information
            </h4>
            <ul className="space-y-2 text-white/80 ml-7">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Device type, browser, IP address, session data
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Usage statistics (clicks, duration, navigation patterns)
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
                Cookies for personalization & performance optimization
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "How We Use Your Information",
      icon: <Brain className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <p className="text-white/80 leading-relaxed">
            We use your data to provide and improve our AI-powered platform. Specifically, we use it to:
          </p>
          <ul className="space-y-3 text-white/80">
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
              Power creator-brand matchmaking with intelligent algorithms
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
              Improve campaign recommendations and performance predictions
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
              Personalize your dashboard and analytics experience
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
              Share key metrics & reports with relevant stakeholders
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
              Communicate platform updates and opportunities (no spam)
            </li>
            <li className="flex items-start">
              <Zap className="w-5 h-5 text-accent-400 mr-3 mt-1 flex-shrink-0" />
              Detect abuse, fraud, and ensure platform security
            </li>
          </ul>
        </div>
      )
    },
    {
      title: "Sharing Your Information",
      icon: <Users className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Shield className="w-5 h-5 text-green-400 mr-2" />
              <span className="font-semibold text-green-400">We don't sell your information.</span>
            </div>
            <p className="text-white/80 text-sm">Your data is never sold to third parties for marketing or advertising purposes.</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-3">We may share your information:</h4>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>With your explicit consent</strong> - When you approve specific data sharing for campaigns or partnerships
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>With selected partners for campaign delivery</strong> - Only upon your approval and for specific collaborations
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>With 3rd-party tools</strong> - Services like Stripe for payments, under strict NDAs and security agreements
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <strong>To comply with legal obligations</strong> - When required by law, court orders, or regulatory requirements
                </div>
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Data Storage & Protection",
      icon: <Lock className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-secondary-700/50 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2 flex items-center">
                <Shield className="w-5 h-5 text-accent-400 mr-2" />
                Encryption
              </h4>
              <p className="text-white/80 text-sm">Industry-standard encryption for data in transit and at rest</p>
            </div>
            <div className="bg-secondary-700/50 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2 flex items-center">
                <Lock className="w-5 h-5 text-neon-purple mr-2" />
                Access Control
              </h4>
              <p className="text-white/80 text-sm">Secure access layers with role-based permissions</p>
            </div>
            <div className="bg-secondary-700/50 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2 flex items-center">
                <Database className="w-5 h-5 text-accent-400 mr-2" />
                Secure Hosting
              </h4>
              <p className="text-white/80 text-sm">Data hosted in secure, restricted cloud environments</p>
            </div>
            <div className="bg-secondary-700/50 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2 flex items-center">
                <Eye className="w-5 h-5 text-neon-purple mr-2" />
                OAuth Security
              </h4>
              <p className="text-white/80 text-sm">OAuth credentials are never stored on our servers</p>
            </div>
          </div>
          
          <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
            <p className="text-white/80">
              <strong>Data Deletion:</strong> You may request deletion of your data anytime by contacting{' '}
              <a href="mailto:support@katalisia.com" className="text-accent-400 hover:text-accent-300 transition-colors">
                support@katalisia.com
              </a>
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Use of Cookies",
      icon: <Globe className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <p className="text-white/80 leading-relaxed">
            Cookies help us provide a better experience by:
          </p>
          <ul className="space-y-3 text-white/80">
            <li className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
              Remembering your preferences and settings
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
              Improving dashboard experience and performance
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
              Analyzing usage patterns anonymously for platform improvements
            </li>
          </ul>
          <div className="bg-secondary-700/50 rounded-lg p-4">
            <p className="text-white/80 text-sm">
              <strong>Cookie Control:</strong> Users can disable cookies via browser settings. Note that some features may not work properly without cookies.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Children's Privacy",
      icon: <Heart className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <AlertTriangle className="w-5 h-5 text-red-400 mr-2" />
              <span className="font-semibold text-red-400">Age Restriction</span>
            </div>
            <p className="text-white/80">
              Katalisia is intended for users 18 years and older. We do not knowingly collect personal information from children under 18.
            </p>
          </div>
          <p className="text-white/80">
            If we become aware that we have collected personal information from a child under 18, we will take steps to delete such information promptly.
          </p>
        </div>
      )
    },
    {
      title: "International Users",
      icon: <Globe className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <p className="text-white/80 leading-relaxed">
            If you access Katalisia from outside India, your data is handled under Indian privacy laws with GDPR-like best practices including:
          </p>
          <ul className="space-y-2 text-white/80">
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
              Right to access your personal data
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
              Right to rectification of inaccurate data
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
              Right to erasure (right to be forgotten)
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
              Right to data portability
            </li>
          </ul>
        </div>
      )
    },
    {
      title: "Your Rights",
      icon: <Shield className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <p className="text-white/80 leading-relaxed">
            You have complete control over your data. You can:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">Access & Correct</h4>
              <p className="text-white/80 text-sm">View and update your personal information anytime</p>
            </div>
            <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">Revoke Access</h4>
              <p className="text-white/80 text-sm">Disconnect social media accounts from your dashboard</p>
            </div>
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">Delete Account</h4>
              <p className="text-white/80 text-sm">Permanently remove your account and associated data</p>
            </div>
            <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2">Data Export</h4>
              <p className="text-white/80 text-sm">Download your data in a portable format</p>
            </div>
          </div>
          
          <div className="bg-secondary-700/50 rounded-lg p-4">
            <p className="text-white/80">
              <strong>Contact for Privacy Concerns:</strong>{' '}
              <a href="mailto:support@katalisia.com" className="text-accent-400 hover:text-accent-300 transition-colors">
                support@katalisia.com
              </a>
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Policy Updates",
      icon: <Calendar className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <p className="text-white/80 leading-relaxed">
            We update this policy for legal, technical, or product reasons. When we make significant changes:
          </p>
          <ul className="space-y-2 text-white/80">
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
              We'll notify you via platform alerts and email
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
              Changes will be highlighted in the updated policy
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-1 flex-shrink-0" />
              You'll have time to review before changes take effect
            </li>
          </ul>
          <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
            <p className="text-white/80 text-sm">
              <strong>Last Updated:</strong> March 15, 2024 | <strong>Effective Date:</strong> May 3, 2025
            </p>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern relative overflow-hidden">
        {/* Floating Security Icons */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-16 h-16 text-accent-400/20 animate-float">
            <Shield className="w-full h-full" />
          </div>
          <div className="absolute top-32 right-20 w-12 h-12 text-neon-purple/20 animate-float" style={{animationDelay: '1s'}}>
            <Lock className="w-full h-full" />
          </div>
          <div className="absolute bottom-32 left-1/4 w-14 h-14 text-accent-400/20 animate-float" style={{animationDelay: '2s'}}>
            <Eye className="w-full h-full" />
          </div>
          <div className="absolute top-1/2 right-1/3 w-10 h-10 text-neon-purple/20 animate-float" style={{animationDelay: '0.5s'}}>
            <Database className="w-full h-full" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Shield className="w-10 h-10 text-accent-400 mr-3 animate-pulse" />
            <span className="text-accent-400 font-semibold text-lg">Privacy Policy</span>
            <Shield className="w-10 h-10 text-accent-400 ml-3 animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Your Privacy.
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
              Our Priority.
            </span>
          </h1>
          
          <p className="text-xl text-white/90 max-w-4xl mx-auto mb-8 font-medium">
            At Katalisia, your data is your own. We're committed to transparency, security, and ethical use of every detail you trust us with.
          </p>
          
          <div className="flex items-center justify-center space-x-4 text-sm text-white/70 mb-12">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              <span>Effective: May 3, 2025</span>
            </div>
            <span>•</span>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              <span>Last Updated: March 15, 2024</span>
            </div>
          </div>

          {/* Visual Security Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30">
              <Shield className="w-12 h-12 text-accent-400 mx-auto mb-4 animate-pulse" />
              <h3 className="text-lg font-bold text-white mb-2">Secure by Design</h3>
              <p className="text-white/70 text-sm">Industry-standard encryption and security protocols</p>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/30">
              <Eye className="w-12 h-12 text-neon-purple mx-auto mb-4 animate-pulse" style={{animationDelay: '0.5s'}} />
              <h3 className="text-lg font-bold text-white mb-2">Full Transparency</h3>
              <p className="text-white/70 text-sm">Clear information about data collection and usage</p>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30">
              <Users className="w-12 h-12 text-accent-400 mx-auto mb-4 animate-pulse" style={{animationDelay: '1s'}} />
              <h3 className="text-lg font-bold text-white mb-2">Your Control</h3>
              <p className="text-white/70 text-sm">Complete control over your data and privacy settings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-16 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Privacy at a Glance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">We collect data to power AI insights</h4>
                    <p className="text-white/70 text-sm">Analytics, recommendations, and smart matching</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">We never sell your data</h4>
                    <p className="text-white/70 text-sm">Your information stays secure and private</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">You control your data</h4>
                    <p className="text-white/70 text-sm">Access, modify, or delete anytime</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Enterprise-grade security</h4>
                    <p className="text-white/70 text-sm">Encryption, secure hosting, and access controls</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Privacy Sections */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Detailed Privacy Information
              </span>
            </h2>
            <p className="text-xl text-white/70">
              Click on any section below to learn more about our privacy practices
            </p>
          </div>

          <div className="space-y-4">
            {privacySections.map((section, index) => (
              <div key={index} className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 overflow-hidden hover:border-accent-400/50 transition-all duration-300">
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-secondary-700/50 transition-colors"
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center text-accent-400 mr-4">
                      {section.icon}
                    </div>
                    <span className="text-lg font-semibold text-white">{section.title}</span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-accent-400 transition-transform ${
                    openSection === index ? 'rotate-180' : ''
                  }`} />
                </button>
                {openSection === index && (
                  <div className="px-6 pb-6 border-t border-secondary-700">
                    <div className="pt-6">
                      {section.content}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Contact Us About Privacy
              </span>
            </h2>
            <p className="text-xl text-white/70">
              Have questions about our privacy practices? We're here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-8 border border-accent-400/30 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-6 shadow-neon">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Email Support</h3>
              <p className="text-white/70 mb-4">For privacy concerns and data requests</p>
              <a 
                href="mailto:support@katalisia.com" 
                className="text-accent-400 hover:text-accent-300 transition-colors font-medium"
              >
                support@katalisia.com
              </a>
            </div>

            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-8 border border-neon-purple/30 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-purple-neon">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Phone Support</h3>
              <p className="text-white/70 mb-4">Direct line for urgent privacy matters</p>
              <a 
                href="tel:+918008975457" 
                className="text-neon-purple hover:text-neon-purple/80 transition-colors font-medium"
              >
                +91 8008975457
              </a>
            </div>

            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-8 border border-accent-400/30 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-6 shadow-neon">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Office Location</h3>
              <p className="text-white/70 mb-4">Our headquarters</p>
              <p className="text-accent-400 font-medium">
                Kondapur, Hyderabad<br />
                Telangana, India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Updates Newsletter */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-12 border border-accent-400/30">
            <Sparkles className="w-16 h-16 text-accent-400 mx-auto mb-6 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Stay Informed About Privacy Updates
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Get notified when we update our privacy policy or introduce new privacy features.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
                  placeholder="Enter your email"
                />
                <Button type="submit" variant="accent" className="group">
                  Subscribe
                  <Mail className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                </Button>
              </div>
              <p className="text-sm text-white/60 mt-4">
                We'll only send you important privacy updates. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Quick Privacy Actions</h2>
            <p className="text-white/70">Manage your privacy settings and data</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Button variant="outline" size="lg" to="/login" className="group h-auto py-6 flex-col">
              <Eye className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">View My Data</span>
              <span className="text-xs text-white/60 mt-1">Access your information</span>
            </Button>
            
            <Button variant="outline" size="lg" to="/login" className="group h-auto py-6 flex-col">
              <Download className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Export Data</span>
              <span className="text-xs text-white/60 mt-1">Download your data</span>
            </Button>
            
            <Button variant="outline" size="lg" to="/contact" className="group h-auto py-6 flex-col">
              <Shield className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Privacy Settings</span>
              <span className="text-xs text-white/60 mt-1">Manage preferences</span>
            </Button>
            
            <Button variant="outline" size="lg" to="/contact" className="group h-auto py-6 flex-col">
              <Mail className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Contact Support</span>
              <span className="text-xs text-white/60 mt-1">Get privacy help</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer Links */}
      <section className="py-12 bg-secondary-900 border-t border-secondary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex space-x-6">
              <a href="/terms" className="text-white/70 hover:text-accent-400 text-sm transition-colors flex items-center">
                <FileText className="w-4 h-4 mr-1" />
                Terms of Service
              </a>
              <a href="/contact" className="text-white/70 hover:text-accent-400 text-sm transition-colors flex items-center">
                <Mail className="w-4 h-4 mr-1" />
                Contact Us
              </a>
              <a href="/about" className="text-white/70 hover:text-accent-400 text-sm transition-colors flex items-center">
                <Users className="w-4 h-4 mr-1" />
                About Us
              </a>
            </div>
            <p className="text-white/60 text-sm">
              © 2024 Katalisia. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicyPage;