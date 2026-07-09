import { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { Link } from 'react-router';

export default function WithdrawnAlumni() {
  const [activeTab, setActiveTab] = useState('alumni');

  const alumniStudents = [
    { id: '2301', name: 'Rahul Verma', lastClass: '12-A', tcDate: '01/04/2025', passYear: '2025' },
    { id: '2302', name: 'Sneha Kapoor', lastClass: '12-B', tcDate: '01/04/2025', passYear: '2025' },
    { id: '2303', name: 'Amit Sharma', lastClass: '12-A', tcDate: '01/04/2025', passYear: '2025' },
  ];

  const withdrawnStudents = [
    { id: '2401', name: 'Aarav Kumar', lastClass: '10-A', tcDate: '15/03/2026', reason: 'Parent job transfer' },
    { id: '2405', name: 'Diya Patel', lastClass: '11-B', tcDate: '10/02/2026', reason: 'Moved to another city' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Withdrawn & Alumni Students</h1>
        <p className="text-sm text-gray-500 mt-1">View and manage former students</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button
              onClick={() => setActiveTab('alumni')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'alumni'
                  ? 'border-blue-600 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Alumni
            </button>
            <button
              onClick={() => setActiveTab('withdrawn')}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'withdrawn'
                  ? 'border-blue-600 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Withdrawn
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative md:col-span-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name or ID..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Batches</option>
            <option>Class of 2025</option>
            <option>Class of 2024</option>
            <option>Class of 2023</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Years</option>
            <option>2026</option>
            <option>2025</option>
            <option>2024</option>
          </select>
        </div>
      </div>

      {/* Alumni List */}
      {activeTab === 'alumni' && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Alumni Students - Class of 2025</h2>
            <p className="text-sm text-gray-600 mt-1">{alumniStudents.length} alumni</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Photo</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Student ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Last Class</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Pass Year</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">TC Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {alumniStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-medium">
                        {student.name.charAt(0)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{student.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.lastClass}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.passYear}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.tcDate}</td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/students/${student.id}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        <Eye size={14} />
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="text-sm text-gray-600">
              Showing {alumniStudents.length} alumni students
            </div>
          </div>
        </div>
      )}

      {/* Withdrawn List */}
      {activeTab === 'withdrawn' && (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Withdrawn Students</h2>
            <p className="text-sm text-gray-600 mt-1">{withdrawnStudents.length} withdrawn students</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Photo</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Student ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Last Class</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">TC Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Reason</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {withdrawnStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-medium">
                        {student.name.charAt(0)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{student.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{student.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.lastClass}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.tcDate}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.reason}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Link
                          to={`/students/${student.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg"
                        >
                          <Eye size={14} />
                          View
                        </Link>
                        <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded-lg border border-gray-300">
                          Re-admit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="text-sm text-gray-600">
              Showing {withdrawnStudents.length} withdrawn students
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
