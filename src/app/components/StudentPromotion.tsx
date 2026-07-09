import { useState } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function StudentPromotion() {
  const [students, setStudents] = useState([
    { id: '2401', name: 'Aarav Kumar', currentClass: '10-A', selected: true, newSection: 'A' },
    { id: '2402', name: 'Maya Singh', currentClass: '10-A', selected: true, newSection: 'A' },
    { id: '2403', name: 'Rohan Das', currentClass: '10-A', selected: false, newSection: 'B', detained: true },
    { id: '2404', name: 'Priya Sharma', currentClass: '10-A', selected: true, newSection: 'A' },
    { id: '2405', name: 'Arjun Patel', currentClass: '10-A', selected: true, newSection: 'B' },
  ]);

  const [showConfirmation, setShowConfirmation] = useState(false);

  const selectedCount = students.filter(s => s.selected).length;

  const handlePromote = () => {
    setShowConfirmation(false);
    toast.success(`Successfully promoted ${selectedCount} students to Class 11!`);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Student Promotion</h1>
        <p className="text-sm text-gray-500 mt-1">Promote students to the next academic year and class</p>
      </div>

      {/* Promotion Settings */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Promotion Settings</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Session</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>2024-25</option>
              <option>2023-24</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Promote To Session</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>2025-26</option>
              <option>2026-27</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">From Class</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Class 10</option>
              <option>Class 11</option>
              <option>Class 12</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">From Section</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>All Sections</option>
              <option>Section A</option>
              <option>Section B</option>
              <option>Section C</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">To Class</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Class 11</option>
              <option>Class 12</option>
            </select>
          </div>

          <div className="flex items-end">
            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Load Students
            </button>
          </div>
        </div>
      </div>

      {/* Students List */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Students to Promote ({students.length} students)
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {selectedCount} selected for promotion
              </p>
            </div>
            <button
              onClick={() => setStudents(students.map(s => ({ ...s, selected: !s.detained })))}
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Select All Eligible
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {students.map((student) => (
            <div key={student.id} className="p-4 hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  checked={student.selected}
                  onChange={(e) =>
                    setStudents(students.map(s => s.id === student.id ? { ...s, selected: e.target.checked } : s))
                  }
                  disabled={student.detained}
                  className="rounded border-gray-300"
                />

                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium text-gray-900">{student.name}</h3>
                    <span className="text-sm text-gray-600">#{student.id}</span>
                    {student.detained && (
                      <span className="inline-flex px-2 py-0.5 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                        Detained
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Current: {student.currentClass} → Promoting to: Class 11-{student.newSection}
                  </p>
                  {student.detained && (
                    <p className="text-xs text-red-600 mt-1">
                      Student marked as detained. Uncheck to exclude from promotion.
                    </p>
                  )}
                </div>

                <div className="w-32">
                  <label className="block text-xs font-medium text-gray-700 mb-1">New Section</label>
                  <select
                    value={student.newSection}
                    onChange={(e) =>
                      setStudents(students.map(s => s.id === student.id ? { ...s, newSection: e.target.value } : s))
                    }
                    disabled={!student.selected}
                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Options */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked className="rounded border-gray-300" />
            <span className="text-gray-700">Generate Transfer Certificates for Class 12 students</span>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked className="rounded border-gray-300" />
            <span className="text-gray-700">Send promotion notification to parents</span>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" defaultChecked className="rounded border-gray-300" />
            <span className="text-gray-700">Reset roll numbers for new session</span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-white border-t border-gray-200 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            {selectedCount} student{selectedCount !== 1 ? 's' : ''} will be promoted
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
              Preview Changes
            </button>
            <button
              onClick={() => setShowConfirmation(true)}
              disabled={selectedCount === 0}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <CheckCircle size={16} />
              Promote {selectedCount} Student{selectedCount !== 1 ? 's' : ''}
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="text-amber-600" size={20} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Confirm Student Promotion</h3>
                <p className="text-sm text-gray-600">
                  You are about to promote {selectedCount} student{selectedCount !== 1 ? 's' : ''} from Class 10 to Class 11.
                  This action cannot be undone.
                </p>

                {students.filter(s => !s.selected && !s.detained).length > 0 && (
                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-sm font-medium text-amber-900 mb-2">Excluded Students:</p>
                    <ul className="text-sm text-amber-800 space-y-1">
                      {students.filter(s => !s.selected && !s.detained).map(s => (
                        <li key={s.id}>• {s.name} (#{s.id})</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowConfirmation(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handlePromote}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Confirm Promotion
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
