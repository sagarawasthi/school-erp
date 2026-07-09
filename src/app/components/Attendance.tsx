import { useState } from 'react';
import { Calendar, Users, CheckCircle, XCircle, Clock, Download, Filter, ChevronDown, Save, LayoutGrid, List } from 'lucide-react';
import { toast } from 'sonner';

type AttendanceStatus = 'present' | 'absent' | 'leave' | 'late' | 'half-day';

type Student = {
  id: string;
  name: string;
  rollNo: number;
  class: string;
  photo?: string;
  status: AttendanceStatus;
  remarks: string;
};

const mockStudents: Student[] = [
  { id: '1', name: 'Aarav Kumar', rollNo: 1, class: '10-A', status: 'present', remarks: '' },
  { id: '2', name: 'Maya Singh', rollNo: 2, class: '10-A', status: 'present', remarks: '' },
  { id: '3', name: 'Rohan Das', rollNo: 3, class: '10-A', status: 'absent', remarks: 'Sick' },
  { id: '4', name: 'Priya Sharma', rollNo: 4, class: '10-A', status: 'present', remarks: '' },
  { id: '5', name: 'Arjun Patel', rollNo: 5, class: '10-A', status: 'leave', remarks: 'Family function' },
  { id: '6', name: 'Ananya Reddy', rollNo: 6, class: '10-A', status: 'present', remarks: '' },
  { id: '7', name: 'Kabir Verma', rollNo: 7, class: '10-A', status: 'late', remarks: 'Arrived 15 mins late' },
  { id: '8', name: 'Diya Gupta', rollNo: 8, class: '10-A', status: 'present', remarks: '' },
  { id: '9', name: 'Vivaan Joshi', rollNo: 9, class: '10-A', status: 'present', remarks: '' },
  { id: '10', name: 'Ishita Nair', rollNo: 10, class: '10-A', status: 'present', remarks: '' },
];

const ATTENDANCE_OPTIONS = [
  { value: 'present', label: 'Present', color: 'text-green-700 bg-green-50 border-green-200', icon: '✓' },
  { value: 'absent', label: 'Absent', color: 'text-red-700 bg-red-50 border-red-200', icon: '✗' },
  { value: 'leave', label: 'Leave', color: 'text-blue-700 bg-blue-50 border-blue-200', icon: 'L' },
  { value: 'late', label: 'Late', color: 'text-amber-700 bg-amber-50 border-amber-200', icon: '⏰' },
  { value: 'half-day', label: 'Half Day', color: 'text-purple-700 bg-purple-50 border-purple-200', icon: '½' },
];

// Generate mock monthly data
const generateMonthlyData = (students: Student[]) => {
  const days = 30; // April has 30 days
  const data: Record<string, Record<number, AttendanceStatus>> = {};

  students.forEach(student => {
    data[student.id] = {};
    for (let day = 1; day <= days; day++) {
      // Random attendance for demo
      const rand = Math.random();
      if (rand > 0.15) data[student.id][day] = 'present';
      else if (rand > 0.1) data[student.id][day] = 'absent';
      else if (rand > 0.05) data[student.id][day] = 'leave';
      else data[student.id][day] = 'late';
    }
  });

  return data;
};

