import { useState } from 'react';
import { Search, Receipt, Download, CreditCard, DollarSign, TrendingUp, TrendingDown, Calendar, User, Tag, Percent } from 'lucide-react';
import { toast } from 'sonner';

type FeeHead = {
  id: string;
  name: string;
  amount: number;
  concession: number;
  mandatory: boolean;
};

type FeeCycle = {
  id: string;
  name: string;
  dueDate: string;
  feeHeads: FeeHead[];
};

type Student = {
  id: string;
  name: string;
  class: string;
  rollNo: number;
  parentName: string;
  contact: string;
  totalPending: number;
};

const mockStudents: Student[] = [
  { id: '1', name: 'Aarav Kumar', class: '10-A', rollNo: 1, parentName: 'Rajesh Kumar', contact: '+91-98765-43210', totalPending: 45000 },
  { id: '2', name: 'Maya Singh', class: '10-A', rollNo: 2, parentName: 'Vikram Singh', contact: '+91-98765-43211', totalPending: 0 },
  { id: '3', name: 'Rohan Das', class: '10-B', rollNo: 3, parentName: 'Amit Das', contact: '+91-98765-43212', totalPending: 22500 },
  { id: '4', name: 'Priya Sharma', class: '10-A', rollNo: 4, parentName: 'Suresh Sharma', contact: '+91-98765-43213', totalPending: 15000 },
  { id: '5', name: 'Arjun Patel', class: '11-A', rollNo: 5, parentName: 'Kiran Patel', contact: '+91-98765-43214', totalPending: 30000 },
];

const feeCycles: FeeCycle[] = [
  {
    id: 'q1',
    name: 'Quarter 1 (Apr-Jun)',
    dueDate: '30 Jun 2026',
    feeHeads: [
      { id: 'tuition', name: 'Tuition Fee', amount: 15000, concession: 0, mandatory: true },
      { id: 'lab', name: 'Laboratory Fee', amount: 2500, concession: 0, mandatory: true },
      { id: 'library', name: 'Library Fee', amount: 1500, concession: 0, mandatory: true },
      { id: 'sports', name: 'Sports Fee', amount: 2000, concession: 0, mandatory: false },
      { id: 'transport', name: 'Transport Fee', amount: 4000, concession: 0, mandatory: false },
    ],
  },
  {
    id: 'q2',
    name: 'Quarter 2 (Jul-Sep)',
    dueDate: '30 Sep 2026',
    feeHeads: [
      { id: 'tuition', name: 'Tuition Fee', amount: 15000, concession: 0, mandatory: true },
      { id: 'lab', name: 'Laboratory Fee', amount: 2500, concession: 0, mandatory: true },
      { id: 'library', name: 'Library Fee', amount: 1500, concession: 0, mandatory: true },
      { id: 'sports', name: 'Sports Fee', amount: 2000, concession: 0, mandatory: false },
      { id: 'transport', name: 'Transport Fee', amount: 4000, concession: 0, mandatory: false },
    ],
  },
  {
    id: 'q3',
    name: 'Quarter 3 (Oct-Dec)',
    dueDate: '31 Dec 2026',
    feeHeads: [
      { id: 'tuition', name: 'Tuition Fee', amount: 15000, concession: 0, mandatory: true },
      { id: 'lab', name: 'Laboratory Fee', amount: 2500, concession: 0, mandatory: true },
      { id: 'library', name: 'Library Fee', amount: 1500, concession: 0, mandatory: true },
      { id: 'sports', name: 'Sports Fee', amount: 2000, concession: 0, mandatory: false },
      { id: 'transport', name: 'Transport Fee', amount: 4000, concession: 0, mandatory: false },
    ],
  },
  {
    id: 'q4',
    name: 'Quarter 4 (Jan-Mar)',
    dueDate: '31 Mar 2027',
    feeHeads: [
      { id: 'tuition', name: 'Tuition Fee', amount: 15000, concession: 0, mandatory: true },
      { id: 'lab', name: 'Laboratory Fee', amount: 2500, concession: 0, mandatory: true },
      { id: 'library', name: 'Library Fee', amount: 1500, concession: 0, mandatory: true },
      { id: 'sports', name: 'Sports Fee', amount: 2000, concession: 0, mandatory: false },
      { id: 'transport', name: 'Transport Fee', amount: 4000, concession: 0, mandatory: false },
    ],
  },
];

