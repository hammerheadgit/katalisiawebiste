import React, { useState, useEffect, useRef } from 'react';
import { Users, Target, TrendingUp, Zap } from 'lucide-react';

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    creators: 0,
    campaigns: 0,
    engagement: 0,
    growth: 0
  });
  const sectionRef = useRef<HTMLDivElement>(null);

  const finalCounts = {
    creators: 10000,
    campaigns: 500,
    engagement: 30,
    growth: 98
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        creators: Math.floor(finalCounts.creators * easeOut),
        campaigns: Math.floor(finalCounts.campaigns * easeOut),
        engagement: Math.floor(finalCounts.engagement * easeOut),
        growth: Math.floor(finalCounts.growth * easeOut)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts(finalCounts);
      }
    }, stepDuration);
  };

  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      value: counts.creators.toLocaleString(),
      suffix: '+',
      label: 'Creators Empowered',
      color: 'from-accent-400 to-neon-purple',
      tooltip: 'Active creators using our platform monthly'
    },
    {
      icon: <Target className="w-8 h-8" />,
      value: counts.campaigns.toLocaleString(),
      suffix: '+',
      label: 'Brand Campaigns Launched',
      color: 'from-neon-purple to-primary-600',
      tooltip: 'Successful campaigns completed this year'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      value: counts.engagement,
      suffix: '%',
      label: 'Engagement Boost',
      color: 'from-accent-400 to-neon-purple',
      tooltip: 'Compared to previous campaign benchmarks'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      value: counts.growth,
      suffix: '%',
      label: 'Success Rate',
      color: 'from-neon-purple to-accent-400',
      tooltip: 'Campaigns meeting or exceeding ROI targets'
    }
  ];

  return (
    <section id="stats" ref={sectionRef} className="py-24 bg-secondary-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-1/4 w-64 h-64 bg-accent-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-1/4 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Powering Success
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 to-neon-purple bg-clip-text text-transparent">
              Across the Platform
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Real numbers from our growing community of creators and brands
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Tooltip */}
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-secondary-800 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-10 border border-accent-400/30">
                {stat.tooltip}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-secondary-800"></div>
              </div>

              <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon group-hover:shadow-neon-lg transition-all duration-300 group-hover:scale-110`}>
                <span className="text-white">{stat.icon}</span>
              </div>
              <div className={`text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent animate-counter`}>
                {stat.value}{stat.suffix}
              </div>
              <div className="text-white/70 font-medium text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;