import { useState } from 'react';
import {
  Package, Plus, Search, Filter, Download, Upload, AlertTriangle,
  TrendingUp, ShoppingCart, Archive, Edit2, Trash2, Eye, Calendar,
  DollarSign, Users, Box, AlertCircle, CheckCircle, XCircle, MinusCircle
} from 'lucide-react';

type SubNav = 'dashboard' | 'master' | 'issue-sales';

type ItemStatus = 'in-stock' | 'issued' | 'damaged' | 'written-off';
type ItemCategory = 'uniforms' | 'stationery' | 'lab-equipment' | 'electronics' | 'furniture' | 'sports' | 'other';

interface InventoryItem {
  id: string;
  name: string;
  category: ItemCategory;
  sku: string;
  quantity: number;
  minStockLevel: number;
  unitCost: number;
  totalValue: number;
  status: ItemStatus;
  location: string;
  supplier: string;
  lastProcured: string;
}

interface IssuedItem {
  id: string;
  itemName: string;
  sku: string;
  issuedTo: string;
  accountType: 'Student' | 'Staff';
  quantity: number;
  issueDate: string;
  returnDate?: string;
  purpose: string;
  status: 'issued' | 'returned' | 'damaged';
}

const mockInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Summer Uniform Set (Boys)',
    category: 'uniforms',
    sku: 'UNI-SUM-B-001',
    quantity: 45,
    minStockLevel: 50,
    unitCost: 450,
    totalValue: 20250,
    status: 'in-stock',
    location: 'Store Room A',
    supplier: 'Venus Garments',
    lastProcured: '2026-03-15'
  },
  {
    id: '2',
    name: 'School Diary 2026-27',
    category: 'stationery',
    sku: 'STA-DIA-001',
    quantity: 120,
    minStockLevel: 100,
    unitCost: 85,
    totalValue: 10200,
    status: 'in-stock',
    location: 'Store Room B',
    supplier: 'PrintWell Solutions',
    lastProcured: '2026-04-01'
  },
  {
    id: '3',
    name: 'Chemistry Lab Beaker Set',
    category: 'lab-equipment',
    sku: 'LAB-CHE-BEA-001',
    quantity: 8,
    minStockLevel: 15,
    unitCost: 1200,
    totalValue: 9600,
    status: 'in-stock',
    location: 'Chemistry Lab',
    supplier: 'Scientific Supplies Co.',
    lastProcured: '2025-11-20'
  },
  {
    id: '4',
    name: 'HP Chromebook (Student)',
    category: 'electronics',
    sku: 'ELC-CHR-HP-001',
    quantity: 2,
    minStockLevel: 5,
    unitCost: 18500,
    totalValue: 37000,
    status: 'in-stock',
    location: 'IT Store',
    supplier: 'Tech Solutions India',
    lastProcured: '2026-01-10'
  },
  {
    id: '5',
    name: 'Projector Bulb (Epson)',
    category: 'electronics',
    sku: 'ELC-PRO-EPS-BUL',
    quantity: 3,
    minStockLevel: 10,
    unitCost: 3200,
    totalValue: 9600,
    status: 'issued',
    location: 'Audio-Visual Room',
    supplier: 'AV Equipment Ltd.',
    lastProcured: '2026-02-28'
  },
  {
    id: '6',
    name: 'Basketball (Official Size)',
    category: 'sports',
    sku: 'SPO-BAS-OFF-001',
    quantity: 1,
    minStockLevel: 8,
    unitCost: 850,
    totalValue: 850,
    status: 'damaged',
    location: 'Sports Store',
    supplier: 'SportsPro India',
    lastProcured: '2025-08-15'
  }
];

const mockIssuedItems: IssuedItem[] = [
  {
    id: '1',
    itemName: 'HP Chromebook (Student)',
    sku: 'ELC-CHR-HP-001',
    issuedTo: 'Rahul Sharma (Class 10-A)',
    accountType: 'Student',
    quantity: 1,
    issueDate: '2026-04-20',
    purpose: 'Coding Workshop',
    status: 'issued'
  },
  {
    id: '2',
    itemName: 'Projector Bulb (Epson)',
    sku: 'ELC-PRO-EPS-BUL',
    issuedTo: 'Mr. Suresh Kumar (Physics)',
    accountType: 'Staff',
    quantity: 2,
    issueDate: '2026-04-28',
    purpose: 'Classroom Replacement',
    status: 'issued'
  },
  {
    id: '3',
    itemName: 'School Diary 2026-27',
    sku: 'STA-DIA-001',
    issuedTo: 'Priya Deshmukh (Class 6-B)',
    accountType: 'Student',
    quantity: 1,
    issueDate: '2026-04-05',
    returnDate: '2026-04-12',
    purpose: 'Replacement (Lost)',
    status: 'returned'
  }
];

const categoryColors: Record<ItemCategory, string> = {
  uniforms: 'bg-blue-100 text-blue-700 border-blue-200',
  stationery: 'bg-purple-100 text-purple-700 border-purple-200',
  'lab-equipment': 'bg-orange-100 text-orange-700 border-orange-200',
  electronics: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  furniture: 'bg-amber-100 text-amber-700 border-amber-200',
  sports: 'bg-green-100 text-green-700 border-green-200',
  other: 'bg-gray-100 text-gray-700 border-gray-200'
};

