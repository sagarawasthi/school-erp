import { useState } from 'react';
import { Bus, MapPin, Fuel, Wrench, TrendingUp, DollarSign, Users, Calendar, Plus, X, Upload, Download, Edit, FileText, Archive, Shield, Navigation, AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

type SubNav = 'routes' | 'logs' | 'tracking' | 'reports';

type Vehicle = {
  id: string;
  vehicleNo: string;
  capacity: number;
  route: string;
  status: 'active' | 'maintenance' | 'inactive';
  driver: string;
  students: number;
};

type RouteStop = {
  id: string;
  name: string;
  time: string;
  students: number;
};

type StudentMapping = {
  id: string;
  name: string;
  class: string;
  rollNo: number;
  stop: string;
  direction: 'One Way' | 'Two Way';
};

const mockVehicles: Vehicle[] = [
  { id: '1', vehicleNo: 'DL-01-AB-1234', capacity: 50, route: 'Route 1 - North Zone', status: 'active', driver: 'Ravi Kumar', students: 45 },
  { id: '2', vehicleNo: 'DL-01-CD-5678', capacity: 55, route: 'Route 2 - South Zone', status: 'active', driver: 'Suresh Sharma', students: 52 },
  { id: '3', vehicleNo: 'DL-01-EF-9012', capacity: 45, route: 'Route 3 - East Zone', status: 'maintenance', driver: 'Amit Singh', students: 38 },
  { id: '4', vehicleNo: 'DL-01-GH-3456', capacity: 50, route: 'Route 4 - West Zone', status: 'active', driver: 'Prakash Verma', students: 48 },
];

const mockRouteStops: RouteStop[] = [
  { id: '1', name: 'School Gate', time: '07:30 AM', students: 0 },
  { id: '2', name: 'Green Park Metro', time: '07:45 AM', students: 12 },
  { id: '3', name: 'Hauz Khas Village', time: '08:00 AM', students: 15 },
  { id: '4', name: 'Safdarjung Enclave', time: '08:15 AM', students: 10 },
  { id: '5', name: 'RK Puram Sector 5', time: '08:30 AM', students: 8 },
];

const mockStudentMapping: StudentMapping[] = [
  { id: '1', name: 'Aarav Kumar', class: '10-A', rollNo: 1, stop: 'Green Park Metro', direction: 'Two Way' },
  { id: '2', name: 'Maya Singh', class: '10-A', rollNo: 2, stop: 'Hauz Khas Village', direction: 'One Way' },
  { id: '3', name: 'Rohan Das', class: '10-B', rollNo: 3, stop: 'Green Park Metro', direction: 'Two Way' },
];

export default function TransportFleet() {
  const [activeSubNav, setActiveSubNav] = useState<SubNav>('routes');
  const [showFuelDrawer, setShowFuelDrawer] = useState(false);
  const [showMaintenanceDrawer, setShowMaintenanceDrawer] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const totalFuelCost = 145000;
  const totalMaintenanceCost = 68000;
  const totalInsuranceCost = 120000;
  const totalExpense = totalFuelCost + totalMaintenanceCost + totalInsuranceCost;
  const totalStudents = mockVehicles.reduce((sum, v) => sum + v.students, 0);
  const expensePerStudent = (totalExpense / totalStudents).toFixed(2);

  const handleOpenFuelDrawer = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setShowFuelDrawer(true);
  };

  const handleOpenMaintenanceDrawer = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setShowMaintenanceDrawer(true);
  };

  return (
    <div>
      {/* Sub Navigation */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
        <div className="flex overflow-x-auto">
          <button
            onClick={() => setActiveSubNav('routes')}
            className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
              activeSubNav === 'routes'
                ? 'bg-blue-50 text-blue-700 border-blue-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <MapPin size={20} />
            <span>Routes & Students</span>
          </button>
          <button
            onClick={() => setActiveSubNav('logs')}
            className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
              activeSubNav === 'logs'
                ? 'bg-blue-50 text-blue-700 border-blue-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <Fuel size={20} />
            <span>Fuel & Maintenance</span>
          </button>
          <button
            onClick={() => setActiveSubNav('tracking')}
            className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
              activeSubNav === 'tracking'
                ? 'bg-blue-50 text-blue-700 border-blue-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <Navigation size={20} />
            <span>Live GPS Tracking</span>
          </button>
          <button
            onClick={() => setActiveSubNav('reports')}
            className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
              activeSubNav === 'reports'
                ? 'bg-blue-50 text-blue-700 border-blue-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <TrendingUp size={20} />
            <span>Expense Reports</span>
          </button>
        </div>
      </div>

      {/* Routes & Student Mapping */}
      {activeSubNav === 'routes' && (
        <div className="space-y-6">
          {/* Fleet Master Table */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-gray-900 font-medium">Fleet Master</h2>
                <p className="text-sm text-gray-600 mt-0.5">Manage all school vehicles</p>
              </div>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                <Plus size={18} />
                <span>Add Vehicle</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Vehicle No</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Route</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Driver</th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Capacity</th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Students</th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockVehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-mono font-medium text-gray-900">{vehicle.vehicleNo}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{vehicle.route}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{vehicle.driver}</td>
                      <td className="px-6 py-4 text-center text-sm text-gray-900">{vehicle.capacity}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          vehicle.students >= vehicle.capacity * 0.9
                            ? 'bg-red-100 text-red-700'
                            : vehicle.students >= vehicle.capacity * 0.7
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {vehicle.students}/{vehicle.capacity}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          vehicle.status === 'active'
                            ? 'bg-green-100 text-green-700 border border-green-200'
                            : vehicle.status === 'maintenance'
                            ? 'bg-amber-100 text-amber-700 border border-amber-200'
                            : 'bg-gray-100 text-gray-700 border border-gray-200'
                        }`}>
                          {vehicle.status === 'active' && <CheckCircle size={12} className="mr-1" />}
                          {vehicle.status === 'maintenance' && <AlertCircle size={12} className="mr-1" />}
                          {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3 text-sm">
                          <button className="text-blue-600 hover:text-blue-700 font-medium">Edit</button>
                          <span className="text-gray-300">|</span>
                          <button className="text-blue-600 hover:text-blue-700 font-medium">Daily Log</button>
                          <span className="text-gray-300">|</span>
                          <button
                            onClick={() => handleOpenFuelDrawer(vehicle)}
                            className="text-blue-600 hover:text-blue-700 font-medium"
                          >
                            Fuel Entry
                          </button>
                          <span className="text-gray-300">|</span>
                          <button
                            onClick={() => handleOpenMaintenanceDrawer(vehicle)}
                            className="text-blue-600 hover:text-blue-700 font-medium"
                          >
                            Maintenance
                          </button>
                          <span className="text-gray-300">|</span>
                          <button className="text-blue-600 hover:text-blue-700 font-medium">Insurance</button>
                          <span className="text-gray-300">|</span>
                          <button className="text-red-600 hover:text-red-700 font-medium">Archive</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Route Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Stops */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-gray-900 font-medium">Route Stops</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  <Plus size={16} className="inline mr-1" />
                  Add Stop
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {mockRouteStops.map((stop, index) => (
                    <div key={stop.id} className="flex items-center gap-4 p-3 border border-gray-200 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{stop.name}</h4>
                        <p className="text-sm text-gray-600">{stop.time}</p>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                          <Users size={12} className="mr-1" />
                          {stop.students}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Student Mapping */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-gray-900 font-medium">Student Mapping</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  <Plus size={16} className="inline mr-1" />
                  Map Student
                </button>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  {mockStudentMapping.map((student) => (
                    <div key={student.id} className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{student.name}</h4>
                          <p className="text-sm text-gray-600">{student.class} • Roll #{student.rollNo}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          student.direction === 'Two Way'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-purple-100 text-purple-700'
                        }`}>
                          {student.direction}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <MapPin size={12} className="inline mr-1" />
                        {student.stop}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fuel & Maintenance Logs */}
      {activeSubNav === 'logs' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-gray-900 font-medium mb-4">Recent Fuel Entries</h2>
            <p className="text-gray-600 text-center py-12">Use quick actions from Fleet Master table to add entries</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-gray-900 font-medium mb-4">Recent Maintenance Logs</h2>
            <p className="text-gray-600 text-center py-12">Use quick actions from Fleet Master table to add entries</p>
          </div>
        </div>
      )}

      {/* Live GPS Tracking */}
      {activeSubNav === 'tracking' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200">
            <h2 className="text-gray-900 font-medium">Live Bus Tracking</h2>
            <p className="text-sm text-gray-600 mt-0.5">Real-time GPS location monitoring</p>
          </div>
          <div className="relative bg-gradient-to-br from-blue-100 to-indigo-100 h-[600px] flex items-center justify-center">
            <div className="text-center p-8">
              <Navigation size={64} className="mx-auto mb-4 text-blue-500" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">GPS Tracking Active</h3>
              <p className="text-gray-600 mb-4">Monitor all buses in real-time</p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-medium">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span>All Systems Online</span>
              </div>
            </div>
            {/* Simulated markers */}
            <div className="absolute top-20 left-20 w-8 h-8 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
            <div className="absolute top-40 right-32 w-8 h-8 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
            <div className="absolute bottom-32 left-40 w-8 h-8 bg-amber-500 rounded-full animate-pulse shadow-lg"></div>
            <div className="absolute bottom-20 right-24 w-8 h-8 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
          </div>
        </div>
      )}

      {/* Expense Reports */}
      {activeSubNav === 'reports' && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <Fuel size={20} className="text-white" />
                </div>
                <span className="text-2xl font-bold text-green-900">₹{(totalFuelCost / 1000).toFixed(0)}K</span>
              </div>
              <p className="text-sm font-medium text-green-800">Total Fuel Cost</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
                  <Wrench size={20} className="text-white" />
                </div>
                <span className="text-2xl font-bold text-amber-900">₹{(totalMaintenanceCost / 1000).toFixed(0)}K</span>
              </div>
              <p className="text-sm font-medium text-amber-800">Maintenance Cost</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <Shield size={20} className="text-white" />
                </div>
                <span className="text-2xl font-bold text-blue-900">₹{(totalInsuranceCost / 1000).toFixed(0)}K</span>
              </div>
              <p className="text-sm font-medium text-blue-800">Insurance Cost</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                  <DollarSign size={20} className="text-white" />
                </div>
                <span className="text-2xl font-bold text-purple-900">₹{(totalExpense / 1000).toFixed(0)}K</span>
              </div>
              <p className="text-sm font-medium text-purple-800">Total Expense</p>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-gray-900 font-medium">Expense Breakdown</h2>
              <p className="text-sm text-gray-600 mt-0.5">Detailed cost analysis</p>
            </div>
            <div className="p-6">
              <table className="w-full">
                <thead className="border-b-2 border-gray-200">
                  <tr>
                    <th className="pb-3 text-left text-sm font-semibold text-gray-700">Expense Category</th>
                    <th className="pb-3 text-right text-sm font-semibold text-gray-700">Amount (₹)</th>
                    <th className="pb-3 text-right text-sm font-semibold text-gray-700">Percentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="py-4 text-sm text-gray-900">Fuel Expenses</td>
                    <td className="py-4 text-right text-sm font-medium text-gray-900">₹{totalFuelCost.toLocaleString()}</td>
                    <td className="py-4 text-right text-sm text-gray-600">{((totalFuelCost / totalExpense) * 100).toFixed(1)}%</td>
                  </tr>
                  <tr>
                    <td className="py-4 text-sm text-gray-900">Maintenance & Repairs</td>
                    <td className="py-4 text-right text-sm font-medium text-gray-900">₹{totalMaintenanceCost.toLocaleString()}</td>
                    <td className="py-4 text-right text-sm text-gray-600">{((totalMaintenanceCost / totalExpense) * 100).toFixed(1)}%</td>
                  </tr>
                  <tr>
                    <td className="py-4 text-sm text-gray-900">Insurance & Taxes</td>
                    <td className="py-4 text-right text-sm font-medium text-gray-900">₹{totalInsuranceCost.toLocaleString()}</td>
                    <td className="py-4 text-right text-sm text-gray-600">{((totalInsuranceCost / totalExpense) * 100).toFixed(1)}%</td>
                  </tr>
                  <tr className="border-t-2 border-gray-300">
                    <td className="py-4 text-sm font-semibold text-gray-900">Total Transport Expense</td>
                    <td className="py-4 text-right text-sm font-bold text-gray-900">₹{totalExpense.toLocaleString()}</td>
                    <td className="py-4 text-right text-sm font-semibold text-gray-900">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Per Student Calculation */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg p-8 text-center">
            <div className="max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg mb-4">
                <Users size={20} className="text-white" />
                <span className="text-white font-medium">Total Students: {totalStudents}</span>
              </div>
              <h2 className="text-white text-2xl font-semibold mb-2">Expense Per Student</h2>
              <div className="text-6xl font-bold text-white mb-4">₹{expensePerStudent}</div>
              <p className="text-blue-100 text-lg">Monthly transport cost per student</p>
              <button className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium transition-colors">
                <Download size={18} />
                <span>Download Report</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fuel Entry Drawer */}
      {showFuelDrawer && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setShowFuelDrawer(false)} />
          <div className="fixed top-0 right-0 bottom-0 w-full sm:w-[500px] bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="text-gray-900 font-medium">Add Fuel Entry</h3>
                <p className="text-sm text-gray-600 mt-0.5">{selectedVehicle?.vehicleNo}</p>
              </div>
              <button
                onClick={() => setShowFuelDrawer(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Litres</label>
                <input
                  type="number"
                  placeholder="45"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Km Reading</label>
                <input
                  type="number"
                  placeholder="45678"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Pump</label>
                <input
                  type="text"
                  placeholder="Indian Oil - Hauz Khas"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price per Litre (₹)</label>
                <input
                  type="number"
                  placeholder="96.50"
                  step="0.01"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Voucher Number</label>
                <input
                  type="text"
                  placeholder="F-2026-001"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Attach Bill/Voucher</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-green-400 transition-colors cursor-pointer bg-gray-50">
                  <Upload size={40} className="mx-auto mb-3 text-gray-400" />
                  <p className="text-sm font-medium text-gray-700 mb-1">Drag and drop your file here</p>
                  <p className="text-xs text-gray-500">or click to browse</p>
                  <p className="text-xs text-gray-400 mt-2">PDF, JPG, PNG up to 5MB</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    toast.success('Fuel entry added successfully');
                    setShowFuelDrawer(false);
                  }}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                >
                  Save Entry
                </button>
                <button
                  onClick={() => setShowFuelDrawer(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Maintenance Entry Drawer */}
      {showMaintenanceDrawer && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setShowMaintenanceDrawer(false)} />
          <div className="fixed top-0 right-0 bottom-0 w-full sm:w-[500px] bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="text-gray-900 font-medium">Add Maintenance Entry</h3>
                <p className="text-sm text-gray-600 mt-0.5">{selectedVehicle?.vehicleNo}</p>
              </div>
              <button
                onClick={() => setShowMaintenanceDrawer(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Type</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500">
                  <option value="">Select Type</option>
                  <option value="regular">Regular Service</option>
                  <option value="tyre">Tyre Replacement/Puncture</option>
                  <option value="denting">Denting/Painting</option>
                  <option value="electrical">Electrical Work</option>
                  <option value="engine">Engine Repair</option>
                  <option value="brake">Brake Service</option>
                  <option value="ac">AC Service</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={4}
                  placeholder="Describe the maintenance work performed..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cost (₹)</label>
                <input
                  type="number"
                  placeholder="4200"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Voucher Number</label>
                <input
                  type="text"
                  placeholder="M-2026-001"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Attach Bill/Voucher</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-amber-400 transition-colors cursor-pointer bg-gray-50">
                  <Upload size={40} className="mx-auto mb-3 text-gray-400" />
                  <p className="text-sm font-medium text-gray-700 mb-1">Drag and drop your file here</p>
                  <p className="text-xs text-gray-500">or click to browse</p>
                  <p className="text-xs text-gray-400 mt-2">PDF, JPG, PNG up to 5MB</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    toast.success('Maintenance entry added successfully');
                    setShowMaintenanceDrawer(false);
                  }}
                  className="flex-1 px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 font-medium"
                >
                  Save Entry
                </button>
                <button
                  onClick={() => setShowMaintenanceDrawer(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
