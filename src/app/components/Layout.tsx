import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import {
  Menu, X, Search, Bell, User, ChevronDown, ChevronRight, ChevronLeft,
  LayoutDashboard, UserPlus, Users, Calendar, DollarSign,
  BookOpen, Building2, MessageSquare, BarChart3, Settings as SettingsIcon
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

type NavigationItem = {
  name: string;
  href: string;
  icon?: React.ElementType;
  items?: { name: string; href: string }[];
};

type NavigationSection = {
  title: string;
  items: NavigationItem[];
};

const navigationSections: NavigationSection[] = [
  {
    title: 'CORE',
    items: [
      {
        name: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
      },
      {
        name: 'Admission CRM',
        href: '#',
        icon: UserPlus,
        items: [
          { name: 'Enquiries', href: '/enquiry/pipeline' },
          { name: 'Follow-ups', href: '/enquiry/followup' },
          { name: 'Forms & Setup', href: '/enquiry/form-builder' },
          { name: 'Analytics', href: '/enquiry/analytics' },
        ],
      },
      {
        name: 'Student Directory (SIS)',
        href: '#',
        icon: Users,
        items: [
          { name: 'Students', href: '/students' },
          { name: 'Student Lifecycle', href: '/promotion' },
          { name: 'Behaviour & Discipline', href: '/behaviour' },
          { name: 'Reports', href: '/reports' },
        ],
      },
    ],
  },
  {
    title: 'OPERATIONS',
    items: [
      {
        name: 'Attendance',
        href: '/attendance',
        icon: Calendar,
      },
      {
        name: 'Fees',
        href: '/fees',
        icon: DollarSign,
      },
      {
        name: 'Academics',
        href: '/academics',
        icon: BookOpen,
      },
      {
        name: 'Infrastructure',
        href: '#',
        icon: Building2,
        items: [
          { name: 'Transport & Fleet', href: '/infrastructure/transport' },
          { name: 'Library Operations', href: '/infrastructure/library' },
          { name: 'Inventory & Assets', href: '/infrastructure/inventory' },
        ],
      },
      {
        name: 'Communication',
        href: '/communication',
        icon: MessageSquare,
      },
    ],
  },
  {
    title: 'ADMIN',
    items: [
      {
        name: 'Reports & Analytics',
        href: '/analytics',
        icon: BarChart3,
      },
      {
        name: 'Settings',
        href: '/settings',
        icon: SettingsIcon,
      },
    ],
  },
];

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(['Admission CRM', 'Student Directory (SIS)', 'Infrastructure']);
  const location = useLocation();

  const toggleSection = (sectionName: string) => {
    setExpandedSections(prev =>
      prev.includes(sectionName)
        ? prev.filter(s => s !== sectionName)
        : [...prev, sectionName]
    );
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
    // Auto-collapse expandable sections when sidebar is collapsed
    if (!sidebarCollapsed) {
      setExpandedSections([]);
    } else {
      setExpandedSections(['Admission CRM', 'Student Directory (SIS)', 'Infrastructure']);
    }
  };

  const isItemActive = (item: NavigationItem) => {
    if (item.items) {
      return item.items.some(subItem => location.pathname === subItem.href);
    }
    return location.pathname === item.href;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                SE
              </div>
              <span className="font-semibold text-gray-900 text-lg">School ERP</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">
              <Search size={18} />
              <span className="hidden lg:inline">Quick Search</span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell size={18} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User size={16} className="text-gray-600" />
              </div>
              <ChevronDown size={16} className="text-gray-600 hidden md:block" />
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed top-14 left-0 bottom-0 bg-white border-r border-gray-200 transform transition-all duration-300 z-20 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}
      >
        <div className="h-full overflow-y-auto py-4 flex flex-col">
          {/* Collapse/Expand Button */}
          <div className={`px-3 mb-4 ${sidebarCollapsed ? 'flex justify-center' : 'flex justify-end'}`}>
            <button
              onClick={toggleSidebar}
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
              title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {sidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </button>
          </div>

          <nav className="px-3 flex-1">
            {navigationSections.map((section, sectionIndex) => (
              <div key={section.title} className={sectionIndex > 0 ? 'mt-6' : ''}>
                {/* Section Header */}
                {!sidebarCollapsed && (
                  <div className="px-3 mb-2 flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-400 tracking-wider">
                      {section.title}
                    </span>
                    <div className="flex-1 h-px bg-gray-200"></div>
                  </div>
                )}

                {sidebarCollapsed && sectionIndex > 0 && (
                  <div className="my-4 mx-auto w-8 h-px bg-gray-200"></div>
                )}

                {/* Section Items */}
                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isExpanded = expandedSections.includes(item.name);
                    const isActive = isItemActive(item);

                    if (item.items) {
                      return (
                        <div key={item.name} className="mb-1">
                          <button
                            onClick={() => !sidebarCollapsed && toggleSection(item.name)}
                            className={`w-full flex items-center ${
                              sidebarCollapsed ? 'justify-center' : 'justify-between'
                            } px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-blue-50 text-blue-700'
                                : 'text-gray-700 hover:bg-gray-100'
                            }`}
                            title={sidebarCollapsed ? item.name : ''}
                          >
                            <div className={`flex items-center ${sidebarCollapsed ? '' : 'gap-3'}`}>
                              {Icon && <Icon size={18} />}
                              {!sidebarCollapsed && <span>{item.name}</span>}
                            </div>
                            {!sidebarCollapsed && (
                              <ChevronRight
                                size={16}
                                className={`transition-transform ${
                                  isExpanded ? 'rotate-90' : ''
                                }`}
                              />
                            )}
                          </button>
                          {isExpanded && !sidebarCollapsed && (
                            <div className="ml-9 mt-1 space-y-1">
                              {item.items.map((subItem) => {
                                const isSubActive = location.pathname === subItem.href;
                                return (
                                  <Link
                                    key={subItem.name}
                                    to={subItem.href}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                                      isSubActive
                                        ? 'bg-blue-50 text-blue-700 font-medium'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                                    }`}
                                  >
                                    {subItem.name}
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center ${
                          sidebarCollapsed ? 'justify-center' : 'gap-3'
                        } px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                        title={sidebarCollapsed ? item.name : ''}
                      >
                        {Icon && <Icon size={18} />}
                        {!sidebarCollapsed && <span>{item.name}</span>}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className={`pt-14 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      }`}>
        <div className="p-4 md:p-6 max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
