import React from 'react';
import { Mail, DollarSign, Calendar, Clock, CheckCircle, X, AlertCircle, MessageCircle, FileText, Briefcase } from 'lucide-react';
import KPICard from '../KPICard';
import DataTable from '../DataTable';

const Invites = () => {
  const kpiData = [
    {
      title: 'New Invites',
      value: '5',
      change: 25,
      changeType: 'increase' as const,
      icon: <Mail className="w-5 h-5 text-white" />,
      subtitle: 'Pending review'
    },
    {
      title: 'Potential Revenue',
      value: '$8,500',
      change: 42.5,
      changeType: 'increase' as const,
      icon: <DollarSign className="w-5 h-5 text-white" />,
      subtitle: 'From pending invites'
    },
    {
      title: 'Acceptance Rate',
      value: '68%',
      change: 5.3,
      changeType: 'increase' as const,
      icon: <CheckCircle className="w-5 h-5 text-white" />,
      subtitle: 'Last 30 days'
    },
    {
      title: 'Avg. Response Time',
      value: '1.2 days',
      change: -15.7,
      changeType: 'decrease' as const,
      icon: <Clock className="w-5 h-5 text-white" />,
      subtitle: 'Faster is better'
    }
  ];

  const pendingInvitesData = [
    {
      brand: 'TechGadget Pro',
      campaign: 'New Smartphone Review',
      type: 'Product Review',
      budget: '$2,500',
      deadline: '2024-07-30',
      received: '2024-07-05',
      fit: 'High'
    },
    {
      brand: 'FitLife Supplements',
      campaign: 'Fitness Supplement Integration',
      type: 'Brand Integration',
      budget: '$1,800',
      deadline: '2024-08-15',
      received: '2024-07-04',
      fit: 'Medium'
    },
    {
      brand: 'StreamBox',
      campaign: 'Streaming Device Unboxing',
      type: 'Product Review',
      budget: '$2,200',
      deadline: '2024-08-10',
      received: '2024-07-03',
      fit: 'High'
    },
    {
      brand: 'EcoFriendly',
      campaign: 'Sustainable Products Feature',
      type: 'Sponsored Content',
      budget: '$1,500',
      deadline: '2024-08-05',
      received: '2024-07-02',
      fit: 'Medium'
    },
    {
      brand: 'AudioPro',
      campaign: 'Headphones Comparison',
      type: 'Product Review',
      budget: '$2,000',
      deadline: '2024-07-25',
      received: '2024-07-01',
      fit: 'High'
    }
  ];

  const pastInvitesData = [
    {
      brand: 'MobileGaming',
      campaign: 'Mobile Game Promotion',
      type: 'Sponsored Content',
      budget: '$1,700',
      status: 'Accepted',
      date: '2024-06-15',
      result: 'Active Campaign'
    },
    {
      brand: 'HomeDecor',
      campaign: 'Home Office Setup',
      type: 'Product Review',
      budget: '$2,300',
      status: 'Accepted',
      date: '2024-06-10',
      result: 'Active Campaign'
    },
    {
      brand: 'BudgetApp',
      campaign: 'Finance App Promotion',
      type: 'Sponsored Content',
      budget: '$1,500',
      status: 'Declined',
      date: '2024-06-05',
      result: 'Schedule Conflict'
    },
    {
      brand: 'TravelGear',
      campaign: 'Travel Accessories Review',
      type: 'Product Review',
      budget: '$1,900',
      status: 'Accepted',
      date: '2024-05-25',
      result: 'Completed'
    },
    {
      brand: 'SkinCare',
      campaign: 'Skincare Routine',
      type: 'Brand Integration',
      budget: '$1,600',
      status: 'Declined',
      date: '2024-05-20',
      result: 'Brand Mismatch'
    }
  ];

  const pendingInvitesColumns = [
    { key: 'brand', label: 'Brand', sortable: true, width: '15%' },
    { key: 'campaign', label: 'Campaign', sortable: true, width: '25%' },
    { key: 'type', label: 'Type', sortable: true, width: '15%' },
    { key: 'budget', label: 'Budget', sortable: true, width: '10%' },
    { key: 'deadline', label: 'Deadline', sortable: true, width: '15%' },
    { key: 'received', label: 'Received', sortable: true, width: '10%' },
    { key: 'fit', label: 'AI Fit Score', sortable: true, width: '10%' }
  ];

  const pastInvitesColumns = [
    { key: 'brand', label: 'Brand', sortable: true, width: '15%' },
    { key: 'campaign', label: 'Campaign', sortable: true, width: '25%' },
    { key: 'type', label: 'Type', sortable: true, width: '15%' },
    { key: 'budget', label: 'Budget', sortable: true, width: '10%' },
    { key: 'status', label: 'Status', sortable: true, width: '10%' },
    { key: 'date', label: 'Date', sortable: true, width: '10%' },
    { key: 'result', label: 'Result', sortable: true, width: '15%' }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Campaign Invites</h1>
        <p className="text-white/70">Review and manage brand collaboration opportunities</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Featured Invite */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-accent-400/30 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Featured Opportunity</h3>
          <span className="px-3 py-1 bg-accent-400/20 text-accent-400 text-xs rounded-full">High Match</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="TechGadget Pro"
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">New Smartphone Review</h4>
                <p className="text-accent-400 font-medium">TechGadget Pro</p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center text-white/70 text-sm">
                    <Briefcase className="w-4 h-4 mr-1" />
                    <span>Product Review</span>
                  </div>
                  <div className="flex items-center text-white/70 text-sm">
                    <DollarSign className="w-4 h-4 mr-1" />
                    <span>$2,500</span>
                  </div>
                  <div className="flex items-center text-white/70 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>Due: Jul 30, 2024</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-secondary-700/30 rounded-lg">
              <h5 className="font-medium text-white mb-2">Campaign Brief:</h5>
              <p className="text-white/70 text-sm">
                We're looking for an in-depth review of our latest smartphone model with focus on camera capabilities, 
                battery life, and performance. The video should be 10-15 minutes long and include comparison with at 
                least one competitor device. We'll provide the device and additional accessories for the review.
              </p>
            </div>
          </div>
          
          <div className="bg-secondary-700/30 rounded-lg p-4">
            <h5 className="font-medium text-white mb-4">AI Match Analysis:</h5>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white/70 text-sm">Audience Fit</span>
                  <span className="text-accent-400 text-sm font-medium">95%</span>
                </div>
                <div className="w-full bg-secondary-600 rounded-full h-2">
                  <div className="bg-accent-400 h-2 rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white/70 text-sm">Content Alignment</span>
                  <span className="text-accent-400 text-sm font-medium">90%</span>
                </div>
                <div className="w-full bg-secondary-600 rounded-full h-2">
                  <div className="bg-accent-400 h-2 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-white/70 text-sm">Budget Value</span>
                  <span className="text-accent-400 text-sm font-medium">85%</span>
                </div>
                <div className="w-full bg-secondary-600 rounded-full h-2">
                  <div className="bg-accent-400 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex space-x-3">
              <button className="flex-1 bg-accent-400 hover:bg-accent-500 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Accept
              </button>
              <button className="flex-1 border border-secondary-600 hover:border-secondary-500 text-white/70 hover:text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center">
                <MessageCircle className="w-4 h-4 mr-2" />
                Negotiate
              </button>
              <button className="flex-1 border border-secondary-600 hover:border-secondary-500 text-white/70 hover:text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center">
                <X className="w-4 h-4 mr-2" />
                Decline
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Invites */}
      <DataTable
        title="Pending Invites"
        columns={pendingInvitesColumns}
        data={pendingInvitesData}
      />

      {/* Past Invites */}
      <DataTable
        title="Past Invites"
        columns={pastInvitesColumns}
        data={pastInvitesData}
      />

      {/* Invite Tips */}
      <div className="bg-secondary-800/50 backdrop-blur-sm rounded-xl border border-secondary-700 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Tips for Successful Collaborations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <FileText className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Review Contracts</h4>
            </div>
            <p className="text-white/70 text-sm">Always carefully review contract terms, deliverables, and usage rights before accepting any campaign invite.</p>
          </div>
          <div className="bg-neon-purple/10 border border-neon-purple/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <MessageCircle className="w-5 h-5 text-neon-purple mr-2" />
              <h4 className="font-semibold text-white">Negotiate Terms</h4>
            </div>
            <p className="text-white/70 text-sm">Don't hesitate to negotiate rates, deliverables, or deadlines. Most brands expect some negotiation.</p>
          </div>
          <div className="bg-accent-400/10 border border-accent-400/30 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <AlertCircle className="w-5 h-5 text-accent-400 mr-2" />
              <h4 className="font-semibold text-white">Maintain Authenticity</h4>
            </div>
            <p className="text-white/70 text-sm">Only accept campaigns that align with your brand and audience to maintain trust and engagement.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invites;