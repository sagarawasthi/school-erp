import { useState } from 'react';
import { Upload, FileText, Image, Download, Eye, Folder } from 'lucide-react';

export default function DocumentVault() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { name: 'Birth Certificates', count: 523, icon: FileText },
    { name: 'Aadhar Cards', count: 498, icon: FileText },
    { name: 'Transfer Certificates', count: 156, icon: FileText },
    { name: 'Medical Records', count: 234, icon: FileText },
    { name: 'Photos', count: 789, icon: Image },
    { name: 'Other Documents', count: 345, icon: FileText },
  ];

  const recentFiles = [
    { name: 'TC_AaravKumar_2401.pdf', student: 'Aarav Kumar (#2401)', date: 'Today', size: '245 KB' },
    { name: 'Photo_MayaSingh_2402.jpg', student: 'Maya Singh (#2402)', date: 'Today', size: '1.2 MB' },
    { name: 'Medical_RohanDas_2403.pdf', student: 'Rohan Das (#2403)', date: 'Yesterday', size: '189 KB' },
    { name: 'Aadhar_PriyaSharma_2404.pdf', student: 'Priya Sharma (#2404)', date: 'Yesterday', size: '156 KB' },
    { name: 'Birth_ArjunPatel_2405.pdf', student: 'Arjun Patel (#2405)', date: '2 days ago', size: '312 KB' },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Vault</h1>
          <p className="text-sm text-gray-500 mt-1">Centralized storage for all student documents</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
          <Upload size={18} />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Search documents..."
            className="md:col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Document Types</option>
            <option>Birth Certificates</option>
            <option>Aadhar Cards</option>
            <option>Transfer Certificates</option>
            <option>Medical Records</option>
            <option>Photos</option>
          </select>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>2025-26</option>
            <option>2024-25</option>
            <option>2023-24</option>
          </select>
        </div>
      </div>

      {/* Document Categories */}
      {!selectedCategory && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-md transition-all text-left group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                      <Icon className="text-blue-600" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{category.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{category.count} files</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Recent Uploads */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-900">Recent Uploads</h2>
            </div>

            <div className="divide-y divide-gray-200">
              {recentFiles.map((file, index) => (
                <div key={index} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        {file.name.endsWith('.pdf') ? (
                          <FileText className="text-red-600" size={20} />
                        ) : (
                          <Image className="text-blue-600" size={20} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 truncate">{file.name}</h3>
                        <p className="text-sm text-gray-600 mt-0.5">
                          {file.student} • {file.size}
                        </p>
                      </div>
                      <span className="text-sm text-gray-500 hidden sm:block">{file.date}</span>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600" title="View">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-blue-600" title="Download">
                        <Download size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
                View all documents →
              </button>
            </div>
          </div>
        </>
      )}

      {/* Category View */}
      {selectedCategory && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className="p-1 hover:bg-gray-200 rounded"
              >
                ←
              </button>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{selectedCategory}</h2>
                <p className="text-sm text-gray-600">
                  {categories.find(c => c.name === selectedCategory)?.count} files
                </p>
              </div>
            </div>
            <button className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg">
              Upload to this category
            </button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                    <FileText className="text-gray-400" size={32} />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 truncate">Document_{i + 1}.pdf</h3>
                  <p className="text-xs text-gray-500 mt-1">Student #{2401 + i}</p>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 p-1.5 text-xs border border-gray-300 rounded hover:bg-gray-50">
                      <Eye size={12} className="inline mr-1" />
                      View
                    </button>
                    <button className="flex-1 p-1.5 text-xs border border-gray-300 rounded hover:bg-gray-50">
                      <Download size={12} className="inline mr-1" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