const statusConfig: Record<ItemStatus, { label: string; color: string; icon: React.ElementType }> = {
  'in-stock': { label: 'In Stock', color: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle },
  'issued': { label: 'Issued', color: 'bg-blue-100 text-blue-700 border-blue-200', icon: Users },
  'damaged': { label: 'Damaged', color: 'bg-red-100 text-red-700 border-red-200', icon: AlertCircle },
  'written-off': { label: 'Written Off', color: 'bg-gray-100 text-gray-700 border-gray-200', icon: XCircle }
};

export default function InventoryAssets() {
  const [activeNav, setActiveNav] = useState<SubNav>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddItemDrawer, setShowAddItemDrawer] = useState(false);
  const [showIssueDrawer, setShowIssueDrawer] = useState(false);

  // Calculate dashboard metrics
  const totalInventoryValue = mockInventory.reduce((sum, item) => sum + item.totalValue, 0);
  const lowStockItems = mockInventory.filter(item => item.quantity <= item.minStockLevel);
  const issuedCount = mockInventory.filter(item => item.status === 'issued').length;
  const damagedCount = mockInventory.filter(item => item.status === 'damaged').length;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">Inventory & Asset Tracking</h1>
          <p className="text-gray-600">Manage school assets, stock levels, and distribution</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Upload size={18} />
            <span className="hidden sm:inline">Import Items</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Download size={18} />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button
            onClick={() => setShowAddItemDrawer(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add Item</span>
          </button>
        </div>
      </div>

      {/* Sub Navigation */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveNav('dashboard')}
            className={`flex-1 px-6 py-4 font-medium transition-all border-b-2 ${
              activeNav === 'dashboard'
                ? 'border-blue-600 text-blue-700 bg-blue-50'
                : 'border-transparent text-gray-600 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <TrendingUp size={18} />
              <span>Stock Dashboard</span>
            </div>
          </button>
          <button
            onClick={() => setActiveNav('master')}
            className={`flex-1 px-6 py-4 font-medium transition-all border-b-2 ${
              activeNav === 'master'
                ? 'border-blue-600 text-blue-700 bg-blue-50'
                : 'border-transparent text-gray-600 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Package size={18} />
              <span>Item Master & Procurement</span>
            </div>
          </button>
          <button
            onClick={() => setActiveNav('issue-sales')}
            className={`flex-1 px-6 py-4 font-medium transition-all border-b-2 ${
              activeNav === 'issue-sales'
                ? 'border-blue-600 text-blue-700 bg-blue-50'
                : 'border-transparent text-gray-600 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <ShoppingCart size={18} />
              <span>Stock Issue & Sales</span>
            </div>
          </button>
        </div>
      </div>

      {/* Dashboard View */}
      {activeNav === 'dashboard' && (
        <div className="space-y-6">
          {/* KPI Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Inventory Value */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <DollarSign size={32} className="opacity-80" />
                <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                  Total Value
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">₹{totalInventoryValue.toLocaleString()}</div>
              <p className="text-blue-100 text-sm">Total Inventory Worth</p>
            </div>

            {/* Low Stock Alerts */}
            <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <AlertTriangle size={32} className="opacity-80" />
                <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                  Alert
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{lowStockItems.length}</div>
              <p className="text-red-100 text-sm">Items Below Min Stock</p>
            </div>

            {/* Issued Assets */}
            <div className="bg-gradient-to-br from-purple-600 to-violet-700 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <Users size={32} className="opacity-80" />
                <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                  Active
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{mockIssuedItems.filter(i => i.status === 'issued').length}</div>
              <p className="text-purple-100 text-sm">Currently Issued Items</p>
            </div>

            {/* Damaged Items */}
            <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <AlertCircle size={32} className="opacity-80" />
                <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                  Action Needed
                </div>
              </div>
              <div className="text-3xl font-bold mb-1">{damagedCount}</div>
              <p className="text-amber-100 text-sm">Damaged / Written Off</p>
            </div>
          </div>

          {/* Low Stock Alerts Table */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <AlertTriangle size={20} className="text-red-600" />
                <h2 className="text-lg font-semibold text-gray-900">Low Stock Alerts</h2>
                <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                  {lowStockItems.length}
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Item</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Current Stock</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Min Level</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Supplier</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {lowStockItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-500">{item.sku}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${categoryColors[item.category]}`}>
                          {item.category.replace('-', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-red-600">{item.quantity}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-600">{item.minStockLevel}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{item.supplier}</div>
                      </td>
                      <td className="px-6 py-4">
                        <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                          Reorder
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recently Issued Assets */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <Calendar size={20} className="text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Recently Issued Assets</h2>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Item</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Issued To</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Quantity</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Issue Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Purpose</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockIssuedItems.slice(0, 5).map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{item.itemName}</div>
                        <div className="text-sm text-gray-500">{item.sku}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{item.issuedTo}</div>
                        <div className="text-xs text-gray-500">{item.accountType}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">{item.quantity}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{item.issueDate}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{item.purpose}</span>
                      </td>
                      <td className="px-6 py-4">
                        {item.status === 'issued' && (
                          <span className="px-2 py-1 text-xs font-medium rounded-full border bg-blue-100 text-blue-700 border-blue-200">
                            Issued
                          </span>
                        )}
                        {item.status === 'returned' && (
                          <span className="px-2 py-1 text-xs font-medium rounded-full border bg-green-100 text-green-700 border-green-200">
                            Returned
                          </span>
                        )}
                        {item.status === 'damaged' && (
                          <span className="px-2 py-1 text-xs font-medium rounded-full border bg-red-100 text-red-700 border-red-200">
                            Damaged
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Item Master & Procurement View */}
      {activeNav === 'master' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search items by name, SKU, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter size={18} />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Item Master Table */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Item Master Catalogue</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Item Details</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Stock</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Unit Cost</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Total Value</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockInventory
                    .filter(item =>
                      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      item.category.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((item) => {
                      const StatusIcon = statusConfig[item.status].icon;
                      return (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="font-medium text-gray-900">{item.name}</div>
                            <div className="text-sm text-gray-500">{item.sku}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${categoryColors[item.category]}`}>
                              {item.category.replace('-', ' ').toUpperCase()}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <span className={`text-lg font-bold ${item.quantity <= item.minStockLevel ? 'text-red-600' : 'text-gray-900'}`}>
                                {item.quantity}
                              </span>
                              {item.quantity <= item.minStockLevel && (
                                <AlertTriangle size={16} className="text-red-500" />
                              )}
                            </div>
                            <div className="text-xs text-gray-500">Min: {item.minStockLevel}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-gray-900">₹{item.unitCost}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="font-semibold text-gray-900">₹{item.totalValue.toLocaleString()}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border ${statusConfig[item.status].color}`}>
                              <StatusIcon size={14} />
                              {statusConfig[item.status].label}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600">{item.location}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button className="p-1 hover:bg-gray-100 rounded" title="View">
                                <Eye size={16} className="text-gray-600" />
                              </button>
                              <button className="p-1 hover:bg-gray-100 rounded" title="Edit">
                                <Edit2 size={16} className="text-gray-600" />
                              </button>
                              <button className="p-1 hover:bg-gray-100 rounded" title="Archive">
                                <Archive size={16} className="text-gray-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Stock Issue & Sales View */}
      {activeNav === 'issue-sales' && (
        <div className="space-y-6">
          {/* Issue New Item Button */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowIssueDrawer(true)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <ShoppingCart size={18} />
              <span>Issue Item</span>
            </button>
          </div>

          {/* Issue/Sales History */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Issue & Sales History</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Item</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Issued To</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Account Type</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Quantity</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Issue Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Return Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Purpose</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockIssuedItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{item.itemName}</div>
                        <div className="text-sm text-gray-500">{item.sku}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{item.issuedTo}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${
                          item.accountType === 'Student'
                            ? 'bg-blue-100 text-blue-700 border-blue-200'
                            : 'bg-purple-100 text-purple-700 border-purple-200'
                        }`}>
                          {item.accountType}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">{item.quantity}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{item.issueDate}</span>
                      </td>
                      <td className="px-6 py-4">
                        {item.returnDate ? (
                          <span className="text-sm text-gray-600">{item.returnDate}</span>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{item.purpose}</span>
                      </td>
                      <td className="px-6 py-4">
                        {item.status === 'issued' && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border bg-blue-100 text-blue-700 border-blue-200">
                            <Users size={14} />
                            Issued
                          </span>
                        )}
                        {item.status === 'returned' && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border bg-green-100 text-green-700 border-green-200">
                            <CheckCircle size={14} />
                            Returned
                          </span>
                        )}
                        {item.status === 'damaged' && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full border bg-red-100 text-red-700 border-red-200">
                            <AlertCircle size={14} />
                            Damaged
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {item.status === 'issued' && (
                          <button className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors">
                            Mark Returned
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add Item Drawer */}
      {showAddItemDrawer && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setShowAddItemDrawer(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-2xl bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Add New Item</h2>
              <button
                onClick={() => setShowAddItemDrawer(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Item Name</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>Uniforms</option>
                    <option>Stationery</option>
                    <option>Lab Equipment</option>
                    <option>Electronics</option>
                    <option>Furniture</option>
                    <option>Sports</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Min Stock Level</label>
                  <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Unit Cost (₹)</label>
                  <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Supplier</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAddItemDrawer(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Add Item
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Issue Item Drawer */}
      {showIssueDrawer && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setShowIssueDrawer(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-2xl bg-white shadow-2xl z-50 overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Issue Item</h2>
              <button
                onClick={() => setShowIssueDrawer(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Item</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    {mockInventory.filter(i => i.status === 'in-stock').map(item => (
                      <option key={item.id}>{item.name} ({item.sku})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>Student</option>
                    <option>Staff</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Issued To (Name)</label>
                  <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                  <input type="number" defaultValue="1" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date</label>
                  <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                  <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg" rows={3}></textarea>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowIssueDrawer(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Issue Item
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
