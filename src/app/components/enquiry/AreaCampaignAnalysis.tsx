import { MapPin, TrendingUp } from 'lucide-react';

export default function AreaCampaignAnalysis() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Area & Campaign Analysis</h1>
        <p className="text-sm text-gray-500 mt-1">Geographic and campaign performance insights</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button className="px-6 py-3 text-sm font-medium border-b-2 border-blue-600 text-blue-600 bg-blue-50">
              Area-wise Analysis
            </button>
            <button className="px-6 py-3 text-sm font-medium border-b-2 border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50">
              Campaign Performance
            </button>
          </div>
        </div>
      </div>

      {/* Area Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Top Areas */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Top Areas by Enquiries</h3>

          <div className="space-y-4">
            {[
              { area: 'Green Park', enquiries: 45, admissions: 8, percentage: 18 },
              { area: 'Hauz Khas', enquiries: 38, admissions: 6, percentage: 15 },
              { area: 'Vasant Vihar', enquiries: 32, admissions: 5, percentage: 13 },
              { area: 'Defence Colony', enquiries: 28, admissions: 4, percentage: 11 },
              { area: 'Greater Kailash', enquiries: 24, admissions: 3, percentage: 10 },
            ].map((item) => (
              <div key={item.area}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-blue-600" />
                    <span className="font-medium text-gray-900">{item.area}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-gray-900">{item.enquiries}</span>
                    <span className="text-sm text-gray-600 ml-2">({item.percentage}%)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{item.admissions} admitted</span>
                  <span>•</span>
                  <span className="text-green-600 font-medium">
                    {((item.admissions / item.enquiries) * 100).toFixed(1)}% conversion
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden mt-2">
                  <div
                    className="h-full bg-blue-500"
                    style={{ width: `${item.percentage * 5}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Area Stats */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Area Insights</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <div className="text-sm text-gray-600">Total Areas Covered</div>
                  <div className="text-2xl font-bold text-gray-900 mt-1">28</div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <MapPin className="text-blue-600" size={24} />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <div className="text-sm text-gray-600">Highest Conversion Area</div>
                  <div className="text-xl font-bold text-green-600 mt-1">Green Park</div>
                  <div className="text-xs text-gray-500">17.8% conversion rate</div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-green-600" size={24} />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <div className="text-sm text-gray-600">Average Distance</div>
                  <div className="text-2xl font-bold text-gray-900 mt-1">3.8 km</div>
                  <div className="text-xs text-gray-500">From school</div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <MapPin className="text-purple-600" size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Areas Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">All Areas Performance</h3>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Area</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Enquiries</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Admissions</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Conversion Rate</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Avg. Distance</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Top Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[
              { area: 'Green Park', enquiries: 45, admissions: 8, rate: 17.8, distance: '2.1 km', source: 'Website' },
              { area: 'Hauz Khas', enquiries: 38, admissions: 6, rate: 15.8, distance: '3.5 km', source: 'Referral' },
              { area: 'Vasant Vihar', enquiries: 32, admissions: 5, rate: 15.6, distance: '4.2 km', source: 'Walk-in' },
              { area: 'Defence Colony', enquiries: 28, admissions: 4, rate: 14.3, distance: '3.8 km', source: 'Website' },
              { area: 'Greater Kailash', enquiries: 24, admissions: 3, rate: 12.5, distance: '2.9 km', source: 'Referral' },
              { area: 'Saket', enquiries: 20, admissions: 3, rate: 15.0, distance: '5.1 km', source: 'Campaign' },
            ].map((row) => (
              <tr key={row.area} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{row.area}</td>
                <td className="px-6 py-4 text-gray-900">{row.enquiries}</td>
                <td className="px-6 py-4 text-green-600 font-medium">{row.admissions}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${
                    row.rate >= 15 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {row.rate}%
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{row.distance}</td>
                <td className="px-6 py-4 text-gray-600">{row.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