export default function Attendance() {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [selectedDate, setSelectedDate] = useState('2026-05-03');
  const [selectedClass, setSelectedClass] = useState('10-A');
  const [viewMode, setViewMode] = useState<'daily' | 'monthly'>('daily');
  const [monthlyData] = useState(generateMonthlyData(mockStudents));

  const totalStudents = students.length;
  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.filter(s => s.status === 'absent').length;
  const leaveCount = students.filter(s => s.status === 'leave').length;
  const lateCount = students.filter(s => s.status === 'late').length;
  const attendancePercentage = totalStudents > 0 ? ((presentCount / totalStudents) * 100).toFixed(1) : 0;

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, status } : s));
  };

  const handleRemarksChange = (studentId: string, remarks: string) => {
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, remarks } : s));
  };

  const handleSaveAttendance = () => {
    toast.success('Attendance saved successfully!');
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getStatusColor = (status: AttendanceStatus) => {
    return ATTENDANCE_OPTIONS.find(opt => opt.value === status)?.color || '';
  };

  const getStatusIcon = (status: AttendanceStatus) => {
    return ATTENDANCE_OPTIONS.find(opt => opt.value === status)?.icon || '';
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">Attendance Management</h1>
          <p className="text-gray-600">Mark and track student attendance</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            <Download size={18} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shadow-sm">
              <Users size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-blue-900">{totalStudents}</span>
          </div>
          <p className="text-sm font-medium text-blue-800">Total Students</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-sm">
              <CheckCircle size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-green-900">{presentCount}</span>
          </div>
          <p className="text-sm font-medium text-green-800">Present Today</p>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-pink-100 border border-pink-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-pink-500 rounded-lg flex items-center justify-center shadow-sm">
              <XCircle size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-pink-900">{absentCount}</span>
          </div>
          <p className="text-sm font-medium text-pink-800">Absent Today</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center shadow-sm">
              <Calendar size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-purple-900">{leaveCount}</span>
          </div>
          <p className="text-sm font-medium text-purple-800">On Leave</p>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-sm">
              <Clock size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-amber-900">{attendancePercentage}%</span>
          </div>
          <p className="text-sm font-medium text-amber-800">Attendance Rate</p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="10-A">Class 10-A</option>
                <option value="10-B">Class 10-B</option>
                <option value="10-C">Class 10-C</option>
                <option value="11-A">Class 11-A</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('daily')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                viewMode === 'daily'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <List size={18} />
              <span>Daily View</span>
            </button>
            <button
              onClick={() => setViewMode('monthly')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                viewMode === 'monthly'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <LayoutGrid size={18} />
              <span>Monthly Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Daily View */}
      {viewMode === 'daily' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-gray-900 font-medium">Mark Attendance - {selectedDate}</h2>
            <button
              onClick={handleSaveAttendance}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm"
            >
              <Save size={16} />
              Save Attendance
            </button>
          </div>

          <div className="divide-y divide-gray-200">
            {students.map((student) => (
              <div key={student.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  {/* Student Photo & Info */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-sm flex-shrink-0">
                      {getInitials(student.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <h3 className="font-medium text-gray-900">{student.name}</h3>
                        <span className="text-sm text-gray-500">Roll #{student.rollNo}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-0.5">{student.class}</p>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex-shrink-0 w-48">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={student.status}
                      onChange={(e) => handleStatusChange(student.id, e.target.value as AttendanceStatus)}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium ${getStatusColor(student.status)}`}
                    >
                      {ATTENDANCE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.icon} {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Remarks Field */}
                <div className="mt-3 ml-16">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Remarks (optional)</label>
                  <input
                    type="text"
                    value={student.remarks}
                    onChange={(e) => handleRemarksChange(student.id, e.target.value)}
                    placeholder="Add any notes or comments..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Monthly Grid View */}
      {viewMode === 'monthly' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-gray-900 font-medium">Monthly Attendance Grid - April 2026</h2>
            <p className="text-sm text-gray-600 mt-0.5">Excel-like view showing attendance for the entire month</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase sticky left-0 bg-gray-50 z-10 border-r border-gray-200">
                    Student
                  </th>
                  <th className="px-2 py-3 text-center text-xs font-semibold text-gray-600 uppercase border-r border-gray-200">
                    Roll
                  </th>
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                    <th
                      key={day}
                      className={`px-2 py-3 text-center text-xs font-semibold uppercase border-r border-gray-200 ${
                        day === 3 ? 'bg-blue-50 text-blue-700' : 'text-gray-600'
                      }`}
                    >
                      {day}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {students.map((student) => {
                  const presentDays = Object.values(monthlyData[student.id] || {}).filter(s => s === 'present').length;
                  return (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-900 sticky left-0 bg-white hover:bg-gray-50 border-r border-gray-200 z-10">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                            {getInitials(student.name)}
                          </div>
                          <span className="truncate max-w-[150px]">{student.name}</span>
                        </div>
                      </td>
                      <td className="px-2 py-3 text-sm text-gray-600 text-center border-r border-gray-200">
                        {student.rollNo}
                      </td>
                      {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
                        const status = monthlyData[student.id]?.[day];
                        const isToday = day === 3;
                        return (
                          <td
                            key={day}
                            className={`px-2 py-3 text-center border-r border-gray-200 ${
                              isToday ? 'bg-blue-50' : ''
                            }`}
                          >
                            <span
                              className={`inline-flex items-center justify-center w-6 h-6 rounded text-xs font-bold ${
                                status === 'present' ? 'bg-green-100 text-green-700' :
                                status === 'absent' ? 'bg-red-100 text-red-700' :
                                status === 'leave' ? 'bg-blue-100 text-blue-700' :
                                status === 'late' ? 'bg-amber-100 text-amber-700' :
                                'bg-gray-100 text-gray-400'
                              }`}
                            >
                              {status === 'present' ? 'P' :
                               status === 'absent' ? 'A' :
                               status === 'leave' ? 'L' :
                               status === 'late' ? 'T' : '-'}
                            </span>
                          </td>
                        );
                      })}
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center px-2 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-medium">
                          {presentDays}/30
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <p className="text-xs font-medium text-gray-700 mb-2">Legend:</p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-green-100 text-green-700 rounded text-xs font-bold">P</span>
                <span className="text-xs text-gray-600">Present</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-red-100 text-red-700 rounded text-xs font-bold">A</span>
                <span className="text-xs text-gray-600">Absent</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-700 rounded text-xs font-bold">L</span>
                <span className="text-xs text-gray-600">Leave</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 bg-amber-100 text-amber-700 rounded text-xs font-bold">T</span>
                <span className="text-xs text-gray-600">Late</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
