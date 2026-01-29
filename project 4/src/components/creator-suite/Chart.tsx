import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartProps {
  title: string;
  type: 'line' | 'bar' | 'doughnut' | 'area';
  data: any;
  height?: number;
  showLegend?: boolean;
}

const Chart: React.FC<ChartProps> = ({ 
  title, 
  type, 
  data, 
  height = 300, 
  showLegend = true 
}) => {
  // Default options for all chart types
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: showLegend,
        position: 'bottom' as const,
        labels: {
          color: 'rgba(255, 255, 255, 0.7)',
          font: {
            size: 12
          },
          padding: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(30, 41, 59, 0.9)',
        titleColor: 'rgba(255, 255, 255, 0.9)',
        bodyColor: 'rgba(255, 255, 255, 0.7)',
        borderColor: 'rgba(0, 212, 255, 0.3)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          size: 13
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)'
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)'
        }
      }
    }
  };

  // Specific options for doughnut chart
  const doughnutOptions = {
    ...defaultOptions,
    cutout: '70%',
    scales: undefined
  };

  // Render the appropriate chart based on type
  const renderChart = () => {
    switch (type) {
      case 'line':
        return <Line data={data} options={defaultOptions} height={height} />;
      case 'bar':
        return <Bar data={data} options={defaultOptions} height={height} />;
      case 'doughnut':
        return <Doughnut data={data} options={doughnutOptions} height={height} />;
      case 'area':
        // Area chart is a line chart with fill
        return <Line data={data} options={defaultOptions} height={height} />;
      default:
        return <div className="flex items-center justify-center h-full text-white/50">Chart type not supported</div>;
    }
  };

  return (
    <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 hover:border-accent-400/50 p-6 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <div className="flex items-center space-x-2">
          <button className="text-sm text-white/70 hover:text-accent-400 transition-colors">View Details</button>
        </div>
      </div>
      
      <div style={{ height }}>
        {renderChart()}
      </div>
    </div>
  );
};

export default Chart;