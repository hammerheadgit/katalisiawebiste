import React from 'react';
import { BarChart3, Eye, Users, Heart, DollarSign, TrendingUp, Video, Clock, Target, Zap, Calendar, MessageCircle } from 'lucide-react';
import KPICard from '../KPICard';
import Chart from '../Chart';
import DataTable from '../DataTable';

const Dashboard = () => {
  const kpiData = [
    {
      title: 'Total Views',
      value: '2.4M',
      change: 12.5,
      changeType: 'increase' as const,
      icon: <Eye className="w-5 h-5 text-white" />,
      subtitle: 'Last 30 days'
    },
    {
      title: 'Subscribers',
      value: '45.2K',
      change: 8.3,
      changeType: 'increase' as const,
      icon: <Users className="w-5 h-5 text-white" />,
      subtitle: 'New this month'
    },
    {
      title: 'Engagement Rate',
      value: '4.8%',
      change: -2.1,
      changeType: 'decrease' as const,
      icon: <Heart className="w-5 h-5 text-white" />,
      subtitle: 'Average across all content'
    },
    {
      title: 'Revenue',
      value: '$12,450',
      change: 15.7,
      changeType: 'increase' as const,
      icon: <DollarSign className="w-5 h-5 text-white" />,
      subtitle: 'This month'
    }
  ];

  // Sample data for charts
  const viewsData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Views',
        data: [65000, 59000, 80000, 81000, 56000, 85000, 90000],
        borderColor: '#00D4FF',
        backgroundColor: 'rgba(0, 212, 255, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const audienceData = {
    labels: ['18-24', '25-34', '35-44', '45-54', '55+'],
    datasets: [
      {
        label: 'Audience',
        data: [25, 40, 20, 10, 5],
        backgroundColor: [
          'rgba(0, 212, 255, 0.8)',
          'rgba(107, 72, 255, 0.8)',
          'rgba(0, 188, 212, 0.8)',
          'rgba(14, 116, 144, 0.8)',
          'rgba(21, 94, 117, 0.8)'
        ],
        borderColor: [
          'rgba(0, 212, 255, 1)',
          'rgba(107, 72, 255, 1)',
          'rgba(0, 188, 212, 1)',
          'rgba(14, 116, 144, 1)',
          'rgba(21, 94, 117, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const engagementData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Likes',
        data: [4500, 5200, 6800, 7300, 6200, 7800, 8500],
        borderColor: '#00D4FF',
        backgroundColor: 'rgba(0, 212, 255, 0.5)',
        borderWidth: 2
      },
      {
        label: 'Comments',
        data: [1200, 1900, 2300, 2800, 2100, 2500, 3000],
        borderColor: '#6B48FF',
        backgroundColor: 'rgba(107, 72, 255, 0.5)',
        borderWidth: 2
      }
    ]
  };

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Ad Revenue',
        data: [4200, 4900, 5700, 6100, 5800, 6500, 7200],
        backgroundColor: 'rgba(0, 212, 255, 0.7)'
      },
      {
        label: 'Sponsorships',
        data: [2800, 3200, 3800, 4200, 3900, 4500, 5300],
        backgroundColor: 'rgba(107, 72, 255, 0.7)'
      }
    ]
  };

  const topContentData = [
    {
      title: 'How to Create Viral Content in 2024',
      views: '245K',
      engagement: '6.2%',
      revenue: '$1,250',
      date: '2024-01-15'
    },
    {
      title: 'Social Media Analytics Explained',
      views: '189K',
      engagement: '5.8%',
      revenue: '$980',
      date: '2024-01-12'
    },
    {
      title: 'Creator Economy Trends',
      views: '156K',
      engagement: '7.1%',
      revenue: '$850',
      date: '2024-01-10'
    },
    {
      title: 'Building Your Personal Brand',
      views: '134K',
      engagement: '4.9%',
      revenue: '$720',
      date: '2024-01-08'
    }
  ];

  const tableColumns = [
    { key: 'title', label: 'Content Title', sortable: true, width: '40%' },
    { key: 'views', label: 'Views', sortable: true, width: '15%' },
    { key: 'engagement', label: 'Engagement', sortable: true, width: '15%' },
    { key: 'revenue', label: 'Revenue', sortable: true, width: '15%' },
    { key: 'date', label: 'Published', sortable: true, width: '15%' }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-white/70">Welcome back! Here's an overview of your content performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          title="Views Over Time"
          type="area"
          data={viewsData}
          height={300}
        />
        <Chart
          title="Audience Demographics"
          type="doughnut"
          data={audienceData}
          height={300}
        />
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          title="Engagement Trends"
          type="line"
          data={engagementData}
          height={250}
        />
        <Chart
          title="Revenue by Source"
          type="bar"
          data={revenueData}
          height={250}
        />
      </div>

      {/* Top Performing Content */}
      <DataTable
        title="Top Performing Content"
        columns={tableColumns}
        data={topContentData}
      />

      {/* Insights Section */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">AI-Powered Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <TrendingUp className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Growth Opportunity</h4>
            </div>
            <p className="text-white/70 text-sm">Your short-form content is outperforming long-form by 35%. Consider creating more shorts this week.</p>
          </div>
          <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Clock className="w-5 h-5 text-neon-purple mr-2" />
              <h4 className="font-semibold text-white">Optimal Timing</h4>
            </div>
            <p className="text-white/70 text-sm">Publishing between 6-8 PM on Tuesdays and Thursdays generates 22% higher engagement.</p>
          </div>
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Target className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Audience Insight</h4>
            </div>
            <p className="text-white/70 text-sm">Tech-focused content resonates most with your 25-34 age demographic. Explore more tech topics.</p>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Upcoming Events</h3>
          <button className="text-sm text-accent-400 hover:text-accent-300 transition-colors">View All</button>
        </div>
        <div className="space-y-4">
          <div className="flex items-start space-x-4 p-4 bg-secondary-700/30 rounded-lg">
            <div className="w-12 h-12 bg-accent-400/20 rounded-lg flex items-center justify-center text-accent-400">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-medium text-white">Campaign Deadline</h4>
              <p className="text-white/70 text-sm">Tech Brand Collaboration - Content Due</p>
              <p className="text-white/50 text-xs mt-1">Tomorrow, 5:00 PM</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-4 bg-secondary-700/30 rounded-lg">
            <div className="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center text-neon-purple">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-medium text-white">Brand Meeting</h4>
              <p className="text-white/70 text-sm">New Sponsorship Discussion - Lifestyle Brand</p>
              <p className="text-white/50 text-xs mt-1">July 15, 2:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;