import { useState } from 'react';
import { Plus, Filter } from 'lucide-react';

export default function BehaviourLogs() {
  const [showAddLog, setShowAddLog] = useState(false);

  const logs = [
    {
      id: 1,
      type: 'positive',
      student: { id: '2401', name: 'Aarav Kumar', class: '10-A' },
      description: 'Helped classmate with project work',
      teacher: 'Mrs. Sharma',
      date: '27 Apr 2026',
    },
    {
      id: 2,
      type: 'issue',
      student: { id: '2402', name: 'Maya Singh', class: '10-A' },
      description: 'Late to class (3rd time this month)',
      action: 'Warning letter sent to parents',
      severity: 'medium',
      teacher: 'Mr. Kumar',
      date: '26 Apr 2026',
    },
    {
      id: 3,
      type: 'positive',
      student: { id: '2403', name: 'Rohan Das', class: '10-B' },
      description: 'Excellent performance in Science exhibition',
      teacher: 'Dr. Patel',
      date: '25 Apr 2026',
    },
    {
      id: 4,
      type: 'issue',
      student: { id: '2404', name: 'Priya Sharma', class: '10-A' },
      description: 'Incomplete homework submission',
      action: 'Parent meeting scheduled',
      severity: 'low',
      teacher: 'Ms. Gupta',
      date: '24 Apr 2026',
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Behaviour & Discipline Logs</h1>
          <p className="text-sm text-gray-500 mt-1">Track student behaviour and disciplinary records</p>
        </div>
        <button
          onClick={() => setShowAddLog(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          <Plus size={18} />
          Add Log
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Students</option>
            <option>Specific Student</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Classes</option>
            <option>Class 10</option>
            <option>Class 11</option>
            <option>Class 12</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Types</option>
            <option>Positive Only</option>
            <option>Issues Only</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>2025-26</option>
            <option>2024-25</option>
          </select>
        </div>
      </div>

      {/* Logs List */}
      <div className="space-y-4">
        {logs.map((log) => (
          <div
            key={log.id}
            className={`bg-white rounded-lg border-l-4 ${
              log.type === 'positive' ? 'border-green-500' : 'border-red-500'
            } shadow-sm overflow-hidden`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      log.type === 'positive'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {log.type === 'positive' ? '✓ Positive' : '⚠ Issue'}
                  </span>
                  {log.type === 'issue' && log.severity && (
                    <span
                      className={`inline-flex px-2 py-0.5 text-xs font-medium rounded ${
                        log.severity === 'high'
                          ? 'bg-red-100 text-red-700'
                          : log.severity === 'medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {log.severity.toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="text-sm text-gray-500">{log.date}</span>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-semibold flex-shrink-0">
                  {log.student.name.charAt(0)}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {log.student.name} <span className="text-sm text-gray-500">#{log.student.id}</span>
                  </h3>
                  <p className="text-sm text-gray-600 mb-1">{log.student.class}</p>
                  <p className="text-gray-800 mt-2">{log.description}</p>

                  {log.action && (
                    <div className="mt-3 bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <p className="text-sm font-medium text-gray-700">Action Taken:</p>
                      <p className="text-sm text-gray-600 mt-1">{log.action}</p>
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
                    <span>Logged by: {log.teacher}</span>
                  </div>
                </div>

                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400">⋮</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Log Modal */}
      {showAddLog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Add Behaviour Log</h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Search student by name or ID..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Log Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['Positive', 'Issue', 'Note'].map((type) => (
                    <label
                      key={type}
                      className="flex items-center justify-center p-3 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-blue-500"
                    >
                      <input type="radio" name="logType" value={type.toLowerCase()} className="sr-only" />
                      <span className="font-medium">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the behaviour or incident..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Action Taken</label>
                <textarea
                  rows={2}
                  placeholder="What action was taken (if any)..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
                <div className="flex gap-3">
                  {['Low', 'Medium', 'High'].map((level) => (
                    <label key={level} className="flex items-center gap-2">
                      <input type="radio" name="severity" value={level.toLowerCase()} className="text-blue-600" />
                      <span className="text-sm">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-gray-700">Notify parents about this log</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={() => setShowAddLog(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddLog(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Save Log
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
