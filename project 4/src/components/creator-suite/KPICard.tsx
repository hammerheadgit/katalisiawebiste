import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: React.ReactNode;
  subtitle?: string;
}

const KPICard: React.FC<KPICardProps> = ({ 
  title, 
  value, 
  change, 
  changeType, 
  icon, 
  subtitle 
}) => {
  const getChangeIcon = () => {
    switch (changeType) {
      case 'increase':
        return <TrendingUp className="w-4 h-4" />;
      case 'decrease':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <Minus className="w-4 h-4" />;
    }
  };

  const getChangeColor = () => {
    switch (changeType) {
      case 'increase':
        return 'text-green-400 bg-green-400/10';
      case 'decrease':
        return 'text-red-400 bg-red-400/10';
      default:
        return 'text-white/70 bg-secondary-700';
    }
  };

  return (
    <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 hover:border-accent-400/50 p-6 transition-all duration-300 hover:shadow-neon">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-accent-400 to-neon-purple rounded-xl flex items-center justify-center shadow-neon">
          {icon}
        </div>
        <div className={`flex items-center px-2 py-1 rounded-full text-xs font-medium ${getChangeColor()}`}>
          {getChangeIcon()}
          <span className="ml-1">{Math.abs(change)}%</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-medium text-white/70 mb-1">{title}</h3>
        <p className="text-2xl font-bold text-white mb-1">{value}</p>
        {subtitle && <p className="text-xs text-white/50">{subtitle}</p>}
      </div>
    </div>
  );
};

export default KPICard;