import React from 'react';
import { Users, Globe, Clock, TrendingUp } from 'lucide-react';
import KPICard from '../KPICard';
import Chart from '../Chart';
import DataTable from '../DataTable';

const AudienceInsights = () => {
  const kpiData = [
    {
      title: 'Total Audience',
      value: '45.2K',
      change: 12.5,
      changeType: 'increase' as const,
      icon: <Users className="w-5 h-5 text-white" />,
      subtitle: 'Unique viewers'
    },
    {
      title: 'Avg. Age',
      value: '28.5',
      change: 2.1,
      changeType: 'increase' as const,
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      subtitle: 'Years old'
    },
    {
      title: 'Top Geography',
      value: 'India',
      change: 0,
      changeType: 'neutral' as const,
      icon: <Globe className="w-5 h-5 text-white" />,
      subtitle: '56% of audience'
    },
    {
      title: 'Peak Hours',
      value: '7-9 PM',
      change: 0,
      changeType: 'neutral' as const,
      icon: <Clock className="w-5 h-5 text-white" />,
      subtitle: 'IST timezone'
    }
  ];

  // Sample data for charts
  const ageDistributionData = {
    labels: ['18-24', '25-34', '35-44', '45-54', '55+'],
    datasets: [
      {
        label: 'Age Distribution',
        data: [28, 42, 20, 8, 2],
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

  const genderSplitData = {
    labels: ['Male', 'Female', 'Other'],
    datasets: [
      {
        label: 'Gender Distribution',
        data: [65, 32, 3],
        backgroundColor: [
          'rgba(0, 212, 255, 0.8)',
          'rgba(107, 72, 255, 0.8)',
          'rgba(0, 188, 212, 0.8)'
        ],
        borderColor: [
          'rgba(0, 212, 255, 1)',
          'rgba(107, 72, 255, 1)',
          'rgba(0, 188, 212, 1)'
        ],
        borderWidth: 1
      }
    ]
  };

  const geographyData = {
    labels: ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Others'],
    datasets: [
      {
        label: 'Viewers by Country',
        data: [56, 18, 12, 8, 6, 10],
        backgroundColor: [
          'rgba(0, 212, 255, 0.7)',
          'rgba(107, 72, 255, 0.7)',
          'rgba(0, 188, 212, 0.7)',
          'rgba(14, 116, 144, 0.7)',
          'rgba(21, 94, 117, 0.7)',
          'rgba(30, 41, 59, 0.7)'
        ],
        borderWidth: 1
      }
    ]
  };

  const viewingTimesData = {
    labels: ['12 AM', '3 AM', '6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'],
    datasets: [
      {
        label: 'Viewing Times',
        data: [5, 2, 3, 8, 15, 20, 35, 25],
        borderColor: '#00D4FF',
        backgroundColor: 'rgba(0, 212, 255, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const deviceUsageData = {
    labels: ['Mobile', 'Desktop', 'Tablet', 'TV', 'Other'],
    datasets: [
      {
        label: 'Device Usage',
        data: [65, 20, 8, 5, 2],
        backgroundColor: [
          'rgba(0, 212, 255, 0.8)',
          'rgba(107, 72, 255, 0.8)',
          'rgba(0, 188, 212, 0.8)',
          'rgba(14, 116, 144, 0.8)',
          'rgba(21, 94, 117, 0.8)'
        ],
        borderWidth: 1
      }
    ]
  };

  const demographicsData = [
    {
      ageGroup: '18-24',
      percentage: '28%',
      male: '45%',
      female: '55%',
      growth: '+12%'
    },
    {
      ageGroup: '25-34',
      percentage: '42%',
      male: '52%',
      female: '48%',
      growth: '+8%'
    },
    {
      ageGroup: '35-44',
      percentage: '20%',
      male: '58%',
      female: '42%',
      growth: '+5%'
    },
    {
      ageGroup: '45-54',
      percentage: '8%',
      male: '61%',
      female: '39%',
      growth: '+2%'
    },
    {
      ageGroup: '55+',
      percentage: '2%',
      male: '65%',
      female: '35%',
      growth: '+1%'
    }
  ];

  const geographyTableData = [
    {
      country: 'India',
      percentage: '56%',
      viewers: '25.3K',
      growth: '+15%'
    },
    {
      country: 'United States',
      percentage: '18%',
      viewers: '8.1K',
      growth: '+12%'
    },
    {
      country: 'United Kingdom',
      percentage: '12%',
      viewers: '5.4K',
      growth: '+8%'
    },
    {
      country: 'Canada',
      percentage: '8%',
      viewers: '3.6K',
      growth: '+6%'
    },
    {
      country: 'Australia',
      percentage: '6%',
      viewers: '2.7K',
      growth: '+4%'
    }
  ];

  const demographicsColumns = [
    { key: 'ageGroup', label: 'Age Group', sortable: true, width: '25%' },
    { key: 'percentage', label: 'Percentage', sortable: true, width: '20%' },
    { key: 'male', label: 'Male', sortable: true, width: '15%' },
    { key: 'female', label: 'Female', sortable: true, width: '15%' },
    { key: 'growth', label: 'Growth', sortable: true, width: '25%' }
  ];

  const geographyColumns = [
    { key: 'country', label: 'Country', sortable: true, width: '30%' },
    { key: 'percentage', label: 'Percentage', sortable: true, width: '20%' },
    { key: 'viewers', label: 'Viewers', sortable: true, width: '20%' },
    { key: 'growth', label: 'Growth', sortable: true, width: '30%' }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Audience Insights</h1>
        <p className="text-white/70">Understand your audience demographics, behavior patterns, and geographic distribution</p>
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
          title="Age Distribution"
          type="doughnut"
          data={ageDistributionData}
          height={300}
        />
        <Chart
          title="Gender Split"
          type="doughnut"
          data={genderSplitData}
          height={300}
        />
      </div>

      {/* Geographic and Behavior Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Chart
          title="Top Countries"
          type="bar"
          data={geographyData}
          height={250}
        />
        <Chart
          title="Viewing Times"
          type="line"
          data={viewingTimesData}
          height={250}
        />
        <Chart
          title="Device Usage"
          type="doughnut"
          data={deviceUsageData}
          height={250}
        />
      </div>

      {/* Data Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DataTable
          title="Demographics Breakdown"
          columns={demographicsColumns}
          data={demographicsData}
        />
        <DataTable
          title="Geographic Distribution"
          columns={geographyColumns}
          data={geographyTableData}
        />
      </div>

      {/* Audience Insights */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Audience Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <TrendingUp className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Growth Opportunity</h4>
            </div>
            <p className="text-white/70 text-sm">Your content is gaining traction with the 25-34 age group. Consider creating more content that appeals to this demographic.</p>
          </div>
          <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Globe className="w-5 h-5 text-neon-purple mr-2" />
              <h4 className="font-semibold text-white">Geographic Insight</h4>
            </div>
            <p className="text-white/70 text-sm">Your audience in the United States is growing rapidly. Consider creating content that addresses US-specific topics or trends.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudienceInsights;