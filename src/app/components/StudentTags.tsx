import { useState } from 'react';
import { Plus, Edit2, X, Tag as TagIcon } from 'lucide-react';

export default function StudentTags() {
  const [tags, setTags] = useState([
    { id: 1, name: 'Sports Quota', color: 'blue', students: 23 },
    { id: 2, name: 'Scholarship', color: 'green', students: 45 },
    { id: 3, name: 'Special Needs', color: 'purple', students: 12 },
    { id: 4, name: 'Hostel', color: 'orange', students: 89 },
    { id: 5, name: 'Transport', color: 'indigo', students: 234 },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Tags & Custom Fields</h1>
          <p className="text-sm text-gray-500 mt-1">Organize students with tags and custom attributes</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          <Plus size={18} />
          Create New Tag
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        <div className="border-b border-gray-200">
          <div className="flex">
            <button className="px-6 py-3 text-sm font-medium border-b-2 border-blue-600 text-blue-600 bg-blue-50">
              Tags
            </button>
            <button className="px-6 py-3 text-sm font-medium border-b-2 border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50">
              Custom Fields
            </button>
          </div>
        </div>
      </div>

      {/* Tags List */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-6">
        <div className="divide-y divide-gray-200">
          {tags.map((tag) => (
            <div key={tag.id} className="p-4 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 bg-${tag.color}-100 rounded-lg flex items-center justify-center`}>
                    <TagIcon className={`text-${tag.color}-600`} size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{tag.name}</h3>
                    <p className="text-sm text-gray-600 mt-0.5">{tag.students} students</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600">
                    <Edit2 size={16} />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-red-600">
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assign Tags Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Assign Tags to Students</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Students</label>
            <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-left text-sm text-gray-600">
              Click to select students (0 selected)
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Tag</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Choose a tag...</option>
              {tags.map((tag) => (
                <option key={tag.id} value={tag.id}>
                  {tag.name}
                </option>
              ))}
            </select>
          </div>

          <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Apply Tag to Selected Students
          </button>
        </div>
      </div>

      {/* Create Tag Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Create New Tag</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tag Name</label>
                <input
                  type="text"
                  placeholder="e.g., Library Members"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tag Color</label>
                <div className="grid grid-cols-6 gap-2">
                  {['blue', 'green', 'red', 'yellow', 'purple', 'pink', 'indigo', 'orange', 'teal', 'cyan', 'lime', 'gray'].map(
                    (color) => (
                      <button
                        key={color}
                        className={`w-10 h-10 rounded-lg bg-${color}-500 hover:ring-2 hover:ring-offset-2 hover:ring-${color}-500`}
                      />
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Brief description of this tag..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Create Tag
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
