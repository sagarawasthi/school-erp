import { useState } from 'react';
import { Plus, X, Search } from 'lucide-react';

export default function AdvancedSearch() {
  const [rules, setRules] = useState([
    { id: 1, field: 'class', operator: 'is', value: '10-A', logic: 'AND' },
  ]);

  const addRule = () => {
    setRules([...rules, { id: Date.now(), field: 'gender', operator: 'is', value: 'male', logic: 'AND' }]);
  };

  const removeRule = (id: number) => {
    setRules(rules.filter((r) => r.id !== id));
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Advanced Student Search</h1>
        <p className="text-sm text-gray-500 mt-1">Build custom queries to find students</p>
      </div>

      {/* Query Builder */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Build Your Query</h2>

        <div className="space-y-4">
          {rules.map((rule, index) => (
            <div key={rule.id} className="flex items-center gap-3">
              {index > 0 && (
                <select
                  value={rule.logic}
                  onChange={(e) => {
                    const newRules = [...rules];
                    newRules[index].logic = e.target.value;
                    setRules(newRules);
                  }}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium bg-gray-50 w-20"
                >
                  <option value="AND">AND</option>
                  <option value="OR">OR</option>
                </select>
              )}

              <select
                value={rule.field}
                onChange={(e) => {
                  const newRules = [...rules];
                  newRules[index].field = e.target.value;
                  setRules(newRules);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="class">Class</option>
                <option value="section">Section</option>
                <option value="gender">Gender</option>
                <option value="transport">Transport</option>
                <option value="hostel">Hostel</option>
                <option value="attendance">Attendance %</option>
                <option value="fees">Fee Status</option>
                <option value="bloodGroup">Blood Group</option>
              </select>

              <select
                value={rule.operator}
                onChange={(e) => {
                  const newRules = [...rules];
                  newRules[index].operator = e.target.value;
                  setRules(newRules);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="is">is</option>
                <option value="is_not">is not</option>
                <option value="contains">contains</option>
                <option value="greater_than">greater than</option>
                <option value="less_than">less than</option>
              </select>

              <input
                type="text"
                value={rule.value}
                onChange={(e) => {
                  const newRules = [...rules];
                  newRules[index].value = e.target.value;
                  setRules(newRules);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Value"
              />

              <button
                onClick={() => removeRule(rule.id)}
                className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                disabled={rules.length === 1}
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addRule}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium text-sm"
        >
          <Plus size={16} />
          Add Rule
        </button>
      </div>

      {/* Quick Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Filters</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button className="text-left px-4 py-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <h3 className="font-medium text-gray-900">Students with pending fees</h3>
            <p className="text-sm text-gray-600 mt-1">Find all students who have outstanding fee payments</p>
          </button>

          <button className="text-left px-4 py-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <h3 className="font-medium text-gray-900">Students with &lt; 75% attendance</h3>
            <p className="text-sm text-gray-600 mt-1">Students below minimum attendance requirement</p>
          </button>

          <button className="text-left px-4 py-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <h3 className="font-medium text-gray-900">Students without documents</h3>
            <p className="text-sm text-gray-600 mt-1">Missing birth certificate, Aadhar, or TC</p>
          </button>

          <button className="text-left px-4 py-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <h3 className="font-medium text-gray-900">Students with behaviour issues</h3>
            <p className="text-sm text-gray-600 mt-1">Students with 3+ negative behaviour logs</p>
          </button>
        </div>
      </div>

      {/* Search Actions */}
      <div className="flex justify-between items-center mb-6">
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
          Clear All
        </button>
        <button className="inline-flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
          <Search size={18} />
          Search Students
        </button>
      </div>

      {/* Results */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Search Results</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
              Export Results
            </button>
            <button className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
              Bulk Actions
            </button>
          </div>
        </div>

        <div className="text-center py-12 text-gray-500">
          <Search className="mx-auto mb-3 text-gray-400" size={48} />
          <p className="text-lg font-medium mb-2">No search performed yet</p>
          <p className="text-sm">Build your query and click "Search Students" to see results</p>
        </div>
      </div>
    </div>
  );
}
