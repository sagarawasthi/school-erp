import { useState } from 'react';
import { FileText, Download, Printer } from 'lucide-react';
import { toast } from 'sonner';

export default function TransferCertificate() {
  const [formData, setFormData] = useState({
    studentId: '2401',
    studentName: 'Aarav Kumar',
    tcNumber: 'TC/2026/001',
    issueDate: '2026-04-28',
    leavingDate: '',
    reason: '',
    conduct: 'good',
    lastClass: 'Class 10',
    qualifiedFor: 'Class 11',
    feeStatus: 'paid',
  });

  const handleGenerate = () => {
    toast.success('Transfer Certificate generated successfully!');
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Transfer Certificate</h1>
        <p className="text-sm text-gray-500 mt-1">Generate and issue Transfer Certificate for students</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">TC Details</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Student
              </label>
              <input
                type="text"
                value={formData.studentName}
                placeholder="Search student by name or ID..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">Current: Class 10-A, Roll No: 15</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">TC Number</label>
                <input
                  type="text"
                  value={formData.tcNumber}
                  disabled
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                />
                <p className="text-xs text-gray-500 mt-1">Auto-generated</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date</label>
                <input
                  type="date"
                  value={formData.issueDate}
                  onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Leaving <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={formData.leavingDate}
                onChange={(e) => setFormData({ ...formData, leavingDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Leaving <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                rows={3}
                placeholder="e.g., Parent's job transfer, Moving to another city..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Conduct <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-4">
                {['good', 'fair', 'excellent'].map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="conduct"
                      value={option}
                      checked={formData.conduct === option}
                      onChange={(e) => setFormData({ ...formData, conduct: e.target.value })}
                      className="text-blue-600"
                    />
                    <span className="text-sm capitalize">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Class Studied</label>
                <input
                  type="text"
                  value={formData.lastClass}
                  onChange={(e) => setFormData({ ...formData, lastClass: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Qualified For</label>
                <input
                  type="text"
                  value={formData.qualifiedFor}
                  onChange={(e) => setFormData({ ...formData, qualifiedFor: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fee Status</label>
              <div className="flex gap-4">
                {['paid', 'pending'].map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="feeStatus"
                      value={option}
                      checked={formData.feeStatus === option}
                      onChange={(e) => setFormData({ ...formData, feeStatus: e.target.value })}
                      className="text-blue-600"
                    />
                    <span className="text-sm capitalize">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 space-y-3">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                <span className="text-gray-700">Mark student as withdrawn</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                <span className="text-gray-700">Remove from active student rolls</span>
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-gray-700">Send notification to parent</span>
              </label>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">TC Preview</h2>
            <span className="text-xs text-gray-500">Official Format</span>
          </div>

          <div className="border-2 border-gray-300 rounded-lg p-6 bg-white shadow-sm min-h-[600px]">
            {/* Header */}
            <div className="text-center mb-6 pb-4 border-b-2 border-gray-800">
              <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto mb-2"></div>
              <h1 className="text-lg font-bold text-gray-900">GREENWOOD INTERNATIONAL SCHOOL</h1>
              <p className="text-xs text-gray-600 mt-1">Affiliated to CBSE, New Delhi</p>
              <p className="text-xs text-gray-600">School Code: 12345 | Affiliation No: 123456</p>
            </div>

            <h2 className="text-center text-xl font-bold text-gray-900 mb-6 uppercase">Transfer Certificate</h2>

            {/* TC Content */}
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">TC No:</span>
                <span className="col-span-2 font-medium">{formData.tcNumber}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Student Name:</span>
                <span className="col-span-2 font-medium">{formData.studentName}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Student ID:</span>
                <span className="col-span-2 font-medium">#{formData.studentId}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Date of Birth:</span>
                <span className="col-span-2 font-medium">15/08/2010</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Date of Admission:</span>
                <span className="col-span-2 font-medium">01/04/2023</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Date of Leaving:</span>
                <span className="col-span-2 font-medium">{formData.leavingDate || '___________'}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Last Class Studied:</span>
                <span className="col-span-2 font-medium">{formData.lastClass}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Qualified For:</span>
                <span className="col-span-2 font-medium">{formData.qualifiedFor}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Conduct:</span>
                <span className="col-span-2 font-medium capitalize">{formData.conduct}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Reason for Leaving:</span>
                <span className="col-span-2 font-medium">{formData.reason || '___________'}</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <span className="text-gray-600">Fee Status:</span>
                <span className="col-span-2 font-medium capitalize">
                  {formData.feeStatus === 'paid' ? (
                    <span className="text-green-600">All Dues Cleared</span>
                  ) : (
                    <span className="text-red-600">Pending Dues</span>
                  )}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-12 pt-6 border-t border-gray-300 flex justify-between items-end">
              <div>
                <p className="text-xs text-gray-600">Date: {formData.issueDate}</p>
                <p className="text-xs text-gray-600 mt-1">Place: New Delhi</p>
              </div>
              <div className="text-center">
                <div className="border-t border-gray-400 pt-2 mt-6 px-8">
                  <p className="text-sm font-semibold text-gray-900">Principal</p>
                  <p className="text-xs text-gray-600">(School Seal)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
              <Download size={16} />
              Download PDF
            </button>
            <button
              onClick={handleGenerate}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              <Printer size={16} />
              Print & Issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