export default function Fees() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedCycles, setSelectedCycles] = useState<string[]>([]);
  const [concessions, setConcessions] = useState<Record<string, number>>({});
  const [paymentMode, setPaymentMode] = useState<'cash' | 'online' | 'cheque'>('online');

  // Revenue Stats (mock data)
  const expectedRevenue = 5000000;
  const collectedRevenue = 3750000;
  const pendingRevenue = expectedRevenue - collectedRevenue;
  const collectionRate = ((collectedRevenue / expectedRevenue) * 100).toFixed(1);

  const filteredStudents = mockStudents.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.class.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.rollNo.toString().includes(searchQuery)
  );

  const handleCycleToggle = (cycleId: string) => {
    setSelectedCycles(prev =>
      prev.includes(cycleId) ? prev.filter(id => id !== cycleId) : [...prev, cycleId]
    );
  };

  const handleConcessionChange = (cycleId: string, headId: string, value: number) => {
    setConcessions(prev => ({
      ...prev,
      [`${cycleId}-${headId}`]: value,
    }));
  };

  const calculateInvoice = () => {
    let subtotal = 0;
    let totalConcession = 0;
    const items: Array<{ cycle: string; head: string; amount: number; concession: number }> = [];

    selectedCycles.forEach(cycleId => {
      const cycle = feeCycles.find(c => c.id === cycleId);
      if (cycle) {
        cycle.feeHeads.forEach(head => {
          const concession = concessions[`${cycleId}-${head.id}`] || 0;
          subtotal += head.amount;
          totalConcession += concession;
          items.push({
            cycle: cycle.name,
            head: head.name,
            amount: head.amount,
            concession,
          });
        });
      }
    });

    return {
      items,
      subtotal,
      totalConcession,
      totalPayable: subtotal - totalConcession,
    };
  };

  const invoice = calculateInvoice();

  const handlePayment = () => {
    if (!selectedStudent) {
      toast.error('Please select a student');
      return;
    }
    if (selectedCycles.length === 0) {
      toast.error('Please select at least one fee cycle');
      return;
    }
    toast.success('Payment processed successfully! Receipt will be printed.');
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">Fee Management</h1>
          <p className="text-gray-600">Collect fees and manage student payments</p>
        </div>
        <div className="flex gap-2">
          <button className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            <Download size={18} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Revenue Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shadow-sm">
              <TrendingUp size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-blue-900">₹{(expectedRevenue / 100000).toFixed(1)}L</span>
          </div>
          <p className="text-sm font-medium text-blue-800">Expected Revenue</p>
          <p className="text-xs text-blue-600 mt-1">Current Month</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-sm">
              <DollarSign size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-green-900">₹{(collectedRevenue / 100000).toFixed(1)}L</span>
          </div>
          <p className="text-sm font-medium text-green-800">Collected Revenue</p>
          <p className="text-xs text-green-600 mt-1">Current Month</p>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-sm">
              <TrendingDown size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-amber-900">₹{(pendingRevenue / 100000).toFixed(1)}L</span>
          </div>
          <p className="text-sm font-medium text-amber-800">Pending Revenue</p>
          <p className="text-xs text-amber-600 mt-1">Outstanding</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center shadow-sm">
              <Receipt size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-purple-900">{collectionRate}%</span>
          </div>
          <p className="text-sm font-medium text-purple-800">Collection Rate</p>
          <p className="text-xs text-purple-600 mt-1">This Month</p>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
        <h2 className="text-gray-900 font-medium mb-4">Revenue Comparison - May 2026</h2>
        <div className="flex items-end gap-8 h-64">
          <div className="flex-1 flex flex-col items-center">
            <div className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg shadow-lg relative" style={{ height: '100%' }}>
              <div className="absolute -top-8 left-0 right-0 text-center">
                <span className="text-sm font-bold text-blue-900">₹50L</span>
              </div>
            </div>
            <p className="text-sm font-medium text-gray-700 mt-3">Expected Revenue</p>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <div className="w-full bg-gradient-to-t from-green-500 to-green-400 rounded-t-lg shadow-lg relative" style={{ height: '75%' }}>
              <div className="absolute -top-8 left-0 right-0 text-center">
                <span className="text-sm font-bold text-green-900">₹37.5L</span>
              </div>
            </div>
            <p className="text-sm font-medium text-gray-700 mt-3">Collected Revenue</p>
          </div>
          <div className="flex-1 flex flex-col items-center">
            <div className="w-full bg-gradient-to-t from-amber-500 to-amber-400 rounded-t-lg shadow-lg relative" style={{ height: '25%' }}>
              <div className="absolute -top-8 left-0 right-0 text-center">
                <span className="text-sm font-bold text-amber-900">₹12.5L</span>
              </div>
            </div>
            <p className="text-sm font-medium text-gray-700 mt-3">Pending Revenue</p>
          </div>
        </div>
      </div>

      {/* Two-Panel Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel - Student & Fee Cycle Selection */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900 font-medium">Select Student & Fee Cycles</h2>
            <p className="text-sm text-gray-600 mt-0.5">Choose student and applicable fee quarters</p>
          </div>

          <div className="p-6">
            {/* Search Student */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Student</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by name, class, or roll number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Student List */}
            <div className="mb-6 max-h-64 overflow-y-auto space-y-2">
              {filteredStudents.map((student) => (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                    selectedStudent?.id === student.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {getInitials(student.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-gray-900">{student.name}</h3>
                        <span className="text-xs text-gray-500">#{student.rollNo}</span>
                      </div>
                      <p className="text-sm text-gray-600">{student.class} • {student.parentName}</p>
                    </div>
                    {student.totalPending > 0 && (
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                        ₹{student.totalPending.toLocaleString()} due
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Fee Cycles */}
            {selectedStudent && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Select Fee Cycles</label>
                <div className="space-y-3">
                  {feeCycles.map((cycle) => (
                    <label
                      key={cycle.id}
                      className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedCycles.includes(cycle.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedCycles.includes(cycle.id)}
                        onChange={() => handleCycleToggle(cycle.id)}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{cycle.name}</div>
                        <div className="text-sm text-gray-600">Due: {cycle.dueDate}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">
                          ₹{cycle.feeHeads.reduce((sum, h) => sum + h.amount, 0).toLocaleString()}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Invoice/Cart */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-b border-gray-200">
            <h2 className="text-gray-900 font-medium">Fee Invoice</h2>
            <p className="text-sm text-gray-600 mt-0.5">Review and process payment</p>
          </div>

          <div className="p-6">
            {selectedStudent ? (
              <>
                {/* Student Info */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {getInitials(selectedStudent.name)}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{selectedStudent.name}</h3>
                      <p className="text-sm text-gray-600">{selectedStudent.class} • Roll #{selectedStudent.rollNo}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-600">Parent:</span>
                      <span className="ml-2 font-medium text-gray-900">{selectedStudent.parentName}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Contact:</span>
                      <span className="ml-2 font-medium text-gray-900">{selectedStudent.contact}</span>
                    </div>
                  </div>
                </div>

                {/* Invoice Items */}
                {invoice.items.length > 0 ? (
                  <>
                    <div className="mb-6 max-h-64 overflow-y-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 sticky top-0">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600 uppercase">Fee Head</th>
                            <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600 uppercase">Amount</th>
                            <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600 uppercase">Concession</th>
                            <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600 uppercase">Net</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {invoice.items.map((item, index) => (
                            <tr key={index}>
                              <td className="px-3 py-3">
                                <div className="text-sm font-medium text-gray-900">{item.head}</div>
                                <div className="text-xs text-gray-500">{item.cycle}</div>
                              </td>
                              <td className="px-3 py-3 text-right text-sm text-gray-900">
                                ₹{item.amount.toLocaleString()}
                              </td>
                              <td className="px-3 py-3 text-right">
                                <input
                                  type="number"
                                  value={item.concession}
                                  onChange={(e) => {
                                    const cycleId = feeCycles.find(c => c.name === item.cycle)?.id;
                                    const headId = feeCycles.flatMap(c => c.feeHeads).find(h => h.name === item.head)?.id;
                                    if (cycleId && headId) {
                                      handleConcessionChange(cycleId, headId, parseInt(e.target.value) || 0);
                                    }
                                  }}
                                  className="w-20 px-2 py-1 text-sm text-right border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  min="0"
                                  max={item.amount}
                                />
                              </td>
                              <td className="px-3 py-3 text-right text-sm font-medium text-gray-900">
                                ₹{(item.amount - item.concession).toLocaleString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Summary */}
                    <div className="border-t border-gray-200 pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-medium text-gray-900">₹{invoice.subtotal.toLocaleString()}</span>
                      </div>
                      {invoice.totalConcession > 0 && (
                        <div className="flex justify-between text-sm">
                          <span className="text-green-600">Total Concession:</span>
                          <span className="font-medium text-green-600">- ₹{invoice.totalConcession.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg pt-2 border-t border-gray-200">
                        <span className="font-semibold text-gray-900">Total Payable:</span>
                        <span className="font-bold text-blue-600">₹{invoice.totalPayable.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Payment Mode */}
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Payment Mode</label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => setPaymentMode('cash')}
                          className={`px-4 py-3 border-2 rounded-lg font-medium transition-all ${
                            paymentMode === 'cash'
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-200 text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          Cash
                        </button>
                        <button
                          onClick={() => setPaymentMode('online')}
                          className={`px-4 py-3 border-2 rounded-lg font-medium transition-all ${
                            paymentMode === 'online'
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-200 text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          Online
                        </button>
                        <button
                          onClick={() => setPaymentMode('cheque')}
                          className={`px-4 py-3 border-2 rounded-lg font-medium transition-all ${
                            paymentMode === 'cheque'
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-200 text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          Cheque
                        </button>
                      </div>
                    </div>

                    {/* Primary CTA */}
                    <button
                      onClick={handlePayment}
                      className="w-full mt-6 inline-flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
                    >
                      <CreditCard size={20} />
                      <span>Pay Now & Print Receipt</span>
                    </button>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <Receipt className="mx-auto mb-3 text-gray-400" size={48} />
                    <p className="text-gray-600">Select fee cycles to generate invoice</p>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <User className="mx-auto mb-3 text-gray-400" size={48} />
                <p className="text-gray-600">Select a student to begin</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
