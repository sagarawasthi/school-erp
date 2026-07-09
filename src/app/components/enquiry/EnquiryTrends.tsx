import { TrendingUp } from 'lucide-react';

export default function EnquiryTrends() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Enquiry Trends</h1>
        <p className="text-sm text-gray-500 mt-1">Daily and monthly enquiry analysis</p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium text-sm">
            Last 7 Days
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-sm hover:bg-gray-50">
            Last 30 Days
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-sm hover:bg-gray-50">
            Last 3 Months
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium text-sm hover:bg-gray-50">
            This Year
          </button>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Daily Enquiries (Last 7 Days)</h3>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-green-600 font-medium flex items-center gap-1">
              <TrendingUp size={14} />
              +15% vs previous week
            </span>
          </div>
        </div>

        <div className="h-64 bg-gray-50 border border-gray-200 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-400">
            <TrendingUp size={48} className="mx-auto mb-2" />
            <p>Chart visualization would appear here</p>
            <p className="text-sm mt-1">Line chart showing daily enquiry trends</p>
          </div>
        </div>
      </div>

      {/* Daily Breakdown */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Day-wise Breakdown</h3>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Total Enquiries</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Website</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Walk-in</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Referral</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Other</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[
              { date: 'Mon, 28 Apr', total: 12, website: 5, walkin: 4, referral: 2, other: 1 },
              { date: 'Tue, 29 Apr', total: 15, website: 7, walkin: 5, referral: 2, other: 1 },
              { date: 'Wed, 30 Apr', total: 18, website: 8, walkin: 6, referral: 3, other: 1 },
              { date: 'Thu, 1 May', total: 14, website: 6, walkin: 5, referral: 2, other: 1 },
              { date: 'Fri, 2 May', total: 20, website: 9, walkin: 7, referral: 3, other: 1 },
              { date: 'Sat, 3 May', total: 8, website: 3, walkin: 3, referral: 1, other: 1 },
              { date: 'Sun, 4 May', total: 5, website: 2, walkin: 2, referral: 1, other: 0 },
            ].map((row) => (
              <tr key={row.date} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{row.date}</td>
                <td className="px-6 py-4 font-semibold text-blue-600">{row.total}</td>
                <td className="px-6 py-4 text-gray-900">{row.website}</td>
                <td className="px-6 py-4 text-gray-900">{row.walkin}</td>
                <td className="px-6 py-4 text-gray-900">{row.referral}</td>
                <td className="px-6 py-4 text-gray-900">{row.other}</td>
              </tr>
            ))}
            <tr className="bg-gray-50 font-semibold">
              <td className="px-6 py-4 text-gray-900">Total</td>
              <td className="px-6 py-4 text-blue-600">92</td>
              <td className="px-6 py-4 text-gray-900">40</td>
              <td className="px-6 py-4 text-gray-900">32</td>
              <td className="px-6 py-4 text-gray-900">14</td>
              <td className="px-6 py-4 text-gray-900">6</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Monthly Comparison */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Comparison</h3>

        <div className="space-y-4">
          {[
            { month: 'April 2026', enquiries: 247, admissions: 34, rate: 13.8 },
            { month: 'March 2026', enquiries: 221, admissions: 29, rate: 13.1 },
            { month: 'February 2026', enquiries: 198, admissions: 25, rate: 12.6 },
            { month: 'January 2026', enquiries: 189, admissions: 22, rate: 11.6 },
          ].map((item) => (
            <div key={item.month} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-gray-900">{item.month}</h4>
                <span className="text-sm font-medium text-blue-600">{item.rate}% conversion</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Enquiries</div>
                  <div className="text-xl font-bold text-gray-900">{item.enquiries}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Admissions</div>
                  <div className="text-xl font-bold text-green-600">{item.admissions}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
