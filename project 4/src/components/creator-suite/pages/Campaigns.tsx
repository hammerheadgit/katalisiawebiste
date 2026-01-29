import React from 'react';
import { Handshake, DollarSign, Calendar, Clock, CheckSquare, AlertCircle, BarChart3, Target, TrendingUp } from 'lucide-react';
import KPICard from '../KPICard';
import Chart from '../Chart';
import DataTable from '../DataTable';

const Campaigns = () => {
  const kpiData = [
    {
      title: 'Active Campaigns',
      value: '3',
      change: 50,
      changeType: 'increase' as const,
      icon: <Handshake className="w-5 h-5 text-white" />,
      subtitle: 'Currently running'
    },
    {
      title: 'Campaign Revenue',
      value: '$5,250',
      change: 32.5,
      changeType: 'increase' as const,
      icon: <DollarSign className="w-5 h-5 text-white" />,
      subtitle: 'This month'
    },
    {
      title: 'Avg. Completion',
      value: '92%',
      change: 5.3,
      changeType: 'increase' as const,
      icon: <CheckSquare className="w-5 h-5 text-white" />,
      subtitle: 'Task completion rate'
    },
    {
      title: 'Upcoming Deadlines',
      value: '2',
      change: 0,
      changeType: 'neutral' as const,
      icon: <Calendar className="w-5 h-5 text-white" />,
      subtitle: 'Next 7 days'
    }
  ];

  // Sample data for charts
  const campaignRevenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Campaign Revenue',
        data: [3200, 3800, 4500, 3900, 4800, 5250, 6000],
        borderColor: '#00D4FF',
        backgroundColor: 'rgba(0, 212, 255, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const campaignTypeData = {
    labels: ['Product Reviews', 'Sponsored Content', 'Brand Integrations', 'Affiliate Marketing'],
    datasets: [
      {
        label: 'Campaign Types',
        data: [40, 30, 20, 10],
        backgroundColor: [
          'rgba(0, 212, 255, 0.8)',
          'rgba(107, 72, 255, 0.8)',
          'rgba(0, 188, 212, 0.8)',
          'rgba(14, 116, 144, 0.8)'
        ],
        borderWidth: 1
      }
    ]
  };

  const campaignPerformanceData = {
    labels: ['Tech Brand', 'Lifestyle App', 'Gaming Product', 'Fashion Brand', 'Food Delivery'],
    datasets: [
      {
        label: 'Views',
        data: [85000, 65000, 72000, 58000, 48000],
        backgroundColor: 'rgba(0, 212, 255, 0.7)',
        borderWidth: 1
      },
      {
        label: 'Engagement',
        data: [7200, 5800, 6500, 4900, 3800],
        backgroundColor: 'rgba(107, 72, 255, 0.7)',
        borderWidth: 1
      }
    ]
  };

  const activeCampaignsData = [
    {
      campaign: 'Tech Brand Collaboration',
      brand: 'TechFlow Solutions',
      type: 'Product Review',
      status: 'In Progress',
      deadline: '2024-07-15',
      payment: '$2,500',
      completion: '65%'
    },
    {
      campaign: 'Lifestyle App Integration',
      brand: 'LifeBoost App',
      type: 'Sponsored Content',
      status: 'In Progress',
      deadline: '2024-07-20',
      payment: '$1,800',
      completion: '40%'
    },
    {
      campaign: 'Gaming Peripheral Review',
      brand: 'GameEdge',
      type: 'Product Review',
      status: 'In Progress',
      deadline: '2024-07-25',
      payment: '$1,500',
      completion: '25%'
    }
  ];

  const pastCampaignsData = [
    {
      campaign: 'Fashion Brand Partnership',
      brand: 'StyleNova',
      type: 'Brand Integration',
      status: 'Completed',
      date: '2024-06-15',
      payment: '$2,200',
      performance: 'High'
    },
    {
      campaign: 'Food Delivery App Promotion',
      brand: 'QuickBite',
      type: 'Sponsored Content',
      status: 'Completed',
      date: '2024-06-05',
      payment: '$1,750',
      performance: 'Medium'
    },
    {
      campaign: 'Fitness Product Review',
      brand: 'FitLife',
      type: 'Product Review',
      status: 'Completed',
      date: '2024-05-20',
      payment: '$1,500',
      performance: 'High'
    },
    {
      campaign: 'Travel App Promotion',
      brand: 'Wanderlust',
      type: 'Sponsored Content',
      status: 'Completed',
      date: '2024-05-10',
      payment: '$1,800',
      performance: 'Medium'
    }
  ];

  const activeCampaignsColumns = [
    { key: 'campaign', label: 'Campaign', sortable: true, width: '25%' },
    { key: 'brand', label: 'Brand', sortable: true, width: '15%' },
    { key: 'type', label: 'Type', sortable: true, width: '15%' },
    { key: 'status', label: 'Status', sortable: true, width: '10%' },
    { key: 'deadline', label: 'Deadline', sortable: true, width: '15%' },
    { key: 'payment', label: 'Payment', sortable: true, width: '10%' },
    { key: 'completion', label: 'Completion', sortable: true, width: '10%' }
  ];

  const pastCampaignsColumns = [
    { key: 'campaign', label: 'Campaign', sortable: true, width: '25%' },
    { key: 'brand', label: 'Brand', sortable: true, width: '15%' },
    { key: 'type', label: 'Type', sortable: true, width: '15%' },
    { key: 'status', label: 'Status', sortable: true, width: '10%' },
    { key: 'date', label: 'Date', sortable: true, width: '15%' },
    { key: 'payment', label: 'Payment', sortable: true, width: '10%' },
    { key: 'performance', label: 'Performance', sortable: true, width: '10%' }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Campaigns</h1>
        <p className="text-white/70">Manage your brand collaborations and track campaign performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Active Campaigns */}
      <DataTable
        title="Active Campaigns"
        columns={activeCampaignsColumns}
        data={activeCampaignsData}
      />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          title="Campaign Revenue Trend"
          type="area"
          data={campaignRevenueData}
          height={300}
        />
        <Chart
          title="Campaign Types"
          type="doughnut"
          data={campaignTypeData}
          height={300}
        />
      </div>

      {/* Campaign Performance */}
      <Chart
        title="Campaign Performance Comparison"
        type="bar"
        data={campaignPerformanceData}
        height={300}
      />

      {/* Past Campaigns */}
      <DataTable
        title="Past Campaigns"
        columns={pastCampaignsColumns}
        data={pastCampaignsData}
      />

      {/* Campaign Insights */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Campaign Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <TrendingUp className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Top Performer</h4>
            </div>
            <p className="text-white/70 text-sm">Product reviews generate 35% more engagement than other campaign types. Consider prioritizing these opportunities.</p>
          </div>
          <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Target className="w-5 h-5 text-neon-purple mr-2" />
              <h4 className="font-semibold text-white">Audience Match</h4>
            </div>
            <p className="text-white/70 text-sm">Tech and lifestyle brands align best with your audience demographics. Focus on these niches for higher conversion rates.</p>
          </div>
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <BarChart3 className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Revenue Opportunity</h4>
            </div>
            <p className="text-white/70 text-sm">Based on your channel growth, you could increase your campaign rates by 15-20% for your next negotiations.</p>
          </div>
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Upcoming Deadlines</h3>
          <button className="text-sm text-accent-400 hover:text-accent-300 transition-colors">View Calendar</button>
        </div>
        <div className="space-y-4">
          <div className="flex items-start space-x-4 p-4 bg-secondary-700/30 rounded-lg border-l-4 border-accent-400">
            <div className="w-12 h-12 bg-accent-400/20 rounded-lg flex items-center justify-center text-accent-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center">
                <h4 className="font-medium text-white">Tech Brand Collaboration</h4>
                <span className="ml-3 px-2 py-1 bg-yellow-500/20 text-yellow-400 text-xs rounded-full">Due Soon</span>
              </div>
              <p className="text-white/70 text-sm">Content submission deadline</p>
              <p className="text-white/50 text-xs mt-1">July 15, 2024 - 3 days remaining</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-4 bg-secondary-700/30 rounded-lg border-l-4 border-neon-purple">
            <div className="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center text-neon-purple">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center">
                <h4 className="font-medium text-white">Lifestyle App Integration</h4>
                <span className="ml-3 px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">Urgent</span>
              </div>
              <p className="text-white/70 text-sm">Script approval needed</p>
              <p className="text-white/50 text-xs mt-1">July 10, 2024 - Today</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Campaigns;