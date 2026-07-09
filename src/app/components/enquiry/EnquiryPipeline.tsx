import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter, Plus, Phone, Mail, Calendar, Star, MoreVertical, Eye, CheckCircle, Clock } from 'lucide-react';

const mockEnquiries = [
  { id: '1', parentName: 'Rajesh Kumar', studentName: 'Aarav Kumar', class: '10', contact: '+91-98765-43210', email: 'rajesh@email.com', leadScore: 85, stage: 'New Enquiries', lastInteraction: '2 hours ago', source: 'Website', createdDate: '28 Apr 2026', nextFollowup: '-' },
  { id: '2', parentName: 'Priya Singh', studentName: 'Maya Singh', class: '11', contact: '+91-98765-43211', email: 'priya@email.com', leadScore: 72, stage: 'New Enquiries', lastInteraction: '5 hours ago', source: 'Walk-in', createdDate: '28 Apr 2026', nextFollowup: '-' },
  { id: '3', parentName: 'Amit Sharma', studentName: 'Rohan Sharma', class: '10', contact: '+91-98765-43212', email: 'amit@email.com', leadScore: 90, stage: 'Contacted', lastInteraction: '1 day ago', source: 'Referral', createdDate: '27 Apr 2026', nextFollowup: '29 Apr' },
  { id: '4', parentName: 'Sunita Verma', studentName: 'Priya Verma', class: '12', contact: '+91-98765-43213', email: 'sunita@email.com', leadScore: 78, stage: 'Follow-up Scheduled', lastInteraction: '3 hours ago', source: 'Campaign', createdDate: '26 Apr 2026', nextFollowup: '30 Apr' },
  { id: '5', parentName: 'Deepak Patel', studentName: 'Arjun Patel', class: '10', contact: '+91-98765-43214', email: 'deepak@email.com', leadScore: 88, stage: 'Interested', lastInteraction: '2 days ago', source: 'Website', createdDate: '25 Apr 2026', nextFollowup: '1 May' },
  { id: '6', parentName: 'Kavita Reddy', studentName: 'Ananya Reddy', class: '11', contact: '+91-98765-43215', email: 'kavita@email.com', leadScore: 92, stage: 'Admission Done', lastInteraction: '1 week ago', source: 'Referral', createdDate: '20 Apr 2026', nextFollowup: '-' },
  { id: '7', parentName: 'Vikram Gupta', studentName: 'Kabir Gupta', class: '10', contact: '+91-98765-43216', email: 'vikram@email.com', leadScore: 45, stage: 'Discarded', lastInteraction: '1 week ago', source: 'Phone', createdDate: '22 Apr 2026', nextFollowup: '-' },
  { id: '8', parentName: 'Neha Kapoor', studentName: 'Diya Kapoor', class: '12', contact: '+91-98765-43217', email: 'neha@email.com', leadScore: 81, stage: 'Follow-up Scheduled', lastInteraction: '1 hour ago', source: 'Website', createdDate: '28 Apr 2026', nextFollowup: 'Today' },
];

