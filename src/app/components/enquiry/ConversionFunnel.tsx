import { ChevronDown } from 'lucide-react';

export default function ConversionFunnel() {
  const funnelData = [
    { stage: 'Total Leads', count: 247, percentage: 100, color: 'blue', dropoff: 0 },
    { stage: 'Contacted', count: 198, percentage: 80, color: 'purple', dropoff: 20 },
    { stage: 'Interested', count: 142, percentage: 57, color: 'indigo', dropoff: 23 },
    { stage: 'School Visit', count: 89, percentage: 36, color: 'green', dropoff: 21 },
    { stage: 'Application Submitted', count: 56, percentage: 23, color: 'teal', dropoff: 13 },
    { stage: 'Converted to Admission', count: 34, percentage: 14, color: 'emerald', dropoff: 9 },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Conversion Funnel</h1>
        <p className="text-sm text-gray-500 mt-1">Track leads through the admission journey</p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>This Month</option>
            <option>Last Month</option>
            <option>Last 3 Months</option>
            <option>This Year</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Classes</option>
            <option>Class 10</option>
            <option>Class 11</option>
            <option>Class 12</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Sources</option>
            <option>Website</option>
            <option>Walk-in</option>
            <option>Referral</option>
          </select>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Apply Filters
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-2">Overall Conversion Rate</div>
          <div className="text-3xl font-bold text-green-600">13.8%</div>
          <div className="text-xs text-gray-500 mt-1">34 of 247 leads converted</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-2">Average Time to Convert</div>
          <div className="text-3xl font-bold text-blue-600">12 days</div>
          <div className="text-xs text-gray-500 mt-1">From first contact</div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-2">Biggest Drop-off Stage</div>
          <div className="text-3xl font-bold text-red-600">Interested → Visit</div>
          <div className="text-xs text-gray-500 mt-1">37% drop-off rate</div>
        </div>
      </div>

      {/* Funnel Visualization */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="max-w-3xl mx-auto space-y-2">
          {funnelData.map((stage, index) => (
            <div key={stage.stage}>
              <div
                className={`relative mx-auto rounded-lg p-6 bg-${stage.color}-50 border-2 border-${stage.color}-200`}
                style={{
                  width: `${stage.percentage}%`,
                  minWidth: '40%',
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg">{stage.stage}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-2xl font-bold text-gray-900">{stage.count}</span>
                      <span className="text-sm text-gray-600">({stage.percentage}%)</span>
                    </div>
                  </div>
                  {index < funnelData.length - 1 && stage.dropoff > 0 && (
                    <div className="text-right">
                      <span className="inline-flex px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded">
                        -{stage.dropoff}% drop-off
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {index < funnelData.length - 1 && (
                <div className="flex justify-center py-2">
                  <ChevronDown className="text-gray-400" size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Stage Analysis */}
      <div className="mt-8 bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Stage-wise Analysis</h3>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Stage</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Leads</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Conversion %</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Drop-off</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Avg. Time in Stage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {funnelData.slice(0, -1).map((stage, index) => (
              <tr key={stage.stage} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{stage.stage}</td>
                <td className="px-6 py-4 text-gray-900">{stage.count}</td>
                <td className="px-6 py-4">
                  <span className="text-gray-900">{stage.percentage}%</span>
                </td>
                <td className="px-6 py-4">
                  {stage.dropoff > 0 ? (
                    <span className="inline-flex px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded">
                      -{stage.dropoff}%
                    </span>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="px-6 py-4 text-gray-600">{2 + index} days</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
