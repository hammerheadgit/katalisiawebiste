import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart3, 
  Users, 
  FileText, 
  Settings,
  LogOut,
  Zap,
  Handshake,
  Mail
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onLogout }) => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/creator-suite/dashboard' },
    { icon: BarChart3, label: 'Performance Overview', path: '/creator-suite/performance-overview' },
    { icon: Users, label: 'Audience Insights', path: '/creator-suite/audience-insights' },
    { icon: FileText, label: 'Content Analysis', path: '/creator-suite/content-analysis' },
    { icon: Handshake, label: 'Campaigns', path: '/creator-suite/campaigns' },
    { icon: Mail, label: 'Invites', path: '/creator-suite/invites' },
    { icon: Settings, label: 'Settings', path: '/creator-suite/settings' },
  ];

  return (
    <div className={`bg-secondary-950 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-16'} flex flex-col border-r border-secondary-800`}>
      {/* Logo */}
      <div className="p-4 border-b border-secondary-800">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center shadow-neon">
            <Zap className="w-6 h-6 text-white" />
          </div>
          {isOpen && (
            <div className="ml-3">
              <h1 className="font-bold text-lg">Creator Suite</h1>
              <p className="text-xs text-accent-400">creator-suite.katalisia.com</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center p-3 rounded-lg transition-all duration-300 ${
                    isActive 
                      ? 'bg-accent-400 text-white shadow-neon' 
                      : 'text-white/70 hover:bg-secondary-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {isOpen && <span className="ml-3">{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-secondary-800">
        <button 
          onClick={onLogout}
          className="flex items-center p-3 rounded-lg text-white/70 hover:bg-secondary-800 hover:text-white transition-all duration-300 w-full"
        >
          <LogOut className="w-5 h-5" />
          {isOpen && <span className="ml-3">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;