import React, { useState } from 'react';
import { User, Mail, Phone, Globe, Bell, Shield, Link, Youtube, Instagram, BookText as TikTok, Twitter, DollarSign, CreditCard, CheckCircle } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  
  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { id: 'account', label: 'Account', icon: <Shield className="w-5 h-5" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
    { id: 'connections', label: 'Connections', icon: <Link className="w-5 h-5" /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard className="w-5 h-5" /> }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-white/70">Manage your account preferences and connections</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-secondary-700">
        <div className="flex space-x-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-accent-400 text-accent-400'
                  : 'border-transparent text-white/70 hover:text-white hover:border-secondary-600'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Profile Settings */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Profile Information</h3>
            
            <div className="flex flex-col md:flex-row gap-8">
              {/* Profile Picture */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-secondary-700"
                  />
                  <button className="absolute bottom-0 right-0 bg-accent-400 hover:bg-accent-500 text-white p-2 rounded-full transition-colors">
                    <User className="w-4 h-4" />
                  </button>
                </div>
                <button className="text-sm text-accent-400 hover:text-accent-300 transition-colors">
                  Change Photo
                </button>
              </div>
              
              {/* Form Fields */}
              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Demo"
                      className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Creator"
                      className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Display Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Demo Creator"
                    className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Bio
                  </label>
                  <textarea
                    rows={4}
                    defaultValue="Tech content creator focused on gadget reviews, tutorials, and tech news. Passionate about making technology accessible to everyone."
                    className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20 resize-none"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <div className="flex">
                      <div className="w-10 h-10 bg-secondary-600 flex items-center justify-center rounded-l-lg border border-secondary-600">
                        <Mail className="w-5 h-5 text-white/70" />
                      </div>
                      <input
                        type="email"
                        defaultValue="demo@creator.com"
                        className="flex-1 px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-r-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Phone
                    </label>
                    <div className="flex">
                      <div className="w-10 h-10 bg-secondary-600 flex items-center justify-center rounded-l-lg border border-secondary-600">
                        <Phone className="w-5 h-5 text-white/70" />
                      </div>
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="flex-1 px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-r-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Location
                  </label>
                  <div className="flex">
                    <div className="w-10 h-10 bg-secondary-600 flex items-center justify-center rounded-l-lg border border-secondary-600">
                      <Globe className="w-5 h-5 text-white/70" />
                    </div>
                    <input
                      type="text"
                      defaultValue="New Delhi, India"
                      className="flex-1 px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-r-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                    />
                  </div>
                </div>
                
                <div className="pt-4">
                  <button className="bg-accent-400 hover:bg-accent-500 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Content Preferences</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Primary Content Category
                </label>
                <select className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20">
                  <option>Technology</option>
                  <option>Gaming</option>
                  <option>Lifestyle</option>
                  <option>Education</option>
                  <option>Entertainment</option>
                  <option>Travel</option>
                  <option>Fitness</option>
                  <option>Food</option>
                  <option>Fashion</option>
                  <option>Beauty</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Secondary Categories (Select up to 3)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Gaming', 'Education', 'Entertainment', 'Travel', 'Fitness', 'Food'].map((category) => (
                    <div key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`category-${category}`}
                        className="h-4 w-4 text-accent-500 focus:ring-accent-500 border-secondary-600 rounded bg-secondary-700"
                      />
                      <label htmlFor={`category-${category}`} className="ml-2 text-sm text-white/70">
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Content Types
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Tutorials', 'Reviews', 'Vlogs', 'Shorts', 'Live Streams', 'Podcasts'].map((type) => (
                    <div key={type} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`type-${type}`}
                        className="h-4 w-4 text-accent-500 focus:ring-accent-500 border-secondary-600 rounded bg-secondary-700"
                        defaultChecked={['Tutorials', 'Reviews', 'Shorts'].includes(type)}
                      />
                      <label htmlFor={`type-${type}`} className="ml-2 text-sm text-white/70">
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="pt-4">
                <button className="bg-accent-400 hover:bg-accent-500 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  Save Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Account Settings */}
      {activeTab === 'account' && (
        <div className="space-y-6">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Account Security</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-medium text-white mb-4">Change Password</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                      placeholder="Enter your current password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-secondary-700 border border-secondary-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <div>
                    <button className="bg-accent-400 hover:bg-accent-500 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                      Update Password
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-secondary-700">
                <h4 className="text-base font-medium text-white mb-4">Two-Factor Authentication</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/70 text-sm">Enhance your account security with two-factor authentication</p>
                    <p className="text-white/50 text-xs mt-1">Status: <span className="text-red-400">Not Enabled</span></p>
                  </div>
                  <button className="bg-neon-purple hover:bg-neon-purple/90 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                    Enable 2FA
                  </button>
                </div>
              </div>
              
              <div className="pt-4 border-t border-secondary-700">
                <h4 className="text-base font-medium text-white mb-4">Login Sessions</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-secondary-700/50 rounded-lg">
                    <div>
                      <p className="text-white text-sm font-medium">Current Session</p>
                      <p className="text-white/50 text-xs">Chrome on Windows • New Delhi, India</p>
                    </div>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Active Now</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-secondary-700/50 rounded-lg">
                    <div>
                      <p className="text-white text-sm font-medium">Mobile App</p>
                      <p className="text-white/50 text-xs">iPhone 13 • New Delhi, India</p>
                    </div>
                    <span className="px-2 py-1 bg-secondary-600 text-white/50 text-xs rounded-full">3 days ago</span>
                  </div>
                </div>
                <button className="mt-3 text-sm text-red-400 hover:text-red-300 transition-colors">
                  Log Out All Other Sessions
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Privacy Settings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Profile Visibility</p>
                  <p className="text-white/70 text-sm">Control who can see your profile information</p>
                </div>
                <select className="px-3 py-2 bg-secondary-700 border border-secondary-600 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20">
                  <option>Public</option>
                  <option>Private</option>
                  <option>Brands Only</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Analytics Sharing</p>
                  <p className="text-white/70 text-sm">Share your analytics with verified brands</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Campaign Discoverability</p>
                  <p className="text-white/70 text-sm">Allow brands to discover you for campaigns</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                </label>
              </div>
              
              <div className="pt-4">
                <button className="bg-accent-400 hover:bg-accent-500 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  Save Privacy Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Settings */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Notification Preferences</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-base font-medium text-white mb-4">Email Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Campaign Invites</p>
                      <p className="text-white/70 text-sm">Receive emails when you get new campaign invites</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Performance Alerts</p>
                      <p className="text-white/70 text-sm">Get notified about significant changes in your content performance</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Campaign Updates</p>
                      <p className="text-white/70 text-sm">Receive updates about your active campaigns</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Product Updates</p>
                      <p className="text-white/70 text-sm">Stay informed about new features and platform updates</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="pt-6 border-t border-secondary-700">
                <h4 className="text-base font-medium text-white mb-4">In-App Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Campaign Invites</p>
                      <p className="text-white/70 text-sm">Receive in-app notifications for new campaign invites</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Performance Alerts</p>
                      <p className="text-white/70 text-sm">Get notified about significant changes in your content performance</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Campaign Updates</p>
                      <p className="text-white/70 text-sm">Receive updates about your active campaigns</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-secondary-700 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-accent-500 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-secondary-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-400"></div>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="pt-4">
                <button className="bg-accent-400 hover:bg-accent-500 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  Save Notification Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Connections Settings */}
      {activeTab === 'connections' && (
        <div className="space-y-6">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Connected Platforms</h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-secondary-700/30 rounded-lg">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center text-red-500">
                    <Youtube className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-white font-medium">YouTube</p>
                    <p className="text-white/70 text-sm">Tech Demo Channel</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="flex items-center text-green-400 text-sm mr-4">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Connected
                  </span>
                  <button className="text-white/70 hover:text-white bg-secondary-700 hover:bg-secondary-600 px-3 py-1 rounded-lg text-sm transition-colors">
                    Disconnect
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-secondary-700/30 rounded-lg">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center text-pink-500">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-white font-medium">Instagram</p>
                    <p className="text-white/70 text-sm">@demo_creator</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="flex items-center text-green-400 text-sm mr-4">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Connected
                  </span>
                  <button className="text-white/70 hover:text-white bg-secondary-700 hover:bg-secondary-600 px-3 py-1 rounded-lg text-sm transition-colors">
                    Disconnect
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-secondary-700/30 rounded-lg">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-secondary-600 rounded-lg flex items-center justify-center text-white">
                    <TikTok className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-white font-medium">TikTok</p>
                    <p className="text-white/70 text-sm">Not connected</p>
                  </div>
                </div>
                <button className="text-white bg-accent-400 hover:bg-accent-500 px-3 py-1 rounded-lg text-sm transition-colors">
                  Connect
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-secondary-700/30 rounded-lg">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-secondary-600 rounded-lg flex items-center justify-center text-white">
                    <Twitter className="w-6 h-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-white font-medium">Twitter</p>
                    <p className="text-white/70 text-sm">Not connected</p>
                  </div>
                </div>
                <button className="text-white bg-accent-400 hover:bg-accent-500 px-3 py-1 rounded-lg text-sm transition-colors">
                  Connect
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Data Sync Settings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Auto-Sync Frequency</p>
                  <p className="text-white/70 text-sm">How often to sync data from connected platforms</p>
                </div>
                <select className="px-3 py-2 bg-secondary-700 border border-secondary-600 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20">
                  <option>Every 6 hours</option>
                  <option>Every 12 hours</option>
                  <option>Daily</option>
                  <option>Manual only</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Sync Historical Data</p>
                  <p className="text-white/70 text-sm">Import historical data from connected platforms</p>
                </div>
                <button className="text-white bg-accent-400 hover:bg-accent-500 px-3 py-1 rounded-lg text-sm transition-colors">
                  Sync Now
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">Data Retention</p>
                  <p className="text-white/70 text-sm">How long to keep your analytics data</p>
                </div>
                <select className="px-3 py-2 bg-secondary-700 border border-secondary-600 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20">
                  <option>1 year</option>
                  <option>2 years</option>
                  <option>3 years</option>
                  <option>Forever</option>
                </select>
              </div>
              
              <div className="pt-4">
                <button className="bg-accent-400 hover:bg-accent-500 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  Save Sync Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Billing Settings */}
      {activeTab === 'billing' && (
        <div className="space-y-6">
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Current Plan</h3>
              <span className="px-3 py-1 bg-accent-400/20 text-accent-400 text-sm rounded-full">Growth Plan</span>
            </div>
            
            <div className="bg-secondary-700/30 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-white font-medium">Growth Plan</h4>
                  <p className="text-white/70 text-sm">Advanced analytics and campaign tools</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold text-xl">₹2,000</p>
                  <p className="text-white/70 text-xs">per month</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center text-white/70 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                  <span>Full AI suite with advanced insights</span>
                </div>
                <div className="flex items-center text-white/70 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                  <span>Unlimited social profile connections</span>
                </div>
                <div className="flex items-center text-white/70 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                  <span>Real-time performance analytics</span>
                </div>
                <div className="flex items-center text-white/70 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                  <span>Unlimited campaign invites</span>
                </div>
              </div>
              
              <div className="mt-4 flex space-x-3">
                <button className="bg-accent-400 hover:bg-accent-500 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  Manage Plan
                </button>
                <button className="border border-secondary-600 hover:border-secondary-500 text-white/70 hover:text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  Cancel Plan
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="text-base font-medium text-white mb-4">Billing Information</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-secondary-700/30 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-secondary-600 rounded-lg flex items-center justify-center text-white">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div className="ml-3">
                      <p className="text-white text-sm font-medium">Visa ending in 4242</p>
                      <p className="text-white/50 text-xs">Expires 12/25</p>
                    </div>
                  </div>
                  <button className="text-accent-400 hover:text-accent-300 text-sm transition-colors">
                    Change
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-secondary-700/30 rounded-lg">
                  <div>
                    <p className="text-white text-sm font-medium">Billing Cycle</p>
                    <p className="text-white/50 text-xs">Next billing date: August 15, 2024</p>
                  </div>
                  <button className="text-accent-400 hover:text-accent-300 text-sm transition-colors">
                    Change to Annual
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Payment History</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-white/70 uppercase tracking-wider">Invoice</th>
                  </tr>
                </thead>
                <tbody className="bg-secondary-800 divide-y divide-secondary-700">
                  <tr className="hover:bg-secondary-700/50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">July 15, 2024</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">Growth Plan - Monthly</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">₹2,000</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Paid</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-accent-400 hover:text-accent-300 transition-colors">Download</button>
                    </td>
                  </tr>
                  <tr className="hover:bg-secondary-700/50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">June 15, 2024</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">Growth Plan - Monthly</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">₹2,000</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Paid</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-accent-400 hover:text-accent-300 transition-colors">Download</button>
                    </td>
                  </tr>
                  <tr className="hover:bg-secondary-700/50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">May 15, 2024</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">Growth Plan - Monthly</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">₹2,000</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">Paid</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-accent-400 hover:text-accent-300 transition-colors">Download</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;