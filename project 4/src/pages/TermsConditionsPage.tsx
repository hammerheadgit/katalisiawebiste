import React, { useState } from 'react';
import { FileText, Scale, Shield, Users, DollarSign, Globe, AlertTriangle, CheckCircle, ChevronDown, ChevronRight, Calendar, Clock, Mail, Phone, MapPin, Sparkles, ArrowRight, Download, ExternalLink, Gavel, Building, User, Target, Zap, Heart, Brain, Eye } from 'lucide-react';
import Button from '../components/ui/Button';

const TermsConditionsPage = () => {
  const [openSection, setOpenSection] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const toggleSection = (index: number) => {
    setOpenSection(openSection === index ? null : index);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', newsletterEmail);
    alert('Successfully subscribed to terms updates!');
    setNewsletterEmail('');
  };

  const termsSections = [
    {
      title: "Services Offered",
      icon: <Zap className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <p className="text-white/80 leading-relaxed">
            Katalisia provides a comprehensive web-based platform that enables:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <User className="w-5 h-5 text-accent-400 mr-2" />
                For Creators
              </h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  Receive brand campaigns and collaboration opportunities
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  Access AI-powered insights and analytics
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  Track earnings and performance metrics
                </li>
              </ul>
            </div>
            
            <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <Building className="w-5 h-5 text-neon-purple mr-2" />
                For Brands
              </h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  Discover creators through AI-powered matching
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  Launch and manage campaigns efficiently
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  Access real-time performance analytics
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2 flex items-center">
              <Target className="w-5 h-5 text-accent-400 mr-2" />
              For Agencies
            </h4>
            <p className="text-white/80 text-sm">
              Manage multi-client accounts through our multi-tenant dashboard with advanced collaboration tools and white-label options.
            </p>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="font-semibold text-yellow-400">Service Evolution</span>
            </div>
            <p className="text-white/80 text-sm">
              Katalisia may evolve, modify, or discontinue services at any time to improve user experience and platform capabilities.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "User Responsibilities",
      icon: <Users className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <p className="text-white/80 leading-relaxed">
            By using Katalisia, all users agree to:
          </p>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-white mb-1">Provide Accurate Information</h4>
                <p className="text-white/80 text-sm">Ensure all registration and profile information is truthful and up-to-date</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-white mb-1">Secure Login Credentials</h4>
                <p className="text-white/80 text-sm">Maintain the confidentiality of your account credentials and notify us of any unauthorized access</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-white mb-1">Comply with Platform Guidelines</h4>
                <p className="text-white/80 text-sm">Follow all community guidelines, content policies, and platform rules</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-white mb-1">Ethical Collaborations</h4>
                <p className="text-white/80 text-sm">Engage only in legitimate business collaborations and comply with applicable advertising regulations</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-white mb-1">Respect Intellectual Property</h4>
                <p className="text-white/80 text-sm">Not misuse platform content or impersonate others, and respect all intellectual property rights</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Account Eligibility",
      icon: <Shield className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                Age Requirements
              </h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>• Must be 18+ years old to create an account</li>
                <li>• For creators under 18, parental consent is mandatory</li>
                <li>• Age verification may be required for certain features</li>
              </ul>
            </div>
            
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <Globe className="w-5 h-5 text-accent-400 mr-2" />
                Geographic Eligibility
              </h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>• Available globally with some regional restrictions</li>
                <li>• Compliance with local laws and regulations required</li>
                <li>• Payment methods vary by region</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2">Account Verification</h4>
            <p className="text-white/80 text-sm">
              Some features may require additional verification including email confirmation, phone verification, 
              or identity verification for enhanced security and compliance purposes.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Payment Terms",
      icon: <DollarSign className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <User className="w-5 h-5 text-accent-400 mr-2" />
                For Creators
              </h4>
              <ul className="space-y-3 text-white/80 text-sm">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Free Plan:</strong> Basic analytics and limited features
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Growth Plan:</strong> ₹2,000/month for premium features
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Brand Payouts:</strong> Processed after content verification (up to 15 business days)
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <Building className="w-5 h-5 text-neon-purple mr-2" />
                For Brands
              </h4>
              <ul className="space-y-3 text-white/80 text-sm">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Campaign Starter:</strong> ₹5,000/month
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Enterprise:</strong> Custom pricing based on requirements
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Campaign Budgets:</strong> Separate from platform subscription fees
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="font-semibold text-yellow-400">Payment Processing</span>
            </div>
            <p className="text-white/80 text-sm">
              All payments are processed securely through our payment partners. Late or missed payments may result in 
              restricted access to platform features. Refunds are subject to our refund policy.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Intellectual Property",
      icon: <Brain className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <Shield className="w-5 h-5 text-accent-400 mr-2" />
              Katalisia Platform Rights
            </h4>
            <p className="text-white/80 text-sm mb-3">
              All platform content including code, visuals, branding, algorithms, and user interface designs remain 
              the exclusive property of Katalisia Technologies.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Users Must Not:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-white/80 text-sm">Copy, reverse-engineer, or scrape platform content</span>
                </div>
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-white/80 text-sm">Reuse platform algorithms or proprietary technology</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-white/80 text-sm">Share insights or dashboard screenshots without consent</span>
                </div>
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-white/80 text-sm">Create derivative works based on our platform</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2">User Content Rights</h4>
            <p className="text-white/80 text-sm">
              You retain ownership of content you create and upload. By using our platform, you grant Katalisia 
              a limited license to display, analyze, and process your content for platform functionality.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Usage Restrictions",
      icon: <AlertTriangle className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <AlertTriangle className="w-5 h-5 text-red-400 mr-2" />
              Prohibited Activities
            </h4>
            <p className="text-white/80 text-sm mb-3">
              Do not use the platform for any of the following activities:
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">Impersonation:</strong>
                  <p className="text-white/80 text-sm">Impersonating other users, brands, or entities</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">Harmful Content:</strong>
                  <p className="text-white/80 text-sm">Posting harmful, spammy, or offensive content</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">System Abuse:</strong>
                  <p className="text-white/80 text-sm">Attempting to circumvent security measures</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">Fraud:</strong>
                  <p className="text-white/80 text-sm">Circumventing verification or payment systems</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">Illegal Activities:</strong>
                  <p className="text-white/80 text-sm">Any activities that violate applicable laws</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <AlertTriangle className="w-4 h-4 text-red-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">Data Scraping:</strong>
                  <p className="text-white/80 text-sm">Unauthorized data collection or scraping</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Gavel className="w-5 h-5 text-yellow-400 mr-2" />
              <span className="font-semibold text-yellow-400">Enforcement</span>
            </div>
            <p className="text-white/80 text-sm">
              Violation of these restrictions may lead to account suspension, permanent ban, or legal action 
              depending on the severity of the violation.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Limitation of Liability",
      icon: <Scale className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <Scale className="w-5 h-5 text-yellow-400 mr-2" />
              Liability Limitations
            </h4>
            <p className="text-white/80 text-sm">
              Katalisia is not liable for certain types of damages or losses that may occur while using our platform.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Katalisia is Not Liable For:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Revenue Loss:</strong>
                    <p className="text-white/80 text-sm">Lost income or business opportunities</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Service Outages:</strong>
                    <p className="text-white/80 text-sm">Platform downtime or technical issues</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Campaign Delays:</strong>
                    <p className="text-white/80 text-sm">Delays in campaign execution or completion</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-white">Third-Party Actions:</strong>
                    <p className="text-white/80 text-sm">Content created or promoted through external parties</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2 flex items-center">
              <DollarSign className="w-5 h-5 text-accent-400 mr-2" />
              Liability Cap
            </h4>
            <p className="text-white/80 text-sm">
              Total liability is capped at the amount you paid to Katalisia in the last 3 months, 
              or ₹10,000, whichever is lower.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Dispute Resolution",
      icon: <Gavel className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <Mail className="w-5 h-5 text-accent-400 mr-2" />
                Step 1: Direct Resolution
              </h4>
              <p className="text-white/80 text-sm">
                Contact <a href="mailto:support@katalisia.com" className="text-accent-400 hover:text-accent-300 transition-colors">support@katalisia.com</a> to resolve issues directly with our team. 
                We aim to resolve most disputes within 7 business days.
              </p>
            </div>
            
            <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <Gavel className="w-5 h-5 text-neon-purple mr-2" />
                Step 2: Formal Process
              </h4>
              <p className="text-white/80 text-sm">
                If unresolved, disputes are governed by Indian law and handled through arbitration 
                or courts in Hyderabad, Telangana, India.
              </p>
            </div>
          </div>
          
          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2">Governing Law</h4>
            <p className="text-white/80 text-sm">
              These terms are governed by the laws of India. Any legal proceedings will be conducted 
              in the appropriate courts of Hyderabad, Telangana, India.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Termination",
      icon: <AlertTriangle className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <AlertTriangle className="w-5 h-5 text-red-400 mr-2" />
                We May Terminate For:
              </h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>• Violation of platform policies</li>
                <li>• Misleading or fraudulent behavior</li>
                <li>• Abusive conduct toward other users</li>
                <li>• Repeated violations of community guidelines</li>
                <li>• Legal or regulatory requirements</li>
              </ul>
            </div>
            
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 flex items-center">
                <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
                User-Initiated Termination
              </h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>• Request account closure anytime</li>
                <li>• Data deletion upon request</li>
                <li>• Export your data before closure</li>
                <li>• Cancel subscriptions with proper notice</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2">Data Handling Upon Termination</h4>
            <p className="text-white/80 text-sm">
              Upon account termination, we will delete your personal data within 30 days, except where 
              retention is required by law or for legitimate business purposes (such as resolving disputes).
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Changes to These Terms",
      icon: <Calendar className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-3 flex items-center">
              <Calendar className="w-5 h-5 text-accent-400 mr-2" />
              Updates and Notifications
            </h4>
            <p className="text-white/80 text-sm">
              We may update our Terms of Service to reflect changes in our services, legal requirements, 
              or business practices.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-white">When We Update Terms:</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">Email Notification:</strong>
                  <p className="text-white/80 text-sm">We'll notify you via email at least 30 days before major changes</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">Platform Banner:</strong>
                  <p className="text-white/80 text-sm">Important changes will be highlighted with in-app notifications</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-white">Continued Use:</strong>
                  <p className="text-white/80 text-sm">Continued use of the platform indicates acceptance of updated terms</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Contact Us",
      icon: <Mail className="w-6 h-6" />,
      content: (
        <div className="space-y-6">
          <p className="text-white/80 leading-relaxed">
            If you have questions about these Terms of Service or need clarification on any policies, 
            please don't hesitate to contact us:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4 text-center">
              <Mail className="w-8 h-8 text-accent-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Email</h4>
              <a 
                href="mailto:support@katalisia.com" 
                className="text-accent-400 hover:text-accent-300 transition-colors text-sm"
              >
                support@katalisia.com
              </a>
            </div>
            
            <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4 text-center">
              <Phone className="w-8 h-8 text-neon-purple mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Phone</h4>
              <a 
                href="tel:+918008975457" 
                className="text-neon-purple hover:text-neon-purple/80 transition-colors text-sm"
              >
                +91 8008975457
              </a>
            </div>
            
            <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-4 text-center">
              <MapPin className="w-8 h-8 text-accent-400 mx-auto mb-3" />
              <h4 className="font-semibold text-white mb-2">Location</h4>
              <p className="text-accent-400 text-sm">
                Kondapur, Hyderabad<br />
                Telangana, India
              </p>
            </div>
          </div>
          
          <div className="bg-secondary-700/50 rounded-lg p-4">
            <h4 className="font-semibold text-white mb-2">Business Hours</h4>
            <p className="text-white/80 text-sm">
              Monday - Friday: 10:00 AM - 6:00 PM IST<br />
              Response time: Within 24 hours for all inquiries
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
        {/* Floating Legal Icons */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-16 h-16 text-accent-400/20 animate-float">
            <FileText className="w-full h-full" />
          </div>
          <div className="absolute top-32 right-20 w-12 h-12 text-neon-purple/20 animate-float" style={{animationDelay: '1s'}}>
            <Scale className="w-full h-full" />
          </div>
          <div className="absolute bottom-32 left-1/4 w-14 h-14 text-accent-400/20 animate-float" style={{animationDelay: '2s'}}>
            <Gavel className="w-full h-full" />
          </div>
          <div className="absolute top-1/2 right-1/3 w-10 h-10 text-neon-purple/20 animate-float" style={{animationDelay: '0.5s'}}>
            <Shield className="w-full h-full" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <FileText className="w-10 h-10 text-accent-400 mr-3 animate-pulse" />
            <span className="text-accent-400 font-semibold text-lg">Terms & Conditions</span>
            <FileText className="w-10 h-10 text-accent-400 ml-3 animate-pulse" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Using Katalisia Means You Agree
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
              With Our Mission — and Our Terms
            </span>
          </h1>
          
          <p className="text-xl text-white/90 max-w-4xl mx-auto mb-8 font-medium">
            We're here to support creators and brands with clarity, fairness, and transparency. 
            Please read these terms carefully before using the platform.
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

          {/* Visual Agreement Elements */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30">
              <Scale className="w-12 h-12 text-accent-400 mx-auto mb-4 animate-pulse" />
              <h3 className="text-lg font-bold text-white mb-2">Fair & Transparent</h3>
              <p className="text-white/70 text-sm">Clear terms that protect everyone</p>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/30">
              <Heart className="w-12 h-12 text-neon-purple mx-auto mb-4 animate-pulse" style={{animationDelay: '0.5s'}} />
              <h3 className="text-lg font-bold text-white mb-2">Creator-Friendly</h3>
              <p className="text-white/70 text-sm">Built with creators and brands in mind</p>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30">
              <Shield className="w-12 h-12 text-accent-400 mx-auto mb-4 animate-pulse" style={{animationDelay: '1s'}} />
              <h3 className="text-lg font-bold text-white mb-2">Legally Sound</h3>
              <p className="text-white/70 text-sm">Compliant with global standards</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Summary */}
      <section className="py-16 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border border-accent-400/30">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Terms at a Glance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Must be 18+ to use</h4>
                    <p className="text-white/70 text-sm">Age verification required for full access</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Respect platform guidelines</h4>
                    <p className="text-white/70 text-sm">Follow community rules and ethical practices</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Secure payment processing</h4>
                    <p className="text-white/70 text-sm">Transparent pricing and reliable payouts</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-white">Your content, your rights</h4>
                    <p className="text-white/70 text-sm">You own your content, we provide the platform</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Terms Sections */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Detailed Terms & Conditions
              </span>
            </h2>
            <p className="text-xl text-white/70">
              Click on any section below to learn more about our terms and policies
            </p>
          </div>

          <div className="space-y-4">
            {termsSections.map((section, index) => (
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

      {/* Accept Terms CTA */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-12 border border-accent-400/30">
            <Sparkles className="w-16 h-16 text-accent-400 mx-auto mb-6 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              By creating an account, you agree to these terms and our privacy policy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="accent" size="lg" to="/signup" className="group">
                Agree & Create Account
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="group">
                <Download className="w-5 h-5 mr-2" />
                Download Terms PDF
                <ExternalLink className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Updates Newsletter */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-12 border border-neon-purple/30">
            <Calendar className="w-16 h-16 text-neon-purple mx-auto mb-6 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Stay Updated on Terms Changes
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Get notified when we update our terms or introduce new policies that affect you.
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
                We'll only send you important legal updates. No marketing emails.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer Links */}
      <section className="py-12 bg-secondary-950 border-t border-secondary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex space-x-6">
              <a href="/privacy" className="text-white/70 hover:text-accent-400 text-sm transition-colors flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Privacy Policy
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
              © 2024 Katalisia Technologies. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditionsPage;