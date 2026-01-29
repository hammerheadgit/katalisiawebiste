import React, { useState } from 'react';
import { DollarSign, AlertTriangle, CheckCircle, Clock, Shield, Mail, Phone, MapPin, ChevronDown, ChevronRight, Calendar, FileText, ArrowRight, Download, ExternalLink, RefreshCw, CreditCard, Ban, Info, HelpCircle, Sparkles, Target, Users, Award } from 'lucide-react';
import Button from '../components/ui/Button';

const RefundPolicyPage = () => {
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', newsletterEmail);
    alert('Successfully subscribed to refund policy updates!');
    setNewsletterEmail('');
  };

  const refundSections = [
    {
      title: "Eligibility for Refund",
      icon: <CheckCircle className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
              Refunds Are Applicable Only If:
            </h4>
            <ul className="space-y-3 text-white/80 text-sm">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                A paid campaign was launched via Katalisia platform
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                The platform failed to deliver the agreed-upon ROI targets
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                The brand has fully cooperated in campaign execution & reporting
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                Dissatisfaction is reported within 7 days of the campaign end date
              </li>
            </ul>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="font-semibold text-yellow-400">Important Note</span>
            </div>
            <p className="text-white/80 text-sm">
              ROI goals must be documented in the campaign brief before launch. If ROI targets are not tracked 
              or clearly defined, refunds will not be considered.
            </p>
          </div>

          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2 flex items-center">
              <Info className="w-5 h-5 text-accent-400 mr-2" />
              Did You Know?
            </h4>
            <p className="text-white/80 text-sm">
              Our AI-powered matching system has a 95% success rate in meeting or exceeding campaign ROI targets. 
              Clear goal setting during campaign setup significantly improves success rates.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Non-Refundable Situations",
      icon: <Ban className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <Ban className="w-5 h-5 text-red-400 mr-2" />
              Refunds Will Not Be Granted If:
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-secondary-700/50 rounded-lg p-4">
                <h5 className="font-semibold text-white mb-2 flex items-center">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2" />
                  Undefined ROI Goals
                </h5>
                <p className="text-white/80 text-sm">
                  ROI targets were not defined or documented before campaign launch
                </p>
              </div>

              <div className="bg-secondary-700/50 rounded-lg p-4">
                <h5 className="font-semibold text-white mb-2 flex items-center">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2" />
                  External Factors
                </h5>
                <p className="text-white/80 text-sm">
                  Influencer placements completed but no conversions occurred due to market conditions or external factors
                </p>
              </div>

              <div className="bg-secondary-700/50 rounded-lg p-4">
                <h5 className="font-semibold text-white mb-2 flex items-center">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2" />
                  Late Objections
                </h5>
                <p className="text-white/80 text-sm">
                  Brand disagreed with creator shortlist but didn't raise objections during the approval phase
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-secondary-700/50 rounded-lg p-4">
                <h5 className="font-semibold text-white mb-2 flex items-center">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2" />
                  Mid-Campaign Cancellation
                </h5>
                <p className="text-white/80 text-sm">
                  Brand cancels campaign mid-execution after creator approvals and content creation has begun
                </p>
              </div>

              <div className="bg-secondary-700/50 rounded-lg p-4">
                <h5 className="font-semibold text-white mb-2 flex items-center">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2" />
                  Subscription Fees
                </h5>
                <p className="text-white/80 text-sm">
                  Monthly/annual subscription fees for platform usage are non-refundable once billed
                </p>
              </div>

              <div className="bg-secondary-700/50 rounded-lg p-4">
                <h5 className="font-semibold text-white mb-2 flex items-center">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2" />
                  Creator Selection
                </h5>
                <p className="text-white/80 text-sm">
                  Katalisia reserves the right to use intelligent creator shortlisting based on data and AI recommendations
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Refund Process",
      icon: <RefreshCw className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <Mail className="w-5 h-5 text-accent-400 mr-2" />
              How to Request a Refund
            </h4>
            <p className="text-white/80 text-sm mb-3">
              To request a refund, email{' '}
              <a href="mailto:support@katalisia.com" className="text-accent-400 hover:text-accent-300 transition-colors font-medium">
                support@katalisia.com
              </a>{' '}
              within 7 days of the campaign end date.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-white">Required Information:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Campaign Details:</strong>
                    <p className="text-white/80 text-sm">Campaign ID and launch date</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Issue Description:</strong>
                    <p className="text-white/80 text-sm">Detailed description of the problem</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Supporting Evidence:</strong>
                    <p className="text-white/80 text-sm">Screenshots or ROI report screenshots</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Performance Data:</strong>
                    <p className="text-white/80 text-sm">Campaign analytics and metrics</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <Shield className="w-5 h-5 text-neon-purple mr-2" />
              Our Review Process
            </h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                Platform analytics and performance data review
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                Creator-side feedback and collaboration assessment
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                Campaign execution logs and timeline analysis
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                ROI target comparison and achievement evaluation
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2 flex items-center">
                <Clock className="w-5 h-5 text-accent-400 mr-2" />
                Timeline
              </h4>
              <p className="text-white/80 text-sm">
                Resolution within 10–15 business days from request submission
              </p>
            </div>
            
            <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-2 flex items-center">
                <CreditCard className="w-5 h-5 text-neon-purple mr-2" />
                Payment Method
              </h4>
              <p className="text-white/80 text-sm">
                Approved refunds processed to original payment method or account credit
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Cancellation Policy",
      icon: <Ban className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                Pre-Launch Cancellation
              </h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>• Cancel campaigns before publishing without penalty</li>
                <li>• Full refund of campaign budget if no work has begun</li>
                <li>• No charges for creator shortlisting or initial setup</li>
              </ul>
            </div>
            
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
                Post-Confirmation Cancellation
              </h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>• May incur fees up to 50% of campaign value</li>
                <li>• Covers creator time and platform resources used</li>
                <li>• Depends on campaign progress and creator commitments</li>
              </ul>
            </div>
          </div>

          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <RefreshCw className="w-5 h-5 text-accent-400 mr-2" />
              Platform Subscriptions
            </h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                Platform subscriptions can be cancelled anytime from your dashboard
              </li>
              <li className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
                Unused subscription periods are non-refundable
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                Access continues until the end of the current billing period
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Important Notes",
      icon: <AlertTriangle className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <Shield className="w-5 h-5 text-red-400 mr-2" />
                Fraud Protection
              </h4>
              <p className="text-white/80 text-sm">
                Refunds may be denied in cases of fraudulent, malicious, or abusive activity. 
                We reserve the right to investigate suspicious refund requests.
              </p>
            </div>
            
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <Award className="w-5 h-5 text-yellow-400 mr-2" />
                Final Authority
              </h4>
              <p className="text-white/80 text-sm">
                Final refund decisions rest with Katalisia LLP after thorough review of all 
                campaign data and circumstances.
              </p>
            </div>
          </div>

          <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <FileText className="w-5 h-5 text-accent-400 mr-2" />
              Consumer Protection
            </h4>
            <p className="text-white/80 text-sm">
              Consumer protection laws are respected where applicable. This policy complies with 
              Indian consumer protection regulations and international best practices.
            </p>
          </div>

          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2">Dispute Resolution</h4>
            <p className="text-white/80 text-sm">
              If you disagree with a refund decision, you may escalate the matter through our 
              formal dispute resolution process as outlined in our Terms of Service.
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
        {/* Floating Money/Refund Icons */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-16 h-16 text-accent-400/20 animate-float">
            <DollarSign className="w-full h-full" />
          </div>
          <div className="absolute top-32 right-20 w-12 h-12 text-neon-purple/20 animate-float" style={{animationDelay: '1s'}}>
            <RefreshCw className="w-full h-full" />
          </div>
          <div className="absolute bottom-32 left-1/4 w-14 h-14 text-accent-400/20 animate-float" style={{animationDelay: '2s'}}>
            <CreditCard className="w-full h-full" />
          </div>
          <div className="absolute top-1/2 right-1/3 w-10 h-10 text-neon-purple/20 animate-float" style={{animationDelay: '0.5s'}}>
            <Shield className="w-full h-full" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <DollarSign className="w-10 h-10 text-accent-400 mr-3 animate-pulse" />
            <span className="text-accent-400 font-semibold text-lg">Refund Policy</span>
            <DollarSign className="w-10 h-10 text-accent-400 ml-3 animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Fair Refunds.
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
              Clear Process.
            </span>
          </h1>
          
          <p className="text-xl text-white/90 max-w-4xl mx-auto mb-8 font-medium">
            At Katalisia, we strive to ensure every campaign achieves measurable results. However, we understand that exceptional circumstances may require a refund. This policy outlines when refunds are applicable, the process to follow, and the conditions that apply.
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

          {/* Quick Help Banner */}
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30 max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <HelpCircle className="w-6 h-6 text-accent-400 mr-2" />
              <span className="text-white font-semibold">Need Help?</span>
            </div>
            <p className="text-white/80 text-sm mb-4">
              Reach out at{' '}
              <a href="mailto:support@katalisia.com" className="text-accent-400 hover:text-accent-300 transition-colors font-medium">
                support@katalisia.com
              </a>
            </p>
            <Button variant="outline" size="sm" href="mailto:support@katalisia.com" className="w-full">
              Contact Support
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-16 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Refund Policy at a Glance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">7-Day Window</h4>
                    <p className="text-white/70 text-sm">Report issues within 7 days of campaign end</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">ROI-Based Refunds</h4>
                    <p className="text-white/70 text-sm">Refunds available when documented ROI targets aren't met</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Quick Processing</h4>
                    <p className="text-white/70 text-sm">10-15 business days for review and resolution</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Fair Assessment</h4>
                    <p className="text-white/70 text-sm">Comprehensive review of campaign data and performance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Refund Sections */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Detailed Refund Information
              </span>
            </h2>
            <p className="text-xl text-white/70">
              Click on any section below to learn more about our refund policies and procedures
            </p>
          </div>

          <div className="space-y-4">
            {refundSections.map((section, index) => (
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

      {/* Request Refund CTA */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-12 border border-accent-400/30">
            <RefreshCw className="w-16 h-16 text-accent-400 mx-auto mb-6 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Need to Request a Refund?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              If your campaign didn't meet the documented ROI targets, we're here to help make it right.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="lg" href="mailto:support@katalisia.com?subject=Refund Request" className="group">
                Request Refund
                <Mail className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" to="/contact" className="group">
                Contact Support
                <HelpCircle className="w-5 h-5 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Still Unsure About Your Eligibility?
              </span>
            </h2>
            <p className="text-xl text-white/70">
              Our support team is here to help clarify any questions about refunds
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-8 border border-accent-400/30 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-6 shadow-neon">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Email Support</h3>
              <p className="text-white/70 mb-4">For refund requests and questions</p>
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
              <p className="text-white/70 mb-4">Direct line for urgent refund matters</p>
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
              <h3 className="text-xl font-bold text-white mb-3">Office Address</h3>
              <p className="text-white/70 mb-4">Our headquarters</p>
              <p className="text-accent-400 font-medium">
                Kondapur, Hyderabad<br />
                Telangana, India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Refund Updates Newsletter */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-12 border border-neon-purple/30">
            <Sparkles className="w-16 h-16 text-neon-purple mx-auto mb-6 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Stay Updated on Refund Policy Changes
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Get notified when we update our refund policy or introduce new refund features.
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
                <Button type="submit" variant="primary" className="group">
                  Subscribe
                  <Mail className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
                </Button>
              </div>
              <p className="text-sm text-white/60 mt-4">
                We'll only send you important refund policy updates. No spam, ever.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">Quick Refund Actions</h2>
            <p className="text-white/70">Common refund-related tasks and resources</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Button variant="outline" size="lg" href="mailto:support@katalisia.com?subject=Refund Request" className="group h-auto py-6 flex-col">
              <RefreshCw className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Request Refund</span>
              <span className="text-xs text-white/60 mt-1">Start refund process</span>
            </Button>
            
            <Button variant="outline" size="lg" to="/login" className="group h-auto py-6 flex-col">
              <Target className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Check Campaign ROI</span>
              <span className="text-xs text-white/60 mt-1">View performance data</span>
            </Button>
            
            <Button variant="outline" size="lg" to="/contact" className="group h-auto py-6 flex-col">
              <HelpCircle className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Get Help</span>
              <span className="text-xs text-white/60 mt-1">Contact support team</span>
            </Button>
            
            <Button variant="outline" size="lg" className="group h-auto py-6 flex-col">
              <Download className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">Download Policy</span>
              <span className="text-xs text-white/60 mt-1">PDF version</span>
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
              <a href="/privacy" className="text-white/70 hover:text-accent-400 text-sm transition-colors flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Privacy Policy
              </a>
              <a href="/contact" className="text-white/70 hover:text-accent-400 text-sm transition-colors flex items-center">
                <Mail className="w-4 h-4 mr-1" />
                Contact Us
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

export default RefundPolicyPage;