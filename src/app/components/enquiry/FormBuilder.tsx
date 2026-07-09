import { useState } from 'react';
import { Plus, Eye, Link2, QrCode, Edit2, Trash2 } from 'lucide-react';

export default function FormBuilder() {
  const [forms, setForms] = useState([
    { id: 1, name: 'General Enquiry Form', fields: 8, submissions: 145, status: 'published', createdDate: '15 Mar 2026' },
    { id: 2, name: 'Class 10 Admission Form', fields: 12, submissions: 67, status: 'published', createdDate: '01 Apr 2026' },
    { id: 3, name: 'Scholarship Application', fields: 15, submissions: 23, status: 'draft', createdDate: '20 Apr 2026' },
  ]);

  const [showBuilder, setShowBuilder] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Form Builder</h1>
          <p className="text-sm text-gray-500 mt-1">Create and manage enquiry forms</p>
        </div>
        <button
          onClick={() => setShowBuilder(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          <Plus size={18} />
          Create New Form
        </button>
      </div>

      {!showBuilder ? (
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Form Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Fields</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Submissions</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Created</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {forms.map((form) => (
                <tr key={form.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{form.name}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{form.fields} fields</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{form.submissions}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full ${
                      form.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {form.status === 'published' ? '● Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{form.createdDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600 hover:text-blue-600" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600 hover:text-blue-600" title="Preview">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600 hover:text-blue-600" title="Share">
                        <Link2 size={16} />
                      </button>
                      <button className="p-1.5 hover:bg-gray-100 rounded text-gray-600 hover:text-blue-600" title="QR Code">
                        <QrCode size={16} />
                      </button>
                      <button className="p-1.5 hover:bg-red-50 rounded text-gray-600 hover:text-red-600" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Field Library */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Field Library</h3>
            <div className="space-y-2">
              {[
                { type: 'text', label: 'Text Input', icon: '📝' },
                { type: 'email', label: 'Email', icon: '📧' },
                { type: 'phone', label: 'Phone Number', icon: '📱' },
                { type: 'dropdown', label: 'Dropdown', icon: '⬇️' },
                { type: 'date', label: 'Date Picker', icon: '📅' },
                { type: 'textarea', label: 'Long Text', icon: '📄' },
                { type: 'file', label: 'File Upload', icon: '📎' },
                { type: 'checkbox', label: 'Checkbox', icon: '☑️' },
              ].map((field) => (
                <button
                  key={field.type}
                  className="w-full flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 text-left"
                >
                  <span className="text-xl">{field.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{field.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Form Preview */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Form Preview</h3>
              <button
                onClick={() => setShowBuilder(false)}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                ← Back to Forms
              </button>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-400">
              <p className="mb-2">Drag fields here</p>
              <p className="text-sm">or click on fields to add them</p>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Save Form
              </button>
            </div>
          </div>

          {/* Field Settings */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Field Settings</h3>
            <div className="text-sm text-gray-500 text-center py-8">
              Select a field to configure
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
