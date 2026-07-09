import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter, Plus, Download, MoreVertical, Eye, Edit2, Trash2, Mail, Tag, Settings2, X, ChevronLeft, ChevronRight, MessageSquare, UserPlus, ArrowUpDown } from 'lucide-react';

const mockStudents = [
  { id: '2401', name: 'Aarav Kumar', class: '10-A', rollNo: 15, gender: 'Male', parent: '+91-98765-43210', status: 'Active', photo: '', email: 'aarav.kumar@school.edu' },
  { id: '2402', name: 'Maya Singh', class: '10-A', rollNo: 16, gender: 'Female', parent: '+91-98765-43211', status: 'Active', photo: '', email: 'maya.singh@school.edu' },
  { id: '2403', name: 'Rohan Das', class: '10-B', rollNo: 5, gender: 'Male', parent: '+91-98765-43212', status: 'Active', photo: '', email: 'rohan.das@school.edu' },
  { id: '2404', name: 'Priya Sharma', class: '10-A', rollNo: 17, gender: 'Female', parent: '+91-98765-43213', status: 'Active', photo: '', email: 'priya.sharma@school.edu' },
  { id: '2405', name: 'Arjun Patel', class: '10-B', rollNo: 6, gender: 'Male', parent: '+91-98765-43214', status: 'Active', photo: '', email: 'arjun.patel@school.edu' },
  { id: '2406', name: 'Ananya Reddy', class: '10-C', rollNo: 8, gender: 'Female', parent: '+91-98765-43215', status: 'Active', photo: '', email: 'ananya.reddy@school.edu' },
  { id: '2407', name: 'Kabir Verma', class: '10-A', rollNo: 18, gender: 'Male', parent: '+91-98765-43216', status: 'Inactive', photo: '', email: 'kabir.verma@school.edu' },
  { id: '2408', name: 'Diya Gupta', class: '10-C', rollNo: 9, gender: 'Female', parent: '+91-98765-43217', status: 'Active', photo: '', email: 'diya.gupta@school.edu' },
  { id: '2409', name: 'Aditya Mehta', class: '11-A', rollNo: 3, gender: 'Male', parent: '+91-98765-43218', status: 'Active', photo: '', email: 'aditya.mehta@school.edu' },
  { id: '2410', name: 'Sneha Iyer', class: '11-B', rollNo: 12, gender: 'Female', parent: '+91-98765-43219', status: 'Active', photo: '', email: 'sneha.iyer@school.edu' },
  { id: '2411', name: 'Vivaan Joshi', class: '11-A', rollNo: 4, gender: 'Male', parent: '+91-98765-43220', status: 'Active', photo: '', email: 'vivaan.joshi@school.edu' },
  { id: '2412', name: 'Ishita Nair', class: '11-C', rollNo: 7, gender: 'Female', parent: '+91-98765-43221', status: 'Active', photo: '', email: 'ishita.nair@school.edu' },
];

type FilterState = {
  class: string;
  section: string;
  status: string;
  gender: string;
};

type ColumnKey = 'avatar' | 'studentId' | 'name' | 'class' | 'rollNo' | 'gender' | 'parent' | 'status';

