import { useState } from 'react';
import { Download, Printer, FileText } from 'lucide-react';

export default function Certificates() {
  const [certificateType, setCertificateType] = useState('bonafide');
  const [studentType, setStudentType] = useState('single');

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Generate Certificates</h1>
        <p className="text-sm text-gray-500 mt-1">Create and print student certificates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuration Panel */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Certificate Configuration</h2>

          <div className="space-y-6">
            {/* Certificate Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Certificate Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'bonafide', label: 'Bonafide' },
                  { id: 'character', label: 'Character' },
                  { id: 'study', label: 'Study Certificate' },
                  { id: 'custom', label: 'Custom' },
                ].map((type) => (
                  <label
                    key={type.id}
                    className={`flex items-center justify-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                      certificateType === type.id
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="certificateType"
                      value={type.id}
                      checked={certificateType === type.id}
                      onChange={(e) => setCertificateType(e.target.value)}
                      className="sr-only"
                    />
                    <span className="font-medium">{type.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Student Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Select Students
              </label>
              <div className="space-y-2">
                {[
                  { id: 'single', label: 'Single Student' },
                  { id: 'multiple', label: 'Multiple Students' },
                  { id: 'class', label: 'Entire Class' },
                ].map((type) => (
                  <label
                    key={type.id}
                    className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                  >
                    <input
                      type="radio"
                      name="studentType"
                      value={type.id}
                      checked={studentType === type.id}
                      onChange={(e) => setStudentType(e.target.value)}
                      className="text-blue-600"
                    />
                    <span className="text-sm font-medium">{type.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Student Search */}
            {studentType === 'single' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Student
                </label>
                <input
                  type="text"
                  placeholder="Type student name or ID..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {studentType === 'class' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Class 10</option>
                    <option>Class 11</option>
                    <option>Class 12</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Section</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>All</option>
                    <option>A</option>
                    <option>B</option>
                    <option>C</option>
                  </select>
                </div>
              </div>
            )}

            {/* Template Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Certificate Template
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Default Template</option>
                <option>Template 2 (with school logo)</option>
                <option>Template 3 (formal)</option>
              </select>
              <button className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
                Edit Template
              </button>
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Certificate Preview</h2>
            <span className="text-xs text-gray-500">A4 Size</span>
          </div>

          {/* Certificate Preview */}
          <div className="border-2 border-gray-300 rounded-lg p-8 bg-white shadow-sm aspect-[210/297]">
            {/* School Header */}
            <div className="text-center mb-8 pb-4 border-b-2 border-gray-800">
              <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3"></div>
              <h1 className="text-xl font-bold text-gray-900">GREENWOOD INTERNATIONAL SCHOOL</h1>
              <p className="text-sm text-gray-600 mt-1">123 Education Street, New Delhi - 110001</p>
              <p className="text-sm text-gray-600">Phone: +91-11-2345-6789 | Email: info@greenwood.edu</p>
            </div>

            {/* Certificate Content */}
            <div className="text-center space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-wide">
                {certificateType === 'bonafide'
                  ? 'Bonafide Certificate'
                  : certificateType === 'character'
                  ? 'Character Certificate'
                  : certificateType === 'study'
                  ? 'Study Certificate'
                  : 'Certificate'}
              </h2>

              <div className="text-left space-y-4 text-gray-700">
                <p className="leading-relaxed">
                  This is to certify that <span className="font-semibold border-b border-dotted border-gray-400 px-2">Aarav Kumar</span> is a bonafide student of this institution, studying in Class{' '}
                  <span className="font-semibold border-b border-dotted border-gray-400 px-2">10-A</span> during the academic year{' '}
                  <span className="font-semibold border-b border-dotted border-gray-400 px-2">2025-26</span>.
                </p>

                <p className="leading-relaxed">
                  His/Her date of birth as per school records is{' '}
                  <span className="font-semibold border-b border-dotted border-gray-400 px-2">15/08/2010</span>.
                </p>

                <p className="leading-relaxed">
                  This certificate is issued on request for{' '}
                  <span className="font-semibold border-b border-dotted border-gray-400 px-2">official purpose</span>.
                </p>
              </div>

              {/* Signature Section */}
              <div className="mt-12 pt-6 flex justify-between items-end">
                <div className="text-left">
                  <p className="text-sm text-gray-600">Date: <span className="font-medium">28/04/2026</span></p>
                  <p className="text-sm text-gray-600">Certificate No: <span className="font-medium">CERT/2026/0123</span></p>
                </div>
                <div className="text-center">
                  <div className="border-t border-gray-400 pt-2 mt-8">
                    <p className="font-semibold text-gray-900">Principal's Signature</p>
                    <p className="text-sm text-gray-600">(School Seal)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex gap-3">
            <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium">
              <Download size={18} />
              <span>Download PDF</span>
            </button>
            <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              <Printer size={18} />
              <span>Print</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
