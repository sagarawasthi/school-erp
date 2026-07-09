import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Phone, Mail, Calendar, MessageSquare, Star, FileText, CheckCircle, XCircle, ChevronDown, Clock, User, ArrowRight, Plus } from 'lucide-react';
import { toast } from 'sonner';

const ENQUIRY_STAGES = [
  { value: 'new', label: 'New Enquiry', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { value: 'contacted', label: 'Contacted', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { value: 'followup', label: 'Follow-up Scheduled', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { value: 'interested', label: 'Interested', color: 'bg-green-100 text-green-700 border-green-200' },
  { value: 'admission', label: 'Admission Done', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { value: 'discarded', label: 'Discarded', color: 'bg-red-100 text-red-700 border-red-200' },
];

export default function EnquiryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('info');
  const [currentStage, setCurrentStage] = useState('new');
  const [showStageDropdown, setShowStageDropdown] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);
  const [newNote, setNewNote] = useState('');

  const enquiry = {
    id: '1',
    parentName: 'Rajesh Kumar',
    studentName: 'Aarav Kumar',
    class: '10',
    contact: '+91-98765-43210',
    email: 'rajesh@email.com',
    leadScore: 85,
    status: 'New Enquiry',
    source: 'Website',
    createdDate: '28 Apr 2026',
    address: '123 Green Park, New Delhi - 110016',
    previousSchool: 'ABC Public School',
  };

  const interactionTimeline = [
    {
      id: 1,
      type: 'stage_change',
      text: 'Enquiry created',
      stage: 'New Enquiry',
      user: 'System',
      date: '28 Apr 2026, 10:30 AM',
      icon: 'plus'
    },
    {
      id: 2,
      type: 'call',
      text: 'Called parent - discussed admission process and fee structure',
      user: 'Sarah Johnson (Counselor)',
      date: '28 Apr 2026, 2:15 PM',
      icon: 'phone',
      duration: '15 mins'
    },
    {
      id: 3,
      type: 'note',
      text: 'Parent interested in school facilities. Requested a school visit for next week. Mentioned they are comparing with 2 other schools in the area.',
      user: 'Sarah Johnson (Counselor)',
      date: '28 Apr 2026, 2:20 PM',
      icon: 'note'
    },
    {
      id: 4,
      type: 'stage_change',
      text: 'Stage changed to Contacted',
      stage: 'Contacted',
      user: 'Sarah Johnson (Counselor)',
      date: '28 Apr 2026, 2:22 PM',
      icon: 'stage'
    },
    {
      id: 5,
      type: 'email',
      text: 'Sent admission brochure and fee details via email',
      user: 'Sarah Johnson (Counselor)',
      date: '28 Apr 2026, 3:45 PM',
      icon: 'mail'
    },
    {
      id: 6,
      type: 'followup',
      text: 'Follow-up scheduled for school visit on 30 Apr 2026 at 10:00 AM',
      user: 'Sarah Johnson (Counselor)',
      date: '28 Apr 2026, 4:00 PM',
      icon: 'calendar'
    },
    {
      id: 7,
      type: 'stage_change',
      text: 'Stage changed to Follow-up Scheduled',
      stage: 'Follow-up Scheduled',
      user: 'Sarah Johnson (Counselor)',
      date: '28 Apr 2026, 4:01 PM',
      icon: 'stage'
    },
  ];

  const followups = [
    { id: 1, date: '30 Apr 2026', time: '10:00 AM', task: 'School visit and campus tour', status: 'pending' },
    { id: 2, date: '2 May 2026', time: '3:00 PM', task: 'Follow-up call after visit', status: 'pending' },
  ];

  const handleStageChange = (stageValue: string) => {
    const stage = ENQUIRY_STAGES.find(s => s.value === stageValue);
    setCurrentStage(stageValue);
    setShowStageDropdown(false);
    toast.success(`Stage changed to ${stage?.label}`);
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      toast.success('Note added successfully');
      setNewNote('');
      setShowAddNote(false);
    }
  };

  const currentStageData = ENQUIRY_STAGES.find(s => s.value === currentStage);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/enquiry/pipeline')} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Enquiry Details</h1>
            <p className="text-sm text-gray-500 mt-1">Lead ID: #{enquiry.id}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => toast.success('Enquiry converted to admission!')}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
          >
            Convert to Admission
          </button>
          <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 font-medium">
            Discard Lead
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Profile Card */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold text-xl">
                  {enquiry.parentName.charAt(0)}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{enquiry.parentName}</h2>
                  <p className="text-gray-600">Student: {enquiry.studentName}</p>
                  <p className="text-sm text-gray-500 mt-1">Interested in Class {enquiry.class}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${
                  enquiry.leadScore >= 80 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  <Star size={14} fill="currentColor" />
                  Lead Score: {enquiry.leadScore}
                </div>
                <p className="text-sm text-gray-500 mt-2">{enquiry.createdDate}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                {enquiry.status}
              </span>
              <span className="inline-flex px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
                {enquiry.source}
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-200">
              <div className="flex">
                {[
                  { id: 'info', label: 'Basic Info' },
                  { id: 'followups', label: 'Follow-ups' },
                  { id: 'documents', label: 'Documents' },
                ].map((tab) => (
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
              {activeTab === 'info' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">Parent Name</span>
                    <span className="text-sm text-gray-900">{enquiry.parentName}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">Student Name</span>
                    <span className="text-sm text-gray-900">{enquiry.studentName}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">Phone</span>
                    <span className="text-sm text-gray-900">{enquiry.contact}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">Email</span>
                    <span className="text-sm text-gray-900">{enquiry.email}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">Class Interested</span>
                    <span className="text-sm text-gray-900">Class {enquiry.class}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">Source</span>
                    <span className="text-sm text-gray-900">{enquiry.source}</span>
                  </div>
                  <div className="md:col-span-2 flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">Address</span>
                    <span className="text-sm text-gray-900 text-right">{enquiry.address}</span>
                  </div>
                  <div className="md:col-span-2 flex justify-between py-3 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-600">Previous School</span>
                    <span className="text-sm text-gray-900">{enquiry.previousSchool}</span>
                  </div>
                </div>
              )}

              {activeTab === 'followups' && (
                <div className="space-y-3">
                  {followups.map((followup) => (
                    <div key={followup.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                          <Calendar className="text-amber-600" size={20} />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{followup.task}</h4>
                          <p className="text-sm text-gray-600 mt-0.5">
                            {followup.date} at {followup.time}
                          </p>
                        </div>
                      </div>
                      <button className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg">
                        Mark Done
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'documents' && (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="mx-auto mb-3 text-gray-400" size={48} />
                  <p className="text-lg font-medium mb-2">No documents uploaded</p>
                  <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                    Upload Document
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Move to Stage</h3>
            <div className="relative">
              <button
                onClick={() => setShowStageDropdown(!showStageDropdown)}
                className={`w-full flex items-center justify-between px-4 py-3 border rounded-xl font-medium transition-all ${currentStageData?.color || 'border-gray-300'}`}
              >
                <span className="text-sm">{currentStageData?.label}</span>
                <ChevronDown size={16} className={`transition-transform ${showStageDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showStageDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowStageDropdown(false)} />
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
                    {ENQUIRY_STAGES.map((stage) => (
                      <button
                        key={stage.value}
                        onClick={() => handleStageChange(stage.value)}
                        className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 ${
                          currentStage === stage.value ? 'bg-blue-50 font-medium' : ''
                        }`}
                      >
                        {stage.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => setShowAddNote(!showAddNote)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                <MessageSquare size={16} />
                Add Note
              </button>
              <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                <Phone size={16} />
                Call Parent
              </button>
              <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                <Mail size={16} />
                Send Email
              </button>
              <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                <Calendar size={16} />
                Schedule Follow-up
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interaction Timeline - Bottom Section */}
      <div className="mt-8 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-900 font-medium">Interaction Timeline & Journey</h2>
              <p className="text-sm text-gray-600 mt-0.5">Complete history of all interactions and stage changes</p>
            </div>
            <button
              onClick={() => setShowAddNote(!showAddNote)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm"
            >
              <Plus size={16} />
              Add Note
            </button>
          </div>
        </div>

        {/* Add Note Form */}
        {showAddNote && (
          <div className="px-6 py-4 bg-blue-50 border-b border-blue-100">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add a note about this enquiry..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={3}
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleAddNote}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Save Note
              </button>
              <button
                onClick={() => {
                  setShowAddNote(false);
                  setNewNote('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="p-6">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-gray-200" />

            {/* Timeline Items */}
            <div className="space-y-6">
              {interactionTimeline.map((item, index) => (
                <div key={item.id} className="relative pl-16 group">
                  {/* Timeline Dot */}
                  <div className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center shadow-sm transition-all group-hover:scale-110 ${
                    item.type === 'stage_change' ? 'bg-gradient-to-br from-blue-500 to-indigo-600' :
                    item.type === 'call' ? 'bg-gradient-to-br from-green-500 to-emerald-600' :
                    item.type === 'email' ? 'bg-gradient-to-br from-purple-500 to-pink-600' :
                    item.type === 'followup' ? 'bg-gradient-to-br from-amber-500 to-orange-600' :
                    'bg-gradient-to-br from-gray-500 to-slate-600'
                  }`}>
                    {item.icon === 'phone' && <Phone size={20} className="text-white" />}
                    {item.icon === 'mail' && <Mail size={20} className="text-white" />}
                    {item.icon === 'calendar' && <Calendar size={20} className="text-white" />}
                    {item.icon === 'note' && <MessageSquare size={20} className="text-white" />}
                    {item.icon === 'plus' && <Plus size={20} className="text-white" />}
                    {item.icon === 'stage' && <ArrowRight size={20} className="text-white" />}
                  </div>

                  {/* Timeline Content */}
                  <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <p className="text-gray-900 font-medium">{item.text}</p>
                        {item.stage && (
                          <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                            ENQUIRY_STAGES.find(s => s.label === item.stage)?.color || 'bg-gray-100 text-gray-700'
                          }`}>
                            {item.stage}
                          </span>
                        )}
                      </div>
                      {item.duration && (
                        <span className="ml-4 inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs">
                          <Clock size={12} />
                          {item.duration}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-3">
                      <span className="inline-flex items-center gap-1">
                        <User size={12} />
                        {item.user}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} />
                        {item.date}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