export default function BrowseStudents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [showColumnMenu, setShowColumnMenu] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterState>({
    class: '',
    section: '',
    status: '',
    gender: '',
  });
  const [visibleColumns, setVisibleColumns] = useState<ColumnKey[]>([
    'avatar',
    'studentId',
    'name',
    'class',
    'rollNo',
    'gender',
    'parent',
    'status',
  ]);

  const activeFilters = Object.entries(filters)
    .filter(([_, value]) => value !== '')
    .map(([key, value]) => ({ key, value }));

  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.includes(searchQuery) ||
      student.class.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.parent.includes(searchQuery);

    const matchesFilters =
      (!filters.class || student.class.startsWith(filters.class)) &&
      (!filters.section || student.class.endsWith(filters.section)) &&
      (!filters.status || student.status === filters.status) &&
      (!filters.gender || student.gender === filters.gender);

    return matchesSearch && matchesFilters;
  });

  const totalPages = Math.ceil(filteredStudents.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedStudents = filteredStudents.slice(startIndex, startIndex + rowsPerPage);

  const toggleSelectAll = () => {
    if (selectedStudents.length === paginatedStudents.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(paginatedStudents.map(s => s.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedStudents(prev =>
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  const removeFilter = (key: string) => {
    setFilters(prev => ({ ...prev, [key]: '' }));
  };

  const clearAllFilters = () => {
    setFilters({ class: '', section: '', status: '', gender: '' });
  };

  const toggleColumn = (column: ColumnKey) => {
    setVisibleColumns(prev =>
      prev.includes(column) ? prev.filter(c => c !== column) : [...prev, column]
    );
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-gray-900 mb-1">Students Directory</h1>
          <p className="text-gray-600">Manage and organize all student records in your institution</p>
        </div>
        <Link
          to="/students/add"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-sm hover:shadow font-medium"
        >
          <Plus size={18} />
          <span>Add Student</span>
        </Link>
      </div>

      {/* Search and Controls Bar */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-4">
        <div className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name, ID, parent contact, or class..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 hover:bg-white transition-colors"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilterDrawer(true)}
                className="inline-flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all font-medium"
              >
                <Filter size={18} />
                <span className="hidden sm:inline">Filters</span>
                {activeFilters.length > 0 && (
                  <span className="ml-1 px-2 py-0.5 bg-blue-600 text-white rounded-full text-xs">
                    {activeFilters.length}
                  </span>
                )}
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowColumnMenu(!showColumnMenu)}
                  className="inline-flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all"
                  title="Customize columns"
                >
                  <Settings2 size={18} />
                </button>
                {showColumnMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-gray-200 shadow-xl z-50">
                    <div className="p-3 border-b border-gray-200">
                      <p className="font-medium text-gray-900">Show columns</p>
                    </div>
                    <div className="p-2 space-y-1 max-h-80 overflow-y-auto">
                      {[
                        { key: 'avatar' as const, label: 'Avatar' },
                        { key: 'studentId' as const, label: 'Student ID' },
                        { key: 'name' as const, label: 'Name' },
                        { key: 'class' as const, label: 'Class' },
                        { key: 'rollNo' as const, label: 'Roll No' },
                        { key: 'gender' as const, label: 'Gender' },
                        { key: 'parent' as const, label: 'Parent Contact' },
                        { key: 'status' as const, label: 'Status' },
                      ].map((column) => (
                        <label
                          key={column.key}
                          className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={visibleColumns.includes(column.key)}
                            onChange={() => toggleColumn(column.key)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-sm">{column.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="px-4 pb-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600">Active filters:</span>
            {activeFilters.map(({ key, value }) => (
              <span
                key={key}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg border border-blue-200"
              >
                <span className="text-sm font-medium">
                  {key.charAt(0).toUpperCase() + key.slice(1)}: {value}
                </span>
                <button
                  onClick={() => removeFilter(key)}
                  className="hover:bg-blue-100 rounded-full transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
            <button
              onClick={clearAllFilters}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium ml-2"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Bulk Actions Sticky Bar */}
      {selectedStudents.length > 0 && (
        <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-blue-700 border border-blue-700 rounded-xl shadow-lg p-4 mb-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="text-white font-medium">{selectedStudents.length}</span>
            </div>
            <span className="text-white font-medium">
              {selectedStudents.length} student{selectedStudents.length > 1 ? 's' : ''} selected
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center gap-2 transition-all backdrop-blur-sm border border-white/20 font-medium">
              <Download size={16} />
              <span>Export</span>
            </button>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center gap-2 transition-all backdrop-blur-sm border border-white/20 font-medium">
              <MessageSquare size={16} />
              <span>Send SMS</span>
            </button>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center gap-2 transition-all backdrop-blur-sm border border-white/20 font-medium">
              <UserPlus size={16} />
              <span>Promote</span>
            </button>
            <button
              onClick={() => setSelectedStudents([])}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all backdrop-blur-sm border border-white/20"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Students Table */}
      {filteredStudents.length === 0 ? (
        <EmptyState searchQuery={searchQuery} hasFilters={activeFilters.length > 0} />
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/80 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <input
                      type="checkbox"
                      checked={selectedStudents.length === paginatedStudents.length && paginatedStudents.length > 0}
                      onChange={toggleSelectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                  {visibleColumns.includes('avatar') && (
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Avatar
                    </th>
                  )}
                  {visibleColumns.includes('studentId') && (
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Student ID
                    </th>
                  )}
                  {visibleColumns.includes('name') && (
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Name
                    </th>
                  )}
                  {visibleColumns.includes('class') && (
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Class
                    </th>
                  )}
                  {visibleColumns.includes('rollNo') && (
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Roll No
                    </th>
                  )}
                  {visibleColumns.includes('gender') && (
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Gender
                    </th>
                  )}
                  {visibleColumns.includes('parent') && (
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Parent Contact
                    </th>
                  )}
                  {visibleColumns.includes('status') && (
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                  )}
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-gray-50/50 transition-colors cursor-pointer group"
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('a, button, input')) return;
                      window.location.href = `/students/${student.id}`;
                    }}
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.id)}
                        onChange={(e) => {
                          e.stopPropagation();
                          toggleSelect(student.id);
                        }}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    {visibleColumns.includes('avatar') && (
                      <td className="px-6 py-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-sm">
                          {getInitials(student.name)}
                        </div>
                      </td>
                    )}
                    {visibleColumns.includes('studentId') && (
                      <td className="px-6 py-4 text-sm font-mono text-gray-900">{student.id}</td>
                    )}
                    {visibleColumns.includes('name') && (
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900">{student.name}</span>
                          <span className="text-sm text-gray-500">{student.email}</span>
                        </div>
                      </td>
                    )}
                    {visibleColumns.includes('class') && (
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-gray-100 text-gray-800 text-sm font-medium">
                          {student.class}
                        </span>
                      </td>
                    )}
                    {visibleColumns.includes('rollNo') && (
                      <td className="px-6 py-4 text-sm text-gray-600">{student.rollNo}</td>
                    )}
                    {visibleColumns.includes('gender') && (
                      <td className="px-6 py-4 text-sm text-gray-600">{student.gender}</td>
                    )}
                    {visibleColumns.includes('parent') && (
                      <td className="px-6 py-4 text-sm text-gray-600 font-mono">{student.parent}</td>
                    )}
                    {visibleColumns.includes('status') && (
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            student.status === 'Active'
                              ? 'bg-green-100 text-green-800 border border-green-200'
                              : 'bg-gray-100 text-gray-800 border border-gray-200'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full mr-2 ${
                              student.status === 'Active' ? 'bg-green-600' : 'bg-gray-600'
                            }`}
                          ></span>
                          {student.status}
                        </span>
                      </td>
                    )}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link
                          to={`/students/${student.id}`}
                          className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600 transition-colors"
                          title="View Profile"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Eye size={16} />
                        </Link>
                        <Link
                          to={`/students/${student.id}/edit`}
                          className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600 transition-colors"
                          title="Edit"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Edit2 size={16} />
                        </Link>
                        <button
                          className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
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
          <div className="border-t border-gray-200 bg-gray-50/50 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">Rows per page:</label>
                <select
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>
              <div className="text-sm text-gray-600">
                Showing{' '}
                <span className="font-medium text-gray-900">
                  {startIndex + 1}-{Math.min(startIndex + rowsPerPage, filteredStudents.length)}
                </span>{' '}
                of <span className="font-medium text-gray-900">{filteredStudents.length}</span> students
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
              >
                <ChevronLeft size={16} />
                <span className="hidden sm:inline">Previous</span>
              </button>
              <div className="hidden sm:flex gap-1">
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      currentPage === page
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter Drawer */}
      <FilterDrawer
        isOpen={showFilterDrawer}
        onClose={() => setShowFilterDrawer(false)}
        filters={filters}
        setFilters={setFilters}
      />

      {/* Click outside to close column menu */}
      {showColumnMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowColumnMenu(false)}
        />
      )}
    </div>
  );
}

// Filter Drawer Component
function FilterDrawer({
  isOpen,
  onClose,
  filters,
  setFilters,
}: {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
}) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleApply = () => {
    setFilters(localFilters);
    onClose();
  };

  const handleClear = () => {
    const emptyFilters = { class: '', section: '', status: '', gender: '' };
    setLocalFilters(emptyFilters);
    setFilters(emptyFilters);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-gray-900 font-medium">Filters</h2>
              <p className="text-sm text-gray-600 mt-0.5">Refine your student search</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Filter Options */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Class</label>
              <select
                value={localFilters.class}
                onChange={(e) => setLocalFilters({ ...localFilters, class: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Classes</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Section</label>
              <select
                value={localFilters.section}
                onChange={(e) => setLocalFilters({ ...localFilters, section: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Sections</option>
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Status</label>
              <select
                value={localFilters.status}
                onChange={(e) => setLocalFilters({ ...localFilters, status: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Alumni">Alumni</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">Gender</label>
              <select
                value={localFilters.gender}
                onChange={(e) => setLocalFilters({ ...localFilters, gender: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex gap-3">
              <button
                onClick={handleClear}
                className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 transition-colors font-medium"
              >
                Clear All
              </button>
              <button
                onClick={handleApply}
                className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Empty State Component
function EmptyState({ searchQuery, hasFilters }: { searchQuery: string; hasFilters: boolean }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Search size={32} className="text-gray-400" />
        </div>
        <h3 className="text-gray-900 font-medium mb-2">
          {searchQuery || hasFilters ? 'No students found' : 'No students yet'}
        </h3>
        <p className="text-gray-600 mb-6">
          {searchQuery || hasFilters
            ? 'Try adjusting your search or filters to find what you are looking for.'
            : 'Get started by adding your first student to the directory.'}
        </p>
        {!searchQuery && !hasFilters && (
          <Link
            to="/students/add"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus size={18} />
            <span>Add First Student</span>
          </Link>
        )}
      </div>
    </div>
  );
}

// Loading Skeleton Component
function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      {/* Header Skeleton */}
      <div className="flex justify-between items-center">
        <div>
          <div className="h-8 w-48 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div className="h-4 w-64 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="h-10 w-32 bg-gray-200 rounded-xl animate-pulse"></div>
      </div>

      {/* Search Bar Skeleton */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="h-12 bg-gray-200 rounded-xl animate-pulse"></div>
      </div>

      {/* Table Skeleton */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div>
                <div className="h-3 bg-gray-200 rounded animate-pulse w-1/3"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
