import React from 'react';
import { FileText, TrendingUp, Eye, Clock, BarChart3, Target, ThumbsUp, MessageCircle, Share2 } from 'lucide-react';
import KPICard from '../KPICard';
import Chart from '../Chart';
import DataTable from '../DataTable';

const ContentAnalysis = () => {
  const kpiData = [
    {
      title: 'Top Video Views',
      value: '245K',
      change: 35.2,
      changeType: 'increase' as const,
      icon: <Eye className="w-5 h-5 text-white" />,
      subtitle: 'How to Create Viral Content'
    },
    {
      title: 'Best Retention',
      value: '85%',
      change: 12.3,
      changeType: 'increase' as const,
      icon: <Clock className="w-5 h-5 text-white" />,
      subtitle: 'Quick Tips for Thumbnails'
    },
    {
      title: 'Highest CTR',
      value: '12.1%',
      change: 18.7,
      changeType: 'increase' as const,
      icon: <Target className="w-5 h-5 text-white" />,
      subtitle: 'Quick Tips for Thumbnails'
    },
    {
      title: 'Best Engagement',
      value: '8.9%',
      change: 15.4,
      changeType: 'increase' as const,
      icon: <ThumbsUp className="w-5 h-5 text-white" />,
      subtitle: 'Quick Tips for Thumbnails'
    }
  ];

  // Sample data for charts
  const contentPerformanceData = {
    labels: ['Video 1', 'Video 2', 'Video 3', 'Video 4', 'Video 5', 'Video 6', 'Video 7'],
    datasets: [
      {
        label: 'Views',
        data: [245000, 189000, 156000, 134000, 98000, 87000, 76000],
        backgroundColor: 'rgba(0, 212, 255, 0.7)',
        borderWidth: 1
      }
    ]
  };

  const engagementRateData = {
    labels: ['Video 1', 'Video 2', 'Video 3', 'Video 4', 'Video 5', 'Video 6', 'Video 7'],
    datasets: [
      {
        label: 'Engagement Rate (%)',
        data: [8.9, 6.2, 5.4, 4.9, 7.2, 6.8, 5.1],
        backgroundColor: 'rgba(107, 72, 255, 0.7)',
        borderWidth: 1
      }
    ]
  };

  const retentionByLengthData = {
    labels: ['0-3 min', '3-5 min', '5-10 min', '10-15 min', '15+ min'],
    datasets: [
      {
        label: 'Avg. Retention (%)',
        data: [85, 75, 65, 55, 45],
        borderColor: '#00D4FF',
        backgroundColor: 'rgba(0, 212, 255, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const engagementTypeData = {
    labels: ['Likes', 'Comments', 'Shares', 'Saves'],
    datasets: [
      {
        label: 'Engagement Distribution',
        data: [65, 15, 12, 8],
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

  const contentData = [
    {
      title: 'How to Create Viral Content in 2024',
      publishDate: '2024-01-15',
      views: '245K',
      watchTime: '12,450 hours',
      retention: '68%',
      likes: '15.2K',
      comments: '856',
      shares: '2.3K'
    },
    {
      title: 'Quick Tips for Better Thumbnails',
      publishDate: '2024-01-12',
      views: '189K',
      watchTime: '3,780 hours',
      retention: '85%',
      likes: '12.4K',
      comments: '432',
      shares: '1.9K'
    },
    {
      title: 'Social Media Analytics Deep Dive',
      publishDate: '2024-01-10',
      views: '156K',
      watchTime: '14,820 hours',
      retention: '52%',
      likes: '7.2K',
      comments: '298',
      shares: '1.5K'
    },
    {
      title: 'Creator Economy Trends 2024',
      publishDate: '2024-01-08',
      views: '134K',
      watchTime: '10,720 hours',
      retention: '61%',
      likes: '6.8K',
      comments: '267',
      shares: '1.3K'
    },
    {
      title: 'How to Grow Your Channel in 2024',
      publishDate: '2024-01-05',
      views: '98K',
      watchTime: '7,840 hours',
      retention: '58%',
      likes: '5.1K',
      comments: '215',
      shares: '980'
    }
  ];

  const tableColumns = [
    { key: 'title', label: 'Content Title', sortable: true, width: '25%' },
    { key: 'publishDate', label: 'Published', sortable: true, width: '10%' },
    { key: 'views', label: 'Views', sortable: true, width: '10%' },
    { key: 'watchTime', label: 'Watch Time', sortable: true, width: '15%' },
    { key: 'retention', label: 'Retention', sortable: true, width: '10%' },
    { key: 'likes', label: 'Likes', sortable: true, width: '10%' },
    { key: 'comments', label: 'Comments', sortable: true, width: '10%' },
    { key: 'shares', label: 'Shares', sortable: true, width: '10%' }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Content Analysis</h1>
        <p className="text-white/70">In-depth analysis of your content performance and optimization opportunities</p>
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
          title="Top Performing Content"
          type="bar"
          data={contentPerformanceData}
          height={300}
        />
        <Chart
          title="Engagement Rate by Content"
          type="bar"
          data={engagementRateData}
          height={300}
        />
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          title="Retention by Video Length"
          type="line"
          data={retentionByLengthData}
          height={250}
        />
        <Chart
          title="Engagement Type Distribution"
          type="doughnut"
          data={engagementTypeData}
          height={250}
        />
      </div>

      {/* Content Performance Table */}
      <DataTable
        title="Content Performance Details"
        columns={tableColumns}
        data={contentData}
      />

      {/* Content Insights */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Content Insights & Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <FileText className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Content Type</h4>
            </div>
            <p className="text-white/70 text-sm">Short-form tutorials (under 5 minutes) are performing 35% better than your long-form content. Consider creating more quick tips and tutorials.</p>
          </div>
          <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <MessageCircle className="w-5 h-5 text-neon-purple mr-2" />
              <h4 className="font-semibold text-white">Engagement Drivers</h4>
            </div>
            <p className="text-white/70 text-sm">Videos where you ask questions to your audience have 2.3x more comments. Try adding more direct questions in your content.</p>
          </div>
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Share2 className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Shareability</h4>
            </div>
            <p className="text-white/70 text-sm">Content with actionable tips and clear takeaways gets shared 45% more often. Structure your videos with clear, valuable takeaways.</p>
          </div>
        </div>
      </div>

      {/* Content Strategy Recommendations */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Content Strategy Recommendations</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-4 p-4 bg-secondary-700/30 rounded-lg">
            <div className="w-10 h-10 bg-accent-400/20 rounded-lg flex items-center justify-center text-accent-400 flex-shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-medium text-white">Trending Topic Opportunity</h4>
              <p className="text-white/70 text-sm mt-1">AI tools for creators is trending in your niche. Consider creating content about how creators can use AI to improve their workflow.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4 p-4 bg-secondary-700/30 rounded-lg">
            <div className="w-10 h-10 bg-neon-purple/20 rounded-lg flex items-center justify-center text-neon-purple flex-shrink-0">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-medium text-white">Content Format Optimization</h4>
              <p className="text-white/70 text-sm mt-1">Your audience responds well to step-by-step tutorials. Try creating a series of tutorials that build on each other to increase watch time and subscriber retention.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4 p-4 bg-secondary-700/30 rounded-lg">
            <div className="w-10 h-10 bg-accent-400/20 rounded-lg flex items-center justify-center text-accent-400 flex-shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-medium text-white">Thumbnail & Title Strategy</h4>
              <p className="text-white/70 text-sm mt-1">Thumbnails with text overlays and your face have 32% higher CTR. Titles with numbers (e.g., "7 Ways to...") perform 28% better than other formats.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentAnalysis;