import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Shield, Brain, Globe, Sparkles, CheckCircle, ArrowRight, Zap, TrendingUp } from 'lucide-react';
import Button from '../components/ui/Button';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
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

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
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
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      console.log('Login:', formData);
      // Handle successful login
    }, 1500);
  };

  const handleGoogleLogin = () => {
    // Google login handler (coming soon)
    console.log('Google login clicked');
  };

  return (
    <div className="min-h-screen bg-hero-pattern flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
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

      <div className="relative w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center animate-fade-in-up">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent">
                Welcome Back to Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
                Growth Engine!
              </span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Sign in to your Katalisia dashboard and access AI-powered insights, campaigns, and smart monetization tools.
            </p>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-secondary-800/50 backdrop-blur-sm rounded-2xl p-6 border border-secondary-700 hover:border-accent-400/50 transition-all duration-300 shadow-xl animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-accent-400 transition-colors" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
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
                <p id="email-error" className="mt-2 text-sm text-red-400" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-accent-400 transition-colors" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-12 py-3 bg-secondary-700 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 hover:border-secondary-500 ${
                    errors.password 
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
                      : 'border-secondary-600 focus:border-accent-500 focus:ring-accent-500/20'
                  }`}
                  placeholder="Enter your password"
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
                <p id="password-error" className="mt-2 text-sm text-red-400" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="rememberMe"
                  name="rememberMe"
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-accent-500 focus:ring-accent-500 border-secondary-600 rounded bg-secondary-700 transition-colors"
                />
                <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-300 hover:text-white transition-colors cursor-pointer">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <Link to="/forgot-password" className="text-accent-400 hover:text-accent-300 transition-colors font-medium">
                  Forgot your password?
                </Link>
              </div>
            </div>

            {/* Login Button */}
            <Button 
              type="submit" 
              variant="accent" 
              size="lg" 
              className="w-full group" 
              loading={isLoading}
              disabled={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Login'}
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

            {/* Google Login */}
            <Button 
              type="button"
              variant="outline" 
              size="lg" 
              className="w-full group opacity-60 cursor-not-allowed"
              onClick={handleGoogleLogin}
              disabled={true}
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Login with Google
              <span className="ml-2 text-xs text-gray-500">(Coming Soon)</span>
            </Button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-400">
              Don't have an account?{' '}
              <Link to="/signup" className="text-accent-400 hover:text-accent-300 font-medium transition-colors group">
                Sign up now
                <ArrowRight className="w-4 h-4 ml-1 inline group-hover:translate-x-1 transition-transform" />
              </Link>
            </p>
          </div>
        </div>

        {/* Why Join Katalisia Banner */}
        <div className="bg-secondary-800/30 backdrop-blur-sm rounded-xl p-6 border border-accent-400/30 text-center animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-accent-400 mr-2 animate-pulse" />
            <h3 className="text-lg font-semibold text-white">Why Join Katalisia?</h3>
          </div>
          <p className="text-white/80 text-sm mb-4">
            Get AI-powered analytics, brand campaigns, and personalized growth paths. 10,000+ creators already growing with us.
          </p>
          
          {/* Feature Highlights */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="group">
              <div className="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                <Brain className="w-5 h-5 text-accent-400" />
              </div>
              <p className="text-xs text-white/70">AI-Driven</p>
            </div>
            <div className="group">
              <div className="w-10 h-10 bg-neon-purple/20 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                <Shield className="w-5 h-5 text-neon-purple" />
              </div>
              <p className="text-xs text-white/70">Secure Login</p>
            </div>
            <div className="group">
              <div className="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                <Globe className="w-5 h-5 text-accent-400" />
              </div>
              <p className="text-xs text-white/70">Trusted Worldwide</p>
            </div>
          </div>
        </div>

        {/* Security Badges */}
        <div className="flex items-center justify-center space-x-6 text-center animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <div className="flex items-center text-xs text-white/60">
            <Shield className="w-4 h-4 mr-1 text-green-400" />
            <span>Secure Login</span>
          </div>
          <div className="flex items-center text-xs text-white/60">
            <Brain className="w-4 h-4 mr-1 text-accent-400" />
            <span>AI-Driven</span>
          </div>
          <div className="flex items-center text-xs text-white/60">
            <Globe className="w-4 h-4 mr-1 text-neon-purple" />
            <span>Trusted Worldwide</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <Link 
            to="/" 
            className="text-center py-3 px-4 bg-secondary-800/30 backdrop-blur-sm rounded-lg border border-secondary-700 hover:border-accent-400/50 transition-all duration-300 group"
          >
            <div className="text-xs text-white/70 group-hover:text-accent-400 transition-colors">Home</div>
          </Link>
          <Link 
            to="/pricing" 
            className="text-center py-3 px-4 bg-secondary-800/30 backdrop-blur-sm rounded-lg border border-secondary-700 hover:border-accent-400/50 transition-all duration-300 group"
          >
            <div className="text-xs text-white/70 group-hover:text-accent-400 transition-colors">Pricing</div>
          </Link>
          <Link 
            to="/contact" 
            className="text-center py-3 px-4 bg-secondary-800/30 backdrop-blur-sm rounded-lg border border-secondary-700 hover:border-accent-400/50 transition-all duration-300 group"
          >
            <div className="text-xs text-white/70 group-hover:text-accent-400 transition-colors">Contact</div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;