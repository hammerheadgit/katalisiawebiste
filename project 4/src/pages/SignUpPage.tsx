import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Users, Target, Phone, Building, Sparkles, CheckCircle, ArrowRight, Shield, Brain, Globe, TrendingUp, DollarSign, Zap, Star, BarChart3 } from 'lucide-react';
import Button from '../components/ui/Button';

const SignUpPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    accountName: '',
    accountType: 'creator',
    agreeToTerms: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleAccountTypeChange = (type: 'creator' | 'brand') => {
    setFormData({
      ...formData,
      accountType: type
    });
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.accountName.trim()) {
      newErrors.accountName = `${formData.accountType === 'creator' ? 'Creator handle' : 'Brand name'} is required`;
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the Terms of Service and Privacy Policy';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    // Simulate signup process
    setTimeout(() => {
      setIsLoading(false);
      console.log('Signup:', formData);
      // Handle successful signup
    }, 2000);
  };

  const handleGoogleSignup = () => {
    // Google signup handler (coming soon)
    console.log('Google signup clicked');
  };

  return (
    <div className="min-h-screen bg-hero-pattern relative overflow-hidden">
      {/* Fixed Header Spacer */}
      <div className="h-16"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-accent-400/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-neon-purple/10 rounded-full blur-xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent-400/20 rounded-full blur-lg animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-neon-purple/15 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>
        
        {/* Floating Icons */}
        <div className="absolute top-32 right-1/4 w-12 h-12 text-accent-400/20 animate-float">
          <TrendingUp className="w-full h-full" />
        </div>
        <div className="absolute bottom-32 left-1/3 w-10 h-10 text-neon-purple/20 animate-float" style={{animationDelay: '1.5s'}}>
          <Zap className="w-full h-full" />
        </div>
        <div className="absolute top-1/4 left-1/5 w-8 h-8 text-accent-400/20 animate-float" style={{animationDelay: '0.5s'}}>
          <Brain className="w-full h-full" />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative min-h-screen flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          
          {/* Header */}
          <div className="text-center mb-8 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent">
                Join Katalisia –
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Start Growing Smarter Today
              </span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Create your account and unlock AI-powered insights, campaigns, and smart monetization tools.
            </p>
          </div>

          {/* Signup Form */}
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-6 border border-secondary-700 hover:border-accent-400/50 transition-all duration-300 shadow-xl animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Account Type Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  I am a *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleAccountTypeChange('creator')}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 group ${
                      formData.accountType === 'creator'
                        ? 'border-accent-500 bg-accent-500/10 text-white shadow-neon'
                        : 'border-secondary-600 bg-secondary-700 text-gray-400 hover:border-secondary-500 hover:text-white'
                    }`}
                  >
                    <User className="w-6 h-6 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-base font-semibold">Creator</div>
                    <div className="text-xs mt-1 opacity-80">Grow & Monetize</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAccountTypeChange('brand')}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 group ${
                      formData.accountType === 'brand'
                        ? 'border-primary-500 bg-primary-500/10 text-white shadow-purple-neon'
                        : 'border-secondary-600 bg-secondary-700 text-gray-400 hover:border-secondary-500 hover:text-white'
                    }`}
                  >
                    <Building className="w-6 h-6 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-base font-semibold">Brand</div>
                    <div className="text-xs mt-1 opacity-80">Launch Campaigns</div>
                  </button>
                </div>
              </div>

              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 bg-secondary-700 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-secondary-500 ${
                      errors.firstName 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
                        : 'border-secondary-600 focus:border-accent-500 focus:ring-accent-500/20'
                    }`}
                    placeholder="First name"
                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                  />
                  {errors.firstName && (
                    <p id="firstName-error" className="mt-1 text-xs text-red-400" role="alert">
                      {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 py-3 bg-secondary-700 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-secondary-500 ${
                      errors.lastName 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
                        : 'border-secondary-600 focus:border-accent-500 focus:ring-accent-500/20'
                    }`}
                    placeholder="Last name"
                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                  />
                  {errors.lastName && (
                    <p id="lastName-error" className="mt-1 text-xs text-red-400" role="alert">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address *
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-accent-400 transition-colors" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className={`w-full pl-10 pr-4 py-3 bg-secondary-700 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-secondary-500 ${
                      errors.email 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
                        : 'border-secondary-600 focus:border-accent-500 focus:ring-accent-500/20'
                    }`}
                    placeholder="your@email.com"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                </div>
                {errors.email && (
                  <p id="email-error" className="mt-1 text-xs text-red-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Phone Number
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400 group-focus-within:text-accent-400 transition-colors" />
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 transition-all duration-300 hover:border-secondary-500"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              {/* Account Name */}
              <div>
                <label htmlFor="accountName" className="block text-sm font-medium text-gray-300 mb-2">
                  {formData.accountType === 'creator' ? 'Creator Handle' : 'Brand Name'} *
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    {formData.accountType === 'creator' ? (
                      <User className="h-5 w-5 text-gray-400 group-focus-within:text-accent-400 transition-colors" />
                    ) : (
                      <Building className="h-5 w-5 text-gray-400 group-focus-within:text-primary-400 transition-colors" />
                    )}
                  </div>
                  <input
                    type="text"
                    id="accountName"
                    name="accountName"
                    value={formData.accountName}
                    onChange={handleInputChange}
                    required
                    className={`w-full pl-10 pr-4 py-3 bg-secondary-700 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-secondary-500 ${
                      errors.accountName 
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
                        : 'border-secondary-600 focus:border-accent-500 focus:ring-accent-500/20'
                    }`}
                    placeholder={formData.accountType === 'creator' ? 'Your unique creator name' : 'Your brand or company name'}
                    aria-describedby={errors.accountName ? 'accountName-error' : undefined}
                  />
                </div>
                {errors.accountName && (
                  <p id="accountName-error" className="mt-1 text-xs text-red-400" role="alert">
                    {errors.accountName}
                  </p>
                )}
              </div>

              {/* Password Fields */}
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                    Password *
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-accent-400 transition-colors" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      className={`w-full pl-10 pr-12 py-3 bg-secondary-700 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-secondary-500 ${
                        errors.password 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
                          : 'border-secondary-600 focus:border-accent-500 focus:ring-accent-500/20'
                      }`}
                      placeholder="Create a strong password"
                      aria-describedby={errors.password ? 'password-error' : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p id="password-error" className="mt-1 text-xs text-red-400" role="alert">
                      {errors.password}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                    Confirm Password *
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-accent-400 transition-colors" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      className={`w-full pl-10 pr-12 py-3 bg-secondary-700 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-secondary-500 ${
                        errors.confirmPassword 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
                          : 'border-secondary-600 focus:border-accent-500 focus:ring-accent-500/20'
                      }`}
                      placeholder="Confirm your password"
                      aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p id="confirmPassword-error" className="mt-1 text-xs text-red-400" role="alert">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              {/* Terms Agreement */}
              <div>
                <div className="flex items-start">
                  <input
                    id="agreeToTerms"
                    name="agreeToTerms"
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    required
                    className={`h-4 w-4 text-accent-500 focus:ring-accent-500 border rounded bg-secondary-700 mt-1 transition-colors flex-shrink-0 ${
                      errors.agreeToTerms ? 'border-red-500' : 'border-secondary-600'
                    }`}
                    aria-describedby={errors.agreeToTerms ? 'terms-error' : undefined}
                  />
                  <label htmlFor="agreeToTerms" className="ml-3 block text-sm text-gray-300 leading-relaxed">
                    I agree to the{' '}
                    <Link to="/terms" className="text-accent-400 hover:text-accent-300 transition-colors font-medium underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/privacy" className="text-accent-400 hover:text-accent-300 transition-colors font-medium underline">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
                {errors.agreeToTerms && (
                  <p id="terms-error" className="mt-1 text-xs text-red-400" role="alert">
                    {errors.agreeToTerms}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                variant="accent" 
                size="lg" 
                className="w-full group" 
                loading={isLoading}
                disabled={isLoading}
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
                {!isLoading && <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />}
              </Button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-secondary-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-secondary-800 text-gray-400">OR CONTINUE WITH</span>
                </div>
              </div>

              {/* Google Signup */}
              <Button 
                type="button"
                variant="outline" 
                size="lg" 
                className="w-full group opacity-60 cursor-not-allowed"
                onClick={handleGoogleSignup}
                disabled={true}
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign up with Google
                <span className="ml-2 text-xs text-gray-500">(Coming Soon)</span>
              </Button>

              {/* Login Link */}
              <div className="text-center pt-4">
                <p className="text-gray-400">
                  Already have an account?{' '}
                  <Link to="/login" className="text-accent-400 hover:text-accent-300 font-medium transition-colors group">
                    Login here
                    <ArrowRight className="w-4 h-4 ml-1 inline group-hover:translate-x-1 transition-transform" />
                  </Link>
                </p>
              </div>
            </form>
          </div>

          {/* Why Katalisia Section */}
          <div className="mt-8 bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="text-center mb-6">
              <div className="flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-yellow-400 mr-2" />
                <h3 className="text-lg font-semibold text-white">Why Katalisia?</h3>
              </div>
              <p className="text-white/80 text-sm mb-6">
                Join 10,000+ users already growing with us.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 text-center">
              <div className="group">
                <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6 text-accent-400" />
                </div>
                <p className="text-sm text-white/70 font-medium">📊 AI-Powered Insights</p>
              </div>
              <div className="group">
                <div className="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <DollarSign className="w-6 h-6 text-neon-purple" />
                </div>
                <p className="text-sm text-white/70 font-medium">💰 Monetization Opportunities</p>
              </div>
              <div className="group">
                <div className="w-12 h-12 bg-accent-500/20 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-accent-400" />
                </div>
                <p className="text-sm text-white/70 font-medium">🚀 Campaign Collaborations</p>
              </div>
            </div>
          </div>

          {/* Security Badges */}
          <div className="mt-6 flex items-center justify-center space-x-8 text-center animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <div className="flex items-center text-sm text-white/60">
              <Shield className="w-4 h-4 mr-2 text-green-400" />
              <span>Secure Signup</span>
            </div>
            <div className="flex items-center text-sm text-white/60">
              <Brain className="w-4 h-4 mr-2 text-accent-400" />
              <span>AI-Driven</span>
            </div>
            <div className="flex items-center text-sm text-white/60">
              <Globe className="w-4 h-4 mr-2 text-neon-purple" />
              <span>Trusted Worldwide</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;