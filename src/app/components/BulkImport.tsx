import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Upload, FileText, Download, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const steps = ['Upload File', 'Map Columns', 'Validate Data', 'Preview', 'Import Complete'];

export default function BulkImport() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Bulk Import Students</h1>
        <p className="text-sm text-gray-500 mt-1">Import multiple students using CSV file</p>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
          </span>
          <span className="text-sm font-medium text-gray-700">{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between">
          {steps.map((step, index) => (
            <div key={step} className="flex flex-col items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  index < currentStep
                    ? 'bg-green-500 text-white'
                    : index === currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {index < currentStep ? '✓' : index + 1}
              </div>
              <span className="text-xs text-gray-600 mt-2 text-center hidden md:block">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {currentStep === 0 && (
          <div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer">
              <Upload className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Drag & Drop CSV file here</h3>
              <p className="text-sm text-gray-600 mb-4">or</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Browse Files
              </button>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
                  <Download size={16} />
                  Download Sample CSV Template
                </button>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">Requirements:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• CSV format only (.csv)</li>
                <li>• Maximum 1000 rows per file</li>
                <li>• Required columns: StudentID, FirstName, LastName, DOB, Class, Section</li>
                <li>• Date format: DD/MM/YYYY</li>
                <li>• File size limit: 5MB</li>
              </ul>
            </div>
          </div>
        )}

        {currentStep === 1 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Map CSV Columns to System Fields</h3>
            <p className="text-sm text-gray-600 mb-6">Match your CSV columns with the system fields</p>

            <div className="space-y-4">
              {[
                { csv: 'student_id', system: 'Student ID', required: true },
                { csv: 'first_name', system: 'First Name', required: true },
                { csv: 'last_name', system: 'Last Name', required: true },
                { csv: 'dob', system: 'Date of Birth', required: true },
                { csv: 'class', system: 'Class', required: true },
                { csv: 'section', system: 'Section', required: true },
                { csv: 'roll_no', system: 'Roll Number', required: false },
                { csv: 'gender', system: 'Gender', required: false },
                { csv: 'parent_phone', system: 'Parent Contact', required: false },
              ].map((field) => (
                <div key={field.csv} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <div className="bg-gray-50 px-4 py-2 rounded border border-gray-200">
                    <code className="text-sm font-mono">{field.csv}</code>
                  </div>
                  <div className="text-center text-gray-400">→</div>
                  <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value={field.system}>{field.system}</option>
                    <option value="">Skip (Don't import)</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle className="text-green-600" size={24} />
                <div>
                  <div className="text-2xl font-bold text-green-700">95</div>
                  <div className="text-sm text-green-600">Valid Rows</div>
                </div>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                <XCircle className="text-red-600" size={24} />
                <div>
                  <div className="text-2xl font-bold text-red-700">5</div>
                  <div className="text-sm text-red-600">Rows with Errors</div>
                </div>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-4">Validation Errors</h3>

            <div className="space-y-3">
              <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                <div className="flex items-start gap-3">
                  <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={18} />
                  <div className="flex-1">
                    <p className="font-medium text-red-900">Row 12: Invalid date format</p>
                    <p className="text-sm text-red-700 mt-1">
                      DOB field "32/13/2010" is not a valid date. Expected format: DD/MM/YYYY
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                <div className="flex items-start gap-3">
                  <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={18} />
                  <div className="flex-1">
                    <p className="font-medium text-red-900">Row 23: Invalid class</p>
                    <p className="text-sm text-red-700 mt-1">
                      Class "11-Z" does not exist in the system. Available classes: 10, 11, 12
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                <div className="flex items-start gap-3">
                  <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={18} />
                  <div className="flex-1">
                    <p className="font-medium text-red-900">Row 45: Duplicate Student ID</p>
                    <p className="text-sm text-red-700 mt-1">
                      Student ID "2401" already exists in the system
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium flex items-center gap-2">
                <Download size={16} />
                Download Error Report
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                Fix Errors in CSV
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview Import Data</h3>
            <p className="text-sm text-gray-600 mb-4">Review the first 10 records before importing</p>

            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left font-semibold text-gray-600">ID</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-600">Name</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-600">DOB</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-600">Class</th>
                    <th className="px-4 py-2 text-left font-semibold text-gray-600">Gender</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i}>
                      <td className="px-4 py-2">250{i + 1}</td>
                      <td className="px-4 py-2">Student {i + 1}</td>
                      <td className="px-4 py-2">15/08/2010</td>
                      <td className="px-4 py-2">10-A</td>
                      <td className="px-4 py-2">{i % 2 === 0 ? 'Male' : 'Female'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="font-medium text-amber-900">Import Options</p>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center gap-2 text-sm text-amber-800">
                      <input type="checkbox" defaultChecked className="rounded" />
                      Skip rows with errors (import only valid rows)
                    </label>
                    <label className="flex items-center gap-2 text-sm text-amber-800">
                      <input type="checkbox" defaultChecked className="rounded" />
                      Send welcome email to parents
                    </label>
                    <label className="flex items-center gap-2 text-sm text-amber-800">
                      <input type="checkbox" className="rounded" />
                      Auto-assign roll numbers
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="text-green-600" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Import Successful!</h3>
            <p className="text-gray-600 mb-6">95 students have been imported successfully</p>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 max-w-md mx-auto mb-6">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Rows Processed:</span>
                  <span className="font-medium text-gray-900">100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Successfully Imported:</span>
                  <span className="font-medium text-green-600">95</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Skipped (Errors):</span>
                  <span className="font-medium text-red-600">5</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium flex items-center gap-2">
                <Download size={16} />
                Download Import Report
              </button>
              <button
                onClick={() => navigate('/students')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                View Imported Students
              </button>
              <button
                onClick={() => setCurrentStep(0)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
              >
                Import Another File
              </button>
            </div>
          </div>
        )}

        {/* Navigation */}
        {currentStep < 4 && (
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Back
            </button>
            <span className="text-sm text-gray-600">
              Step {currentStep + 1} of {steps.length}
            </span>
            <button
              onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              {currentStep === 3 ? 'Import Students' : 'Next Step →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
