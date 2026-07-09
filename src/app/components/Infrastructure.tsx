import { useState } from 'react';
import { Bus, BookOpen, Package } from 'lucide-react';
import TransportFleet from './infrastructure/TransportFleet';

type MainNav = 'transport' | 'library' | 'inventory';

export default function Infrastructure() {
  const [activeNav, setActiveNav] = useState<MainNav>('transport');

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">Infrastructure Management</h1>
          <p className="text-gray-600">Manage transport, library, and assets</p>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-3">
          <button
            onClick={() => setActiveNav('transport')}
            className={`flex items-center justify-center gap-3 px-6 py-5 font-medium transition-all border-b-4 ${
              activeNav === 'transport'
                ? 'bg-blue-50 text-blue-700 border-blue-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <Bus size={24} />
            <div className="text-left">
              <div className="font-semibold">Transport & Fleet</div>
              <div className="text-xs opacity-75">Routes, GPS, Maintenance</div>
            </div>
          </button>

          <button
            onClick={() => setActiveNav('library')}
            className={`flex items-center justify-center gap-3 px-6 py-5 font-medium transition-all border-b-4 ${
              activeNav === 'library'
                ? 'bg-blue-50 text-blue-700 border-blue-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <BookOpen size={24} />
            <div className="text-left">
              <div className="font-semibold">Library Operations</div>
              <div className="text-xs opacity-75">Books, Issue/Return</div>
            </div>
          </button>

          <button
            onClick={() => setActiveNav('inventory')}
            className={`flex items-center justify-center gap-3 px-6 py-5 font-medium transition-all border-b-4 ${
              activeNav === 'inventory'
                ? 'bg-blue-50 text-blue-700 border-blue-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <Package size={24} />
            <div className="text-left">
              <div className="font-semibold">Inventory & Assets</div>
              <div className="text-xs opacity-75">Tracking & Management</div>
            </div>
          </button>
        </div>
      </div>

      {/* Content */}
      {activeNav === 'transport' && <TransportFleet />}

      {activeNav === 'library' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
          <BookOpen size={64} className="mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Library Operations</h2>
          <p className="text-gray-600 mb-6">Coming soon...</p>
        </div>
      )}

      {activeNav === 'inventory' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
          <Package size={64} className="mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Inventory & Asset Tracking</h2>
          <p className="text-gray-600 mb-6">Coming soon...</p>
        </div>
      )}
    </div>
  );
}
