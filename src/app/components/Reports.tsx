import { useState } from 'react';
import { FileText, BarChart3, PieChart, Users, Calendar, Download } from 'lucide-react';

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const reports = [
    {
      id: 'class-summary',
      name: 'Class-wise Summary',
      description: 'Student distribution across classes and sections',
      icon: BarChart3,
      color: 'blue',
    },
    {
      id: 'attendance',
      name: 'Attendance Report',
      description: 'Detailed attendance statistics',
      icon: Calendar,
      color: 'green',
    },
    {
      id: 'fee-status',
      name: 'Fee Status Report',
      description: 'Fee collection and pending dues',
      icon: FileText,
      color: 'amber',
    },
    {
      id: 'birthday',
      name: 'Birthday Report',
      description: 'Upcoming student birthdays',
      icon: Calendar,
      color: 'pink',
    },
    {
      id: 'document-status',
      name: 'Document Status',
      description: 'Missing or incomplete documents',
      icon: FileText,
      color: 'purple',
    },
    {
      id: 'tag-wise',
      name: 'Tag-wise Report',
      description: 'Students grouped by tags',
      icon: Users,
      color: 'indigo',
    },
    {
      id: 'gender-ratio',
      name: 'Gender Ratio',
      description: 'Gender distribution statistics',
      icon: PieChart,
      color: 'teal',
    },
    {
      id: 'promotion',
      name: 'Promotion Report',
      description: 'Students eligible for promotion',
      icon: BarChart3,
      color: 'orange',
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Student Reports</h1>
        <p className="text-sm text-gray-500 mt-1">Generate comprehensive reports and analytics</p>
      </div>

      {!selectedReport ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((report) => {
            const Icon = report.icon;
            return (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition-all text-left group"
              >
                <div className={`w-12 h-12 bg-${report.color}-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-${report.color}-200 transition-colors`}>
                  <Icon className={`text-${report.color}-600`} size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{report.name}</h3>
                <p className="text-sm text-gray-600">{report.description}</p>
              </button>
            );
          })}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setSelectedReport(null)}
            className="mb-6 text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Reports
          </button>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {reports.find((r) => r.id === selectedReport)?.name}
            </h2>

            {/* Report Configuration */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Academic Year</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>2025-26</option>
                  <option>2024-25</option>
                  <option>2023-24</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Classes</option>
                  <option>Class 10</option>
                  <option>Class 11</option>
                  <option>Class 12</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Section</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Sections</option>
                  <option>Section A</option>
                  <option>Section B</option>
                  <option>Section C</option>
                </select>
              </div>
            </div>

            {/* Report Options */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Include in Report:</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                  <span className="text-sm text-gray-700">Total student count</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                  <span className="text-sm text-gray-700">Gender breakdown</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                  <span className="text-sm text-gray-700">Attendance statistics</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-sm text-gray-700">Fee collection status</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-sm text-gray-700">Performance metrics</span>
                </label>
              </div>
            </div>

            {/* Output Format */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Output Format:</h3>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input type="radio" name="format" value="pdf" defaultChecked className="text-blue-600" />
                  <span className="text-sm text-gray-700">PDF</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="format" value="excel" className="text-blue-600" />
                  <span className="text-sm text-gray-700">Excel</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="format" value="csv" className="text-blue-600" />
                  <span className="text-sm text-gray-700">CSV</span>
                </label>
              </div>
            </div>

            {/* Preview */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Report Preview:</h3>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 min-h-[300px]">
                <div className="text-center text-gray-500">
                  <FileText className="mx-auto mb-3" size={48} />
                  <p className="font-medium">Report preview will appear here</p>
                  <p className="text-sm mt-1">Click "Generate Report" to create the report</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium inline-flex items-center justify-center gap-2">
                <FileText size={18} />
                Generate Report
              </button>
              <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium inline-flex items-center gap-2">
                <Download size={18} />
                Download
              </button>
              <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                Schedule Email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
