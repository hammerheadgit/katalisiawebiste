import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, HelpCircle, Calendar, Users, Target, Heart, Globe, Clock, CheckCircle, ArrowRight, Upload, Video, Zap } from 'lucide-react';
import Button from '../components/ui/Button';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'creator',
    subject: '',
    message: '',
    file: null as File | null
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterRole, setNewsletterRole] = useState('creator');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        file: e.target.files[0]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Show success message
    alert('Thanks for reaching out! We\'ll get back to you within 24 hours.');
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', { email: newsletterEmail, role: newsletterRole });
    alert('Successfully subscribed to our newsletter!');
    setNewsletterEmail('');
  };

  const contactRoutes = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "I'm a Creator",
      description: "Ask about analytics, monetization, or campaign invites.",
      email: "creators@katalisia.com",
      gradient: "from-accent-400 to-neon-purple"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "I'm a Brand or Agency",
      description: "Ask about campaign pricing, demos, or product setup.",
      email: "brands@katalisia.com",
      gradient: "from-neon-purple to-primary-600"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Something Else",
      description: "Careers, partnerships, press, or ideas?",
      email: "hello@katalisia.com",
      gradient: "from-accent-400 to-neon-purple"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-hero-pattern relative overflow-hidden">
        {/* Floating Icons Animation */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-16 h-16 text-accent-400/30 animate-float">
            <Mail className="w-full h-full" />
          </div>
          <div className="absolute top-32 right-20 w-12 h-12 text-neon-purple/30 animate-float" style={{animationDelay: '1s'}}>
            <MessageCircle className="w-full h-full" />
          </div>
          <div className="absolute bottom-32 left-1/4 w-14 h-14 text-accent-400/30 animate-float" style={{animationDelay: '2s'}}>
            <Phone className="w-full h-full" />
          </div>
          <div className="absolute top-1/2 right-1/3 w-10 h-10 text-neon-purple/30 animate-float" style={{animationDelay: '0.5s'}}>
            <Heart className="w-full h-full" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Let's Talk.
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,212,255,0.5)]">
              We're All Ears.
            </span>
          </h1>
          <p className="text-xl text-white/90 max-w-4xl mx-auto mb-12 font-medium">
            Whether you're a creator exploring growth, a brand planning a campaign, or a partner with a big idea — we're excited to hear from you.
          </p>

          {/* Quick Contact Visual */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30">
              <MessageCircle className="w-12 h-12 text-accent-400 mx-auto mb-4 animate-pulse" />
              <p className="text-white/80">Chat with us</p>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-neon-purple/30">
              <Video className="w-12 h-12 text-neon-purple mx-auto mb-4 animate-pulse" style={{animationDelay: '0.5s'}} />
              <p className="text-white/80">Book a demo</p>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30">
              <Zap className="w-12 h-12 text-accent-400 mx-auto mb-4 animate-pulse" style={{animationDelay: '1s'}} />
              <p className="text-white/80">Quick support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Contact Router */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Who are you reaching out as?
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactRoutes.map((route, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border border-secondary-700 hover:border-accent-400/60 transition-all duration-300 hover:scale-105 hover:shadow-neon text-center">
                  <div className={`w-20 h-20 bg-gradient-to-br ${route.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300`}>
                    <span className="text-white">{route.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{route.title}</h3>
                  <p className="text-white/70 mb-6">{route.description}</p>
                  <a 
                    href={`mailto:${route.email}`}
                    className="inline-flex items-center text-accent-400 hover:text-accent-300 font-medium transition-colors group"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    {route.email}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Drop Us a Message
              </span>
            </h2>
          </div>

          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-8 border border-secondary-700">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all duration-300"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
                  Category *
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all duration-300"
                >
                  <option value="creator">Creator</option>
                  <option value="brand">Brand</option>
                  <option value="partnership">Partnership</option>
                  <option value="press">Press</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all duration-300"
                  placeholder="What can we help you with?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 resize-none transition-all duration-300"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <div>
                <label htmlFor="file" className="block text-sm font-medium text-gray-300 mb-2">
                  Upload File (Optional)
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="file"
                    name="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.ppt,.pptx"
                  />
                  <label
                    htmlFor="file"
                    className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white cursor-pointer hover:border-accent-500 transition-all duration-300 flex items-center justify-center group"
                  >
                    <Upload className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    {formData.file ? formData.file.name : 'Choose file (PDF, DOC, PPT)'}
                  </label>
                </div>
              </div>

              <Button type="submit" variant="accent" size="lg" className="w-full group">
                Send Message
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Book a Demo */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-12 border border-neon-purple/30">
            <div className="w-20 h-20 bg-gradient-to-br from-neon-purple to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-purple-neon">
              <Video className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Want a Guided Walkthrough?</h2>
            <p className="text-xl text-white/70 mb-8">
              Get a personalized demo from our team and learn how Katalisia can help your brand grow through creator-led marketing.
            </p>
            <Button variant="primary" size="lg" to="/contact?demo=true" className="group">
              Schedule a Demo
              <Calendar className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Where We Work From */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                Global Team.
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Local Heart.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-8 border border-accent-400/30 text-center">
              <MapPin className="w-12 h-12 text-accent-400 mx-auto mb-4 animate-pulse" />
              <h3 className="text-xl font-bold text-white mb-2">Office Location</h3>
              <p className="text-white/70">Hyderabad, Telangana, India</p>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-8 border border-neon-purple/30 text-center">
              <Clock className="w-12 h-12 text-neon-purple mx-auto mb-4 animate-pulse" style={{animationDelay: '0.5s'}} />
              <h3 className="text-xl font-bold text-white mb-2">Working Hours</h3>
              <p className="text-white/70">Mon–Fri: 10am – 6pm IST</p>
            </div>
            <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-8 border border-accent-400/30 text-center">
              <Globe className="w-12 h-12 text-accent-400 mx-auto mb-4 animate-pulse" style={{animationDelay: '1s'}} />
              <h3 className="text-xl font-bold text-white mb-2">Response Time</h3>
              <p className="text-white/70">Under 24 hours</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center bg-secondary-800/50 backdrop-blur-sm border border-accent-400/30 rounded-full px-6 py-3">
              <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
              <span className="text-white font-medium">Fully Remote Friendly</span>
            </div>
          </div>
        </div>
      </section>

      {/* Let's Collaborate */}
      <section className="py-24 bg-secondary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
              Have a Big Idea? Let's Build Together.
            </span>
          </h2>
          <p className="text-xl text-white/70 mb-12">
            Whether it's a potential partnership, a startup integration, or a creator program — we're open to listening.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-4 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Partnership</h3>
              <p className="text-white/70 text-sm">Strategic collaborations</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300 group-hover:scale-110">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Integration</h3>
              <p className="text-white/70 text-sm">Technical partnerships</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-4 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Creator Program</h3>
              <p className="text-white/70 text-sm">Community initiatives</p>
            </div>
          </div>

          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-8 border border-accent-400/30">
            <p className="text-white/80 mb-6">
              Write to: <a href="mailto:collaborate@katalisia.com" className="text-accent-400 hover:text-accent-300 font-medium transition-colors">collaborate@katalisia.com</a>
            </p>
            <Button variant="outline" size="lg" href="mailto:collaborate@katalisia.com" className="group">
              Pitch Your Idea
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-24 bg-hero-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-secondary-800/30 backdrop-blur-sm rounded-2xl p-12 border border-accent-400/30">
            <h2 className="text-3xl font-bold text-white mb-4">Join the Katalisia Community</h2>
            <p className="text-xl text-white/70 mb-8">
              Get creator insights, platform updates, growth tips, and campaign opportunities delivered to your inbox.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
              <div className="space-y-4">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
                  placeholder="Enter your email"
                />
                <select
                  value={newsletterRole}
                  onChange={(e) => setNewsletterRole(e.target.value)}
                  className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
                >
                  <option value="creator">Creator</option>
                  <option value="brand">Brand</option>
                  <option value="curious">Just Curious</option>
                </select>
                <Button type="submit" variant="accent" size="lg" className="w-full group">
                  Subscribe
                  <Mail className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Quick Help Footer */}
      <section className="py-16 bg-secondary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-4 shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                <HelpCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Need Help Fast?</h3>
              <a href="mailto:support@katalisia.com" className="text-accent-400 hover:text-accent-300 transition-colors">
                support@katalisia.com
              </a>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300">
                <Video className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Want a Demo?</h3>
              <Button variant="outline" size="sm" to="/contact?demo=true">
                Book Now
              </Button>
            </div>
            <div className="group">
              <div className="w-16 h-16 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-4 shadow-neon group-hover:shadow-neon-lg transition-all duration-300">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Join Katalisia</h3>
              <Button variant="outline" size="sm" to="/signup">
                Start Free
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;