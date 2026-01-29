import React, { useState } from 'react';
import { Eye, EyeOff, BarChart3, TrendingUp, Users, Sparkles } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => boolean;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    // Simulate network delay
    setTimeout(() => {
      const success = onLogin(credentials.email, credentials.password);
      
      if (!success) {
        setError('Invalid credentials. Please use demo@creator.com / Creator123!');
      }
      
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-950 to-primary-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="w-8 h-8 text-accent-400 mr-3 animate-pulse" />
            <span className="text-accent-400 font-semibold text-lg">Katalisia Creator Suite</span>
            <Sparkles className="w-8 h-8 text-accent-400 ml-3 animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-white/90 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              Creator Analytics
            </span>
          </h1>
          <p className="text-white/70 text-lg">creator-suite.katalisia.com</p>
        </div>

        {/* Login Form */}
        <div className="bg-secondary-800/50 backdrop-blur-md rounded-2xl p-8 border border-accent-400/30 hover:border-accent-400/50 transition-all duration-300 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={credentials.email}
                onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20"
                placeholder="demo@creator.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 pr-12"
                  placeholder="Creator123!"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3">
                <p className="text-red-200 text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-accent-400 to-neon-purple hover:from-accent-300 hover:to-neon-purple text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-neon hover:shadow-neon-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-secondary-800/30 rounded-lg border border-accent-400/20">
            <p className="text-white/70 text-sm mb-2">Demo Credentials:</p>
            <p className="text-accent-400 text-sm font-mono">demo@creator.com</p>
            <p className="text-accent-400 text-sm font-mono">Creator123!</p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-3 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <p className="text-white/70 text-xs">Growth Analytics</p>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-br from-neon-purple to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-purple-neon group-hover:shadow-purple-neon-lg transition-all duration-300 group-hover:scale-110">
              <Users className="w-6 h-6 text-white" />
            </div>
            <p className="text-white/70 text-xs">Audience Insights</p>
          </div>
          <div className="text-center group">
            <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center mx-auto mb-3 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <p className="text-white/70 text-xs">Performance Metrics</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;