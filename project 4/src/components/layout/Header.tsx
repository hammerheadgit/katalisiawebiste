import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, BarChart3, DollarSign, TrendingUp, Target, Users, Megaphone } from 'lucide-react';
import Logo from '../ui/Logo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  const location = useLocation();
  
  // Refs for dropdown timing
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Clear timeout on component unmount
  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleDropdownToggle = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  // Enhanced hover handlers with timing
  const handleMouseEnter = (dropdown: string) => {
    // Clear any existing timeout
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    
    setHoveredDropdown(dropdown);
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    // Set a delay before hiding the dropdown
    dropdownTimeoutRef.current = setTimeout(() => {
      setHoveredDropdown(null);
      setActiveDropdown(null);
    }, 200); // 200ms delay
  };

  const handleDropdownMouseEnter = () => {
    // Clear timeout when entering dropdown area
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
  };

  const handleDropdownMouseLeave = () => {
    // Set timeout when leaving dropdown area
    dropdownTimeoutRef.current = setTimeout(() => {
      setHoveredDropdown(null);
      setActiveDropdown(null);
    }, 200);
  };

  const handleDropdownItemClick = () => {
    // Immediately hide dropdown when item is clicked
    setActiveDropdown(null);
    setHoveredDropdown(null);
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
  };

  // Handle clicks outside dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      let isInsideDropdown = false;
      
      // Check if click is inside any dropdown
      Object.values(dropdownRefs.current).forEach(ref => {
        if (ref && ref.contains(target)) {
          isInsideDropdown = true;
        }
      });
      
      if (!isInsideDropdown) {
        setActiveDropdown(null);
        setHoveredDropdown(null);
        if (dropdownTimeoutRef.current) {
          clearTimeout(dropdownTimeoutRef.current);
          dropdownTimeoutRef.current = null;
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Function to check if a nav item should be active
  const isNavItemActive = (path: string, label: string) => {
    // Exact match for home
    if (path === '/' && location.pathname === '/') {
      return true;
    }
    
    // For other pages, check if current path starts with the nav path (excluding home)
    if (path !== '/' && location.pathname.startsWith(path)) {
      return true;
    }
    
    // Special cases for grouped pages
    if (label === 'For Creators' && (location.pathname === '/creators' || location.pathname === '/signup')) {
      return true;
    }
    
    if (label === 'For Brands' && (location.pathname === '/brands' || location.pathname === '/signup')) {
      return true;
    }
    
    if (label === 'Resources' && (location.pathname === '/blog' || location.pathname === '/case-studies' || location.pathname === '/resources')) {
      return true;
    }
    
    return false;
  };

  const navItems = [
    { label: 'Home', path: '/' },
    {
      label: 'For Creators',
      path: '/creators',
      icon: <TrendingUp className="w-4 h-4" />
    },
    {
      label: 'For Brands',
      path: '/brands',
      icon: <Megaphone className="w-4 h-4" />
    },
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Resources', path: '/resources' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-nav-gradient/95 backdrop-blur-md shadow-lg shadow-neon-blue/20' 
        : 'bg-nav-gradient/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center group">
              <Logo size="header" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = isNavItemActive(item.path, item.label);
              
              return (
                <div key={item.label} className="relative">
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-2 transition-all duration-300 font-medium py-2 ${
                      isActive 
                        ? 'text-accent-400 drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]' 
                        : 'text-white/90 hover:text-accent-400 hover:drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              to="/login"
              className={`transition-all duration-300 font-medium ${
                location.pathname === '/login'
                  ? 'text-accent-400 drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]'
                  : 'text-white/90 hover:text-accent-400'
              }`}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
                location.pathname === '/signup'
                  ? 'bg-accent-500 text-white shadow-neon-lg'
                  : 'bg-accent-400 hover:bg-accent-500 text-white hover:shadow-neon animate-neon-pulse'
              }`}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-white/90 hover:text-accent-400 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-secondary-900/98 backdrop-blur-md border-t border-accent-400/30">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => {
              const isActive = isNavItemActive(item.path, item.label);
              
              return (
                <div key={item.label}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-2 transition-colors py-2 font-medium ${
                      isActive
                        ? 'text-accent-400 drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]'
                        : 'text-white/90 hover:text-accent-400'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            })}
            <div className="border-t border-accent-400/30 pt-4 space-y-3">
              <Link
                to="/login"
                className={`block transition-colors py-2 font-medium ${
                  location.pathname === '/login'
                    ? 'text-accent-400 drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]'
                    : 'text-white/90 hover:text-accent-400'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className={`block w-full px-6 py-3 rounded-lg font-semibold text-center transition-all duration-300 ${
                  location.pathname === '/signup'
                    ? 'bg-accent-500 text-white shadow-neon-lg'
                    : 'bg-accent-400 hover:bg-accent-500 text-white hover:shadow-neon'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;