export default function EnquiryPipeline() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedStage, setSelectedStage] = useState('all');
  const [selectedEnquiries, setSelectedEnquiries] = useState<string[]>([]);

  const filteredEnquiries = selectedStage === 'all'
    ? mockEnquiries
    : mockEnquiries.filter(e => e.stage === selectedStage);

  const toggleSelectAll = () => {
    if (selectedEnquiries.length === filteredEnquiries.length) {
      setSelectedEnquiries([]);
    } else {
      setSelectedEnquiries(filteredEnquiries.map(e => e.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedEnquiries(prev =>
      prev.includes(id) ? prev.filter(eid => eid !== id) : [...prev, id]
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Enquiry Pipeline</h1>
          <p className="text-sm text-gray-500 mt-1">Manage leads and track conversion journey</p>
        </div>
        <Link
          to="/enquiry/add"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          <Plus size={18} />
          <span>Add Enquiry</span>
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name, phone, email..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter size={18} />
            <span>Filters</span>
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>All Classes</option>
                <option>Class 10</option>
                <option>Class 11</option>
                <option>Class 12</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>All Sources</option>
                <option>Website</option>
                <option>Walk-in</option>
                <option>Referral</option>
                <option>Campaign</option>
              </select>
              <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option>All Lead Scores</option>
                <option>Hot (80-100)</option>
                <option>Warm (50-79)</option>
                <option>Cold (0-49)</option>
              </select>
              <input
                type="date"
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>
        )}
      </div>

      {/* Stage Filter Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        <div className="border-b border-gray-200">
          <div className="flex overflow-x-auto">
            <button
              onClick={() => setSelectedStage('all')}
              className={`px-6 py-3 text-sm font-medium border-b-2 whitespace-nowrap ${
                selectedStage === 'all'
                  ? 'border-blue-600 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              All Enquiries ({mockEnquiries.length})
            </button>
            {[
              { id: 'New Enquiries', count: mockEnquiries.filter(e => e.stage === 'New Enquiries').length },
              { id: 'Contacted', count: mockEnquiries.filter(e => e.stage === 'Contacted').length },
              { id: 'Follow-up Scheduled', count: mockEnquiries.filter(e => e.stage === 'Follow-up Scheduled').length },
              { id: 'Interested', count: mockEnquiries.filter(e => e.stage === 'Interested').length },
              { id: 'Admission Done', count: mockEnquiries.filter(e => e.stage === 'Admission Done').length },
              { id: 'Discarded', count: mockEnquiries.filter(e => e.stage === 'Discarded').length },
            ].map((stage) => (
              <button
                key={stage.id}
                onClick={() => setSelectedStage(stage.id)}
                className={`px-6 py-3 text-sm font-medium border-b-2 whitespace-nowrap ${
                  selectedStage === stage.id
                    ? 'border-blue-600 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {stage.id} ({stage.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bulk Actions Bar */}
      {selectedEnquiries.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-blue-900">
            {selectedEnquiries.length} enquir{selectedEnquiries.length > 1 ? 'ies' : 'y'} selected
          </span>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-100 rounded-lg">
              Move to Stage
            </button>
            <button className="px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-100 rounded-lg">
              Send Email
            </button>
            <button className="px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-100 rounded-lg">
              Export
            </button>
          </div>
        </div>
      )}

      {/* Enquiries Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedEnquiries.length === filteredEnquiries.length && filteredEnquiries.length > 0}
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Lead Score</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Parent Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Student Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Class</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Contact</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Stage</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Source</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Created</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Last Interaction</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Next Follow-up</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEnquiries.map((enquiry) => (
                <tr key={enquiry.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedEnquiries.includes(enquiry.id)}
                      onChange={() => toggleSelect(enquiry.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${
                      enquiry.leadScore >= 80 ? 'bg-red-100 text-red-700' :
                      enquiry.leadScore >= 50 ? 'bg-amber-100 text-amber-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      <Star size={12} fill="currentColor" />
                      {enquiry.leadScore}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{enquiry.parentName}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{enquiry.studentName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Class {enquiry.class}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    <div>{enquiry.contact}</div>
                    <div className="text-xs text-gray-500">{enquiry.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full ${
                      enquiry.stage === 'New Enquiries' ? 'bg-blue-100 text-blue-800' :
                      enquiry.stage === 'Contacted' ? 'bg-purple-100 text-purple-800' :
                      enquiry.stage === 'Follow-up Scheduled' ? 'bg-amber-100 text-amber-800' :
                      enquiry.stage === 'Interested' ? 'bg-green-100 text-green-800' :
                      enquiry.stage === 'Admission Done' ? 'bg-teal-100 text-teal-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {enquiry.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{enquiry.source}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{enquiry.createdDate}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{enquiry.lastInteraction}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {enquiry.nextFollowup !== '-' ? (
                      <span className={`inline-flex items-center gap-1 ${
                        enquiry.nextFollowup === 'Today' ? 'text-red-600 font-medium' : 'text-gray-900'
                      }`}>
                        <Calendar size={12} />
                        {enquiry.nextFollowup}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/enquiry/${enquiry.id}`}
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </Link>
                      <button
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600"
                        title="Call"
                      >
                        <Phone size={16} />
                      </button>
                      <button
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600"
                        title="Email"
                      >
                        <Mail size={16} />
                      </button>
                      <button
                        className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600"
                        title="Schedule Follow-up"
                      >
                        <Calendar size={16} />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="border-t border-gray-200 px-4 py-3 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing <span className="font-medium">1-{filteredEnquiries.length}</span> of{' '}
            <span className="font-medium">{filteredEnquiries.length}</span> enquiries
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
              Previous
            </button>
            <button className="px-3 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-lg">1</button>
            <button className="px-3 py-1.5 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-2xl font-bold text-gray-900">48</div>
          <div className="text-sm text-gray-600 mt-1">Total Active Leads</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">8.3%</div>
          <div className="text-sm text-gray-600 mt-1">Conversion Rate</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-2xl font-bold text-amber-600">15</div>
          <div className="text-sm text-gray-600 mt-1">Follow-ups Due</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">4</div>
          <div className="text-sm text-gray-600 mt-1">Admissions This Week</div>
        </div>
      </div>
    </div>
  );
}
