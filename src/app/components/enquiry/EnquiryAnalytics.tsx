import { TrendingUp, Users, CheckCircle, Target, Phone, Globe, UserPlus, XCircle } from 'lucide-react';
import { Link } from 'react-router';

export default function EnquiryAnalytics() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of enquiry and conversion metrics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="text-blue-600" size={20} />
            </div>
            <span className="text-xs font-medium text-green-600 flex items-center gap-1">
              <TrendingUp size={12} />
              +12%
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">247</div>
          <div className="text-sm text-gray-600">Total Enquiries</div>
          <div className="text-xs text-gray-500 mt-1">This month</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="text-green-600" size={20} />
            </div>
            <span className="text-xs font-medium text-green-600 flex items-center gap-1">
              <TrendingUp size={12} />
              +8%
            </span>
          </div>
          <div className="text-2xl font-bold text-green-600 mb-1">34</div>
          <div className="text-sm text-gray-600">Converted Admissions</div>
          <div className="text-xs text-gray-500 mt-1">This month</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Target className="text-purple-600" size={20} />
            </div>
            <span className="text-xs font-medium text-red-600 flex items-center gap-1">
              <TrendingUp size={12} className="rotate-180" />
              -2%
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">13.8%</div>
          <div className="text-sm text-gray-600">Conversion Rate</div>
          <div className="text-xs text-gray-500 mt-1">vs last month</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <UserPlus className="text-amber-600" size={20} />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">89</div>
          <div className="text-sm text-gray-600">Active Leads</div>
          <div className="text-xs text-gray-500 mt-1">In pipeline</div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Link
          to="/enquiry/trends"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-blue-600" size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Enquiry Trends</h3>
              <p className="text-sm text-gray-600">Daily & monthly analysis</p>
            </div>
          </div>
        </Link>

        <Link
          to="/enquiry/reports"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Target className="text-green-600" size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Conversion Funnel</h3>
              <p className="text-sm text-gray-600">Stage-wise analysis</p>
            </div>
          </div>
        </Link>

        <Link
          to="/enquiry/area-analysis"
          className="bg-white rounded-lg border border-gray-200 p-4 hover:border-blue-300 hover:shadow-md transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Globe className="text-purple-600" size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Area & Campaign</h3>
              <p className="text-sm text-gray-600">Geographic analysis</p>
            </div>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Source Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Enquiry Sources</h3>

          <div className="space-y-4">
            {[
              { source: 'Website', count: 87, percentage: 35, color: 'blue' },
              { source: 'Walk-in', count: 62, percentage: 25, color: 'green' },
              { source: 'Referral', count: 49, percentage: 20, color: 'purple' },
              { source: 'Campaign', count: 37, percentage: 15, color: 'amber' },
              { source: 'Phone', count: 12, percentage: 5, color: 'pink' },
            ].map((item) => (
              <div key={item.source}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.source}</span>
                  <span className="text-sm text-gray-600">{item.count} ({item.percentage}%)</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-${item.color}-500`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Class Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Class-wise Enquiries</h3>

          <div className="space-y-4">
            {[
              { class: 'Class 10', enquiries: 98, admissions: 14 },
              { class: 'Class 11', enquiries: 89, admissions: 12 },
              { class: 'Class 12', enquiries: 60, admissions: 8 },
            ].map((item) => (
              <div key={item.class} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{item.class}</h4>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">{item.enquiries} enquiries</div>
                    <div className="text-xs text-green-600">{item.admissions} admitted</div>
                  </div>
                </div>
                <div className="flex gap-2 text-xs text-gray-600">
                  <span>Conversion: {((item.admissions / item.enquiries) * 100).toFixed(1)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Conversions</h3>

          <div className="space-y-3">
            {[
              { parent: 'Rajesh Kumar', student: 'Aarav Kumar', class: '10', date: 'Today, 2:30 PM', counselor: 'Sarah' },
              { parent: 'Priya Singh', student: 'Maya Singh', class: '11', date: 'Today, 11:15 AM', counselor: 'John' },
              { parent: 'Amit Sharma', student: 'Rohan Sharma', class: '10', date: 'Yesterday, 4:45 PM', counselor: 'Sarah' },
            ].map((admission, index) => (
              <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="text-green-600" size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{admission.student}</h4>
                  <p className="text-sm text-gray-600">
                    Parent: {admission.parent} • Class {admission.class} • By {admission.counselor}
                  </p>
                </div>
                <span className="text-sm text-gray-500">{admission.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
