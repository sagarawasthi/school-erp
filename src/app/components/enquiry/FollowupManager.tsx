import { useState } from 'react';
import { Calendar, Clock, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';

export default function FollowupManager() {
  const [activeTab, setActiveTab] = useState('today');

  const followups = {
    today: [
      { id: 1, time: '10:00 AM', parent: 'Rajesh Kumar', student: 'Aarav Kumar', class: '10', task: 'Schedule school visit', priority: 'high', phone: '+91-98765-43210' },
      { id: 2, time: '2:30 PM', parent: 'Priya Singh', student: 'Maya Singh', class: '11', task: 'Send admission form', priority: 'medium', phone: '+91-98765-43211' },
      { id: 3, time: '4:00 PM', parent: 'Amit Sharma', student: 'Rohan Sharma', class: '10', task: 'Follow-up call', priority: 'high', phone: '+91-98765-43212' },
    ],
    overdue: [
      { id: 4, time: 'Yesterday, 3:00 PM', parent: 'Sunita Verma', student: 'Priya Verma', class: '12', task: 'Call after school visit', priority: 'high', phone: '+91-98765-43213' },
    ],
    upcoming: [
      { id: 5, time: 'Tomorrow, 11:00 AM', parent: 'Deepak Patel', student: 'Arjun Patel', class: '10', task: 'Send fee structure', priority: 'low', phone: '+91-98765-43214' },
      { id: 6, time: '2 May, 10:00 AM', parent: 'Kavita Reddy', student: 'Ananya Reddy', class: '11', task: 'Follow-up on application', priority: 'medium', phone: '+91-98765-43215' },
    ],
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Follow-up & Task Manager</h1>
        <p className="text-sm text-gray-500 mt-1">Manage pending actions and reminders</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="text-blue-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{followups.today.length}</div>
              <div className="text-sm text-gray-600">Today's Follow-ups</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="text-red-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">{followups.overdue.length}</div>
              <div className="text-sm text-gray-600">Overdue Tasks</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="text-green-600" size={20} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{followups.upcoming.length}</div>
              <div className="text-sm text-gray-600">Upcoming</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="border-b border-gray-200">
          <div className="flex">
            {[
              { id: 'today', label: "Today's Follow-ups", count: followups.today.length },
              { id: 'overdue', label: 'Overdue', count: followups.overdue.length },
              { id: 'upcoming', label: 'Upcoming', count: followups.upcoming.length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {tab.label}
                <span className={`inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold rounded-full ${
                  activeTab === tab.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {followups[activeTab as keyof typeof followups].map((followup) => (
            <div key={followup.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    followup.priority === 'high' ? 'bg-red-100' :
                    followup.priority === 'medium' ? 'bg-amber-100' : 'bg-blue-100'
                  }`}>
                    <Calendar className={
                      followup.priority === 'high' ? 'text-red-600' :
                      followup.priority === 'medium' ? 'text-amber-600' : 'text-blue-600'
                    } size={20} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{followup.parent}</h3>
                      <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded ${
                        followup.priority === 'high' ? 'bg-red-100 text-red-700' :
                        followup.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {followup.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Student: {followup.student} • Class {followup.class}
                    </p>
                    <p className="text-sm font-medium text-gray-900 mb-3">{followup.task}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {followup.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone size={14} />
                        {followup.phone}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <button className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium text-sm">
                    <CheckCircle size={14} />
                    Mark Done
                  </button>
                  <div className="flex gap-2">
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Phone size={16} className="text-gray-600" />
                    </button>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Mail size={16} className="text-gray-600" />
                    </button>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Calendar size={16} className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {followups[activeTab as keyof typeof followups].length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <CheckCircle className="mx-auto mb-3 text-gray-400" size={48} />
              <p className="text-lg font-medium mb-2">All caught up!</p>
              <p className="text-sm">No {activeTab} follow-ups</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
