import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, Edit2, MoreVertical, Mail, FileText, Printer, Tag, Phone, MapPin } from 'lucide-react';

const tabs = [
  { id: 'personal', label: 'Personal' },
  { id: 'parents', label: 'Parents' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'fees', label: 'Fees' },
  { id: 'academic', label: 'Academic' },
  { id: 'timetable', label: 'Timetable' },
  { id: 'discipline', label: 'Discipline' },
  { id: 'documents', label: 'Documents' },
  { id: 'activity', label: 'Activity' },
];

export default function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');

  const student = {
    id: '2401',
    name: 'Aarav Kumar',
    class: '10-A',
    rollNo: 15,
    status: 'Active',
    phone: '+91-98765-43210',
    email: 'parent@email.com',
    admissionDate: '01/04/2023',
    dob: '15/08/2010',
    gender: 'Male',
    bloodGroup: 'O+',
    aadhar: '****-****-1234',
    academicYear: '2025-26',
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/students')} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Student Profile</h1>
            <p className="text-sm text-gray-500 mt-1">View and manage student information</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            to={`/students/${id}/edit`}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            <Edit2 size={16} />
            <span>Edit</span>
          </Link>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold text-3xl">
            {student.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{student.name}</h2>
                <p className="text-gray-600 mt-1">
                  Student ID: #{student.id} • Class {student.class}, Roll No: {student.rollNo}
                </p>
                <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Phone size={14} />
                    {student.phone}
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail size={14} />
                    {student.email}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                ● {student.status}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="inline-flex items-center px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                Transport
              </span>
              <span className="inline-flex items-center px-2.5 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                Sports Quota
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-200">
          <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Mail size={14} />
            Send Message
          </button>
          <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
            <FileText size={14} />
            Generate Report
          </button>
          <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Printer size={14} />
            Print Profile
          </button>
          <button className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Tag size={14} />
            Manage Tags
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200 overflow-x-auto">
          <div className="flex min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'personal' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Date of Birth</span>
                <span className="text-sm text-gray-900">{student.dob}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Gender</span>
                <span className="text-sm text-gray-900">{student.gender}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Blood Group</span>
                <span className="text-sm text-gray-900">{student.bloodGroup}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Aadhar Number</span>
                <span className="text-sm text-gray-900">{student.aadhar}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Admission Date</span>
                <span className="text-sm text-gray-900">{student.admissionDate}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Academic Year</span>
                <span className="text-sm text-gray-900">{student.academicYear}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Religion</span>
                <span className="text-sm text-gray-900">Hindu</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Category</span>
                <span className="text-sm text-gray-900">General</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Mother Tongue</span>
                <span className="text-sm text-gray-900">Hindi</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Nationality</span>
                <span className="text-sm text-gray-900">Indian</span>
              </div>
            </div>
          )}

          {activeTab === 'parents' && (
            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Father's Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Name</span>
                    <span className="text-sm text-gray-900">Rajesh Kumar</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Occupation</span>
                    <span className="text-sm text-gray-900">Engineer</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Phone</span>
                    <span className="text-sm text-gray-900">+91-98765-43210</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Email</span>
                    <span className="text-sm text-gray-900">rajesh@email.com</span>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Mother's Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Name</span>
                    <span className="text-sm text-gray-900">Priya Kumar</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Occupation</span>
                    <span className="text-sm text-gray-900">Teacher</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Phone</span>
                    <span className="text-sm text-gray-900">+91-98765-43211</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-sm font-medium text-gray-600">Email</span>
                    <span className="text-sm text-gray-900">priya@email.com</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <span className="font-medium">Primary Contact:</span> Father (Rajesh Kumar)
                </p>
              </div>
            </div>
          )}

          {activeTab === 'attendance' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-700">92%</div>
                  <div className="text-sm text-green-600 mt-1">Overall Attendance</div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-700">184</div>
                  <div className="text-sm text-blue-600 mt-1">Days Present</div>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-red-700">16</div>
                  <div className="text-sm text-red-600 mt-1">Days Absent</div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4">Monthly Breakdown</h3>
                <div className="space-y-3">
                  {['April', 'March', 'February', 'January'].map((month) => (
                    <div key={month} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{month} 2026</span>
                      <div className="flex items-center gap-3">
                        <div className="text-sm text-gray-600">
                          <span className="text-green-600 font-medium">18 Present</span> •{' '}
                          <span className="text-red-600 font-medium">2 Absent</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-900">90%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'fees' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-700">₹50,000</div>
                  <div className="text-sm text-blue-600 mt-1">Total Fee</div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-700">₹30,000</div>
                  <div className="text-sm text-green-600 mt-1">Paid</div>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-amber-700">₹20,000</div>
                  <div className="text-sm text-amber-600 mt-1">Pending</div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-600">15/04/2026</td>
                      <td className="px-4 py-3 text-sm text-gray-900">Q1 Tuition Fee</td>
                      <td className="px-4 py-3 text-sm text-gray-900">₹10,000</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          Paid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-600">15/01/2026</td>
                      <td className="px-4 py-3 text-sm text-gray-900">Q4 Tuition Fee</td>
                      <td className="px-4 py-3 text-sm text-gray-900">₹10,000</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          Paid
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-gray-600">Due: 15/07/2026</td>
                      <td className="px-4 py-3 text-sm text-gray-900">Q2 Tuition Fee</td>
                      <td className="px-4 py-3 text-sm text-gray-900">₹10,000</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
                          Pending
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-4">
              <div className="flex gap-4 border-l-4 border-blue-500 pl-4 py-2">
                <div className="flex-shrink-0 text-sm text-gray-500">28 Apr 2026</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Fee Payment Received</p>
                  <p className="text-sm text-gray-600">Q1 Tuition Fee - ₹10,000 paid</p>
                </div>
              </div>
              <div className="flex gap-4 border-l-4 border-green-500 pl-4 py-2">
                <div className="flex-shrink-0 text-sm text-gray-500">01 Apr 2026</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Promoted to Class 11</p>
                  <p className="text-sm text-gray-600">Promoted from Class 10-A to Class 11-A</p>
                </div>
              </div>
              <div className="flex gap-4 border-l-4 border-purple-500 pl-4 py-2">
                <div className="flex-shrink-0 text-sm text-gray-500">15 Mar 2026</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Behaviour Log Added</p>
                  <p className="text-sm text-gray-600">Positive: Helped classmate with project</p>
                </div>
              </div>
              <div className="flex gap-4 border-l-4 border-gray-300 pl-4 py-2">
                <div className="flex-shrink-0 text-sm text-gray-500">01 Apr 2023</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Student Admitted</p>
                  <p className="text-sm text-gray-600">Joined Class 10-A</p>
                </div>
              </div>
            </div>
          )}

          {!['personal', 'parents', 'attendance', 'fees', 'activity'].includes(activeTab) && (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg font-medium mb-2">{tabs.find(t => t.id === activeTab)?.label}</p>
              <p className="text-sm">Content for {activeTab} tab would appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
