import React from 'react';
import { Video, Eye, Clock, TrendingUp, BarChart3, Target } from 'lucide-react';
import KPICard from '../KPICard';
import Chart from '../Chart';
import DataTable from '../DataTable';

const PerformanceOverview = () => {
  const kpiData = [
    {
      title: 'Total Videos',
      value: '156',
      change: 12.5,
      changeType: 'increase' as const,
      icon: <Video className="w-5 h-5 text-white" />,
      subtitle: 'Published this quarter'
    },
    {
      title: 'Avg. View Duration',
      value: '3:45',
      change: 8.3,
      changeType: 'increase' as const,
      icon: <Clock className="w-5 h-5 text-white" />,
      subtitle: 'Minutes per video'
    },
    {
      title: 'Click-through Rate',
      value: '8.2%',
      change: -2.1,
      changeType: 'decrease' as const,
      icon: <Target className="w-5 h-5 text-white" />,
      subtitle: 'From thumbnails'
    },
    {
      title: 'Retention Rate',
      value: '65%',
      change: 15.7,
      changeType: 'increase' as const,
      icon: <BarChart3 className="w-5 h-5 text-white" />,
      subtitle: 'Average retention'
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

  const retentionData = {
    labels: ['0%', '25%', '50%', '75%', '100%'],
    datasets: [
      {
        label: 'Average Retention',
        data: [100, 85, 70, 55, 40],
        borderColor: '#00D4FF',
        backgroundColor: 'rgba(0, 212, 255, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Top Videos',
        data: [100, 90, 82, 75, 65],
        borderColor: '#6B48FF',
        backgroundColor: 'rgba(107, 72, 255, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const ctrData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'CTR %',
        data: [7.2, 6.8, 8.5, 9.1, 8.2, 7.9, 8.2],
        borderColor: '#00D4FF',
        backgroundColor: 'rgba(0, 212, 255, 0.7)',
        borderWidth: 2
      }
    ]
  };

  const contentTypeData = {
    labels: ['Long-form', 'Shorts', 'Live', 'Tutorials', 'Reviews'],
    datasets: [
      {
        label: 'Views by Content Type',
        data: [35, 25, 15, 15, 10],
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

  const contentData = [
    {
      title: 'How to Create Viral Content in 2024',
      type: 'Long-form',
      views: '245K',
      duration: '12:34',
      retention: '68%',
      ctr: '9.2%',
      engagement: '6.2%',
      status: 'Published'
    },
    {
      title: 'Quick Tips for Better Thumbnails',
      type: 'Short',
      views: '189K',
      duration: '0:58',
      retention: '85%',
      ctr: '12.1%',
      engagement: '8.9%',
      status: 'Published'
    },
    {
      title: 'Social Media Analytics Deep Dive',
      type: 'Long-form',
      views: '156K',
      duration: '18:22',
      retention: '52%',
      ctr: '7.8%',
      engagement: '5.4%',
      status: 'Published'
    },
    {
      title: 'Creator Economy Trends 2024',
      type: 'Long-form',
      views: '134K',
      duration: '15:45',
      retention: '61%',
      ctr: '8.5%',
      engagement: '4.9%',
      status: 'Published'
    }
  ];

  const tableColumns = [
    { key: 'title', label: 'Content Title', sortable: true, width: '25%' },
    { key: 'type', label: 'Type', sortable: true, width: '10%' },
    { key: 'views', label: 'Views', sortable: true, width: '12%' },
    { key: 'duration', label: 'Duration', sortable: true, width: '10%' },
    { key: 'retention', label: 'Retention', sortable: true, width: '12%' },
    { key: 'ctr', label: 'CTR', sortable: true, width: '10%' },
    { key: 'engagement', label: 'Engagement', sortable: true, width: '12%' },
    { key: 'status', label: 'Status', sortable: false, width: '9%' }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Performance Overview</h1>
        <p className="text-white/70">Analyze your content performance metrics and identify top-performing videos</p>
      </div>

      {/* Filters */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-4">
        <div className="flex flex-wrap items-center gap-4">
          <select className="px-3 py-2 bg-secondary-700 border border-secondary-600 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20">
            <option>All Content Types</option>
            <option>Long-form</option>
            <option>Shorts</option>
            <option>Live</option>
          </select>
          <select className="px-3 py-2 bg-secondary-700 border border-secondary-600 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20">
            <option>All Categories</option>
            <option>Education</option>
            <option>Entertainment</option>
            <option>Technology</option>
          </select>
          <select className="px-3 py-2 bg-secondary-700 border border-secondary-600 rounded-lg text-sm text-white focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20">
            <option>Sort by Views</option>
            <option>Sort by Engagement</option>
            <option>Sort by Revenue</option>
            <option>Sort by Date</option>
          </select>
        </div>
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
          title="Views Trend"
          type="area"
          data={viewsData}
          height={300}
        />
        <Chart
          title="Content Type Distribution"
          type="doughnut"
          data={contentTypeData}
          height={300}
        />
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          title="Audience Retention"
          type="line"
          data={retentionData}
          height={250}
        />
        <Chart
          title="Click-Through Rate Trend"
          type="line"
          data={ctrData}
          height={250}
        />
      </div>

      {/* Content Performance Table */}
      <DataTable
        title="Content Performance Details"
        columns={tableColumns}
        data={contentData}
      />

      {/* Recommendations */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Performance Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <TrendingUp className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Thumbnail Optimization</h4>
            </div>
            <p className="text-white/70 text-sm">Your thumbnails with human faces have 45% higher CTR. Consider updating your older video thumbnails to include faces.</p>
          </div>
          <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Clock className="w-5 h-5 text-neon-purple mr-2" />
              <h4 className="font-semibold text-white">Video Length</h4>
            </div>
            <p className="text-white/70 text-sm">Videos between 8-12 minutes have the highest retention rate (68%). Consider adjusting your content length accordingly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceOverview;