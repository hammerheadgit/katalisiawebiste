import React, { useState } from 'react';
import { Menu, Calendar, Filter, Download, Bell, Search, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
  userName: string;
  userAvatar: string;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, userName, userAvatar }) => {
  const [dateRange, setDateRange] = useState('Last 7 days');
  const [platform, setPlatform] = useState('All Channels');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const notifications = [
    { id: 1, title: 'New campaign invite', message: 'Tech Brand wants to collaborate', time: '2 hours ago', unread: true },
    { id: 2, title: 'Content suggestion', message: 'Try posting about trending topic: AI tools', time: '5 hours ago', unread: true },
    { id: 3, title: 'Performance alert', message: 'Your latest video is trending!', time: '1 day ago', unread: false },
  ];

  return (
    <header className="bg-secondary-900 border-b border-secondary-800 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg hover:bg-secondary-800 transition-colors text-white/70 hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="ml-4">
            <h1 className="text-2xl font-bold text-white">Creator Suite</h1>
            <p className="text-sm text-white/70">Track your content performance and audience insights</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-secondary-800 border border-secondary-700 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20 w-48"
            />
          </div>

          {/* Global Filters */}
          <div className="flex items-center space-x-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 bg-secondary-800 border border-secondary-700 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
            >
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Custom</option>
            </select>

            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="px-3 py-2 bg-secondary-800 border border-secondary-700 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500/20"
            >
              <option>All Channels</option>
              <option>YouTube</option>
              <option>Instagram</option>
              <option>TikTok</option>
            </select>

            <button className="p-2 border border-secondary-700 rounded-lg hover:bg-secondary-800 transition-colors text-white/70 hover:text-white">
              <Filter className="w-4 h-4" />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button className="p-2 text-white/70 hover:text-white hover:bg-secondary-800 rounded-lg transition-colors">
              <Download className="w-5 h-5" />
            </button>
            
            {/* Notifications */}
            <div className="relative">
              <button 
                className="p-2 text-white/70 hover:text-white hover:bg-secondary-800 rounded-lg transition-colors relative"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent-400 rounded-full"></span>
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-secondary-800 border border-secondary-700 rounded-lg shadow-lg z-10">
                  <div className="p-3 border-b border-secondary-700">
                    <h3 className="font-semibold text-white">Notifications</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map(notification => (
                      <div 
                        key={notification.id} 
                        className={`p-3 border-b border-secondary-700 hover:bg-secondary-700/50 transition-colors ${notification.unread ? 'bg-secondary-700/20' : ''}`}
                      >
                        <div className="flex items-start">
                          <div className="flex-1">
                            <h4 className="font-medium text-white text-sm">{notification.title}</h4>
                            <p className="text-white/70 text-xs mt-1">{notification.message}</p>
                            <p className="text-white/50 text-xs mt-2">{notification.time}</p>
                          </div>
                          {notification.unread && (
                            <div className="w-2 h-2 bg-accent-400 rounded-full mt-1"></div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t border-secondary-700">
                    <button className="text-accent-400 hover:text-accent-300 text-sm font-medium">
                      View All Notifications
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* User Menu */}
            <div className="relative">
              <button 
                className="flex items-center space-x-2 hover:bg-secondary-800 rounded-lg p-1 transition-colors"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <img 
                  src={userAvatar} 
                  alt={userName}
                  className="w-8 h-8 rounded-full object-cover border border-secondary-700" 
                />
                <ChevronDown className="w-4 h-4 text-white/70" />
              </button>
              
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-secondary-800 border border-secondary-700 rounded-lg shadow-lg z-10">
                  <div className="p-3 border-b border-secondary-700">
                    <p className="font-medium text-white text-sm">{userName}</p>
                    <p className="text-white/70 text-xs">demo@creator.com</p>
                  </div>
                  <div>
                    <button className="w-full text-left p-3 hover:bg-secondary-700/50 transition-colors text-white/70 hover:text-white text-sm">
                      Profile Settings
                    </button>
                    <button className="w-full text-left p-3 hover:bg-secondary-700/50 transition-colors text-white/70 hover:text-white text-sm">
                      Account Settings
                    </button>
                    <button className="w-full text-left p-3 hover:bg-secondary-700/50 transition-colors text-white/70 hover:text-white text-sm">
                      Help Center
                    </button>
                    <button className="w-full text-left p-3 hover:bg-secondary-700/50 transition-colors text-red-400 hover:text-red-300 text-sm border-t border-secondary-700">
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;