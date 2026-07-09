import { useState } from 'react';
import { BookOpen, QrCode, Scan, TrendingUp, Plus, X, Upload, Download, Search, Calendar, AlertCircle, CheckCircle, Clock, Filter, User, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

type SubNav = 'catalogue' | 'barcode' | 'desk' | 'reports';

type Book = {
  id: string;
  accessionNo: string;
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  category: string;
  cost: number;
  barcode: string;
  status: 'available' | 'issued' | 'overdue';
  issuedTo?: string;
  issueDate?: string;
  dueDate?: string;
  coverImage?: string;
};

const mockBooks: Book[] = [
  {
    id: '1',
    accessionNo: 'ACC-2026-001',
    title: 'Physics for Class 10',
    author: 'Dr. HC Verma',
    isbn: '978-81-7709-052-5',
    publisher: 'Bharati Bhawan',
    category: 'Science',
    cost: 450,
    barcode: 'LIB001234',
    status: 'available'
  },
  {
    id: '2',
    accessionNo: 'ACC-2026-002',
    title: 'Mathematics Fundamentals',
    author: 'RD Sharma',
    isbn: '978-93-5111-879-3',
    publisher: 'Dhanpat Rai Publications',
    category: 'Mathematics',
    cost: 520,
    barcode: 'LIB001235',
    status: 'issued',
    issuedTo: 'Aarav Kumar (10-A, #2401)',
    issueDate: '2026-04-25',
    dueDate: '2026-05-10'
  },
  {
    id: '3',
    accessionNo: 'ACC-2026-003',
    title: 'English Grammar & Composition',
    author: 'Wren & Martin',
    isbn: '978-93-5287-179-3',
    publisher: 'S. Chand Publishing',
    category: 'Language',
    cost: 380,
    barcode: 'LIB001236',
    status: 'overdue',
    issuedTo: 'Maya Singh (10-A, #2402)',
    issueDate: '2026-04-15',
    dueDate: '2026-04-30'
  },
  {
    id: '4',
    accessionNo: 'ACC-2026-004',
    title: 'Chemistry Concepts',
    author: 'NCERT',
    isbn: '978-81-7450-716-6',
    publisher: 'NCERT Publications',
    category: 'Science',
    cost: 150,
    barcode: 'LIB001237',
    status: 'available'
  },
  {
    id: '5',
    accessionNo: 'ACC-2026-005',
    title: 'Indian History',
    author: 'Bipin Chandra',
    isbn: '978-01-4309-589-5',
    publisher: 'Orient BlackSwan',
    category: 'History',
    cost: 495,
    barcode: 'LIB001238',
    status: 'available'
  },
];

export default function LibraryOperations() {
  const [activeSubNav, setActiveSubNav] = useState<SubNav>('catalogue');
  const [showAddBookForm, setShowAddBookForm] = useState(false);
  const [scanInput, setScanInput] = useState('');
  const [studentInput, setStudentInput] = useState('');
  const [scannedBook, setScannedBook] = useState<Book | null>(null);
  const [selectedBooksForBarcode, setSelectedBooksForBarcode] = useState<string[]>([]);

  const totalBooks = mockBooks.length;
  const availableBooks = mockBooks.filter(b => b.status === 'available').length;
  const issuedBooks = mockBooks.filter(b => b.status === 'issued').length;
  const overdueBooks = mockBooks.filter(b => b.status === 'overdue').length;

  const handleScan = () => {
    if (!scanInput.trim()) {
      toast.error('Please enter a book barcode');
      return;
    }
    const book = mockBooks.find(b => b.barcode === scanInput);
    if (book) {
      setScannedBook(book);
      toast.success(`Book found: ${book.title}`);
    } else {
      toast.error('Book not found');
      setScannedBook(null);
    }
  };

  const handleIssue = () => {
    if (!scannedBook) {
      toast.error('Please scan a book first');
      return;
    }
    if (!studentInput.trim()) {
      toast.error('Please enter student registration number');
      return;
    }
    toast.success(`Book issued to student successfully!`);
    setScanInput('');
    setStudentInput('');
    setScannedBook(null);
  };

  const handleReturn = () => {
    if (!scannedBook) {
      toast.error('Please scan a book first');
      return;
    }
    toast.success(`Book returned successfully!`);
    setScanInput('');
    setStudentInput('');
    setScannedBook(null);
  };

  const toggleBookSelection = (bookId: string) => {
    setSelectedBooksForBarcode(prev =>
      prev.includes(bookId) ? prev.filter(id => id !== bookId) : [...prev, bookId]
    );
  };

  const handlePrintBarcodes = () => {
    if (selectedBooksForBarcode.length === 0) {
      toast.error('Please select books to print barcodes');
      return;
    }
    toast.success(`Generating barcodes for ${selectedBooksForBarcode.length} book(s)...`);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-gray-900 mb-1">Library Operations</h1>
          <p className="text-gray-600">Manage books, issue/return, and track inventory</p>
        </div>
      </div>

      {/* Sub Navigation */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 overflow-hidden">
        <div className="flex overflow-x-auto">
          <button
            onClick={() => setActiveSubNav('catalogue')}
            className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
              activeSubNav === 'catalogue'
                ? 'bg-purple-50 text-purple-700 border-purple-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <BookOpen size={20} />
            <span>Book Catalogue</span>
          </button>
          <button
            onClick={() => setActiveSubNav('barcode')}
            className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
              activeSubNav === 'barcode'
                ? 'bg-purple-50 text-purple-700 border-purple-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <QrCode size={20} />
            <span>Barcode Generation</span>
          </button>
          <button
            onClick={() => setActiveSubNav('desk')}
            className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
              activeSubNav === 'desk'
                ? 'bg-purple-50 text-purple-700 border-purple-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <Scan size={20} />
            <span>Issue/Return Desk</span>
          </button>
          <button
            onClick={() => setActiveSubNav('reports')}
            className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
              activeSubNav === 'reports'
                ? 'bg-purple-50 text-purple-700 border-purple-600'
                : 'text-gray-600 hover:bg-gray-50 border-transparent'
            }`}
          >
            <TrendingUp size={20} />
            <span>Reports</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <BookOpen size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-purple-900">{totalBooks}</span>
          </div>
          <p className="text-sm font-medium text-purple-800">Total Books</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-green-900">{availableBooks}</span>
          </div>
          <p className="text-sm font-medium text-green-800">Available</p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-blue-900">{issuedBooks}</span>
          </div>
          <p className="text-sm font-medium text-blue-800">Issued</p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <AlertCircle size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-red-900">{overdueBooks}</span>
          </div>
          <p className="text-sm font-medium text-red-800">Overdue</p>
        </div>
      </div>

      {/* Digital Book Catalogue */}
      {activeSubNav === 'catalogue' && (
        <div className="space-y-6">
          {/* Add Book Form */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-gray-900 font-medium">Add New Book</h2>
                <p className="text-sm text-gray-600 mt-0.5">Digitize your library inventory</p>
              </div>
              <button
                onClick={() => setShowAddBookForm(!showAddBookForm)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
              >
                {showAddBookForm ? <X size={18} /> : <Plus size={18} />}
                <span>{showAddBookForm ? 'Cancel' : 'Add Book'}</span>
              </button>
            </div>

            {showAddBookForm && (
              <div className="p-6 bg-purple-50/30">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Book Title *</label>
                      <input
                        type="text"
                        placeholder="Enter book title"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Author *</label>
                      <input
                        type="text"
                        placeholder="Enter author name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Accession No *</label>
                        <input
                          type="text"
                          placeholder="ACC-2026-XXX"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">ISBN</label>
                        <input
                          type="text"
                          placeholder="978-XX-XXXX-XXX-X"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Publisher</label>
                      <input
                        type="text"
                        placeholder="Enter publisher name"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                        <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                          <option value="">Select Category</option>
                          <option value="science">Science</option>
                          <option value="mathematics">Mathematics</option>
                          <option value="language">Language</option>
                          <option value="history">History</option>
                          <option value="geography">Geography</option>
                          <option value="fiction">Fiction</option>
                          <option value="reference">Reference</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Cost (₹)</label>
                        <input
                          type="number"
                          placeholder="450"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Upload Cover Image</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-400 transition-colors cursor-pointer bg-white h-[400px] flex flex-col items-center justify-center">
                      <ImageIcon size={48} className="mx-auto mb-3 text-gray-400" />
                      <p className="text-sm font-medium text-gray-700 mb-1">Drag and drop book cover here</p>
                      <p className="text-xs text-gray-500 mb-2">or click to browse</p>
                      <p className="text-xs text-gray-400">JPG, PNG up to 5MB</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      toast.success('Book added successfully! Barcode generated.');
                      setShowAddBookForm(false);
                    }}
                    className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
                  >
                    Add Book & Generate Barcode
                  </button>
                  <button
                    onClick={() => setShowAddBookForm(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Books List */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <Search size={18} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by title, author, ISBN, or accession number..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Accession No</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Title</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Author</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">ISBN</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Cost</th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockBooks.map((book) => (
                    <tr key={book.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-mono text-gray-900">{book.accessionNo}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{book.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{book.author}</td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-600">{book.isbn}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{book.category}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">₹{book.cost}</td>
                      <td className="px-6 py-4 text-center">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            book.status === 'available'
                              ? 'bg-green-100 text-green-700 border border-green-200'
                              : book.status === 'issued'
                              ? 'bg-blue-100 text-blue-700 border border-blue-200'
                              : 'bg-red-100 text-red-700 border border-red-200'
                          }`}
                        >
                          {book.status === 'available' && <CheckCircle size={12} className="mr-1" />}
                          {book.status === 'overdue' && <AlertCircle size={12} className="mr-1" />}
                          {book.status.charAt(0).toUpperCase() + book.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3 text-sm">
                          <button className="text-purple-600 hover:text-purple-700 font-medium">Edit</button>
                          <span className="text-gray-300">|</span>
                          <button className="text-purple-600 hover:text-purple-700 font-medium">View</button>
                          <span className="text-gray-300">|</span>
                          <button className="text-purple-600 hover:text-purple-700 font-medium">Barcode</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Barcode Generation */}
      {activeSubNav === 'barcode' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Book Selection */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
              <h2 className="text-gray-900 font-medium">Select Books for Barcode Printing</h2>
              <p className="text-sm text-gray-600 mt-0.5">{selectedBooksForBarcode.length} books selected</p>
            </div>
            <div className="p-6 space-y-3 max-h-[600px] overflow-y-auto">
              {mockBooks.map((book) => (
                <label
                  key={book.id}
                  className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedBooksForBarcode.includes(book.id)
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedBooksForBarcode.includes(book.id)}
                    onChange={() => toggleBookSelection(book.id)}
                    className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{book.title}</h3>
                    <p className="text-sm text-gray-600">{book.author}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span className="font-mono">{book.accessionNo}</span>
                      <span>•</span>
                      <span className="font-mono font-semibold text-purple-600">{book.barcode}</span>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Barcode Preview - A4 Sheet */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
              <h2 className="text-gray-900 font-medium">Printable Barcode Sheet</h2>
              <p className="text-sm text-gray-600 mt-0.5">A4 Size (210mm × 297mm)</p>
            </div>
            <div className="p-6">
              {/* A4 Preview Container */}
              <div className="bg-white border-2 border-gray-400 shadow-xl rounded-lg overflow-hidden" style={{ aspectRatio: '210/297' }}>
                {/* A4 Content Area with padding */}
                <div className="p-8 h-full">
                  {/* Header */}
                  <div className="text-center mb-6 pb-4 border-b-2 border-gray-300">
                    <h3 className="text-lg font-bold text-gray-900">School Library - Book Barcodes</h3>
                    <p className="text-xs text-gray-500 mt-1">Scan these codes for quick checkout</p>
                  </div>

                  {/* Barcode Grid - 3 columns × 4 rows */}
                  <div className="grid grid-cols-3 gap-6">
                    {mockBooks.slice(0, 12).map((book) => (
                      <div key={book.id} className="flex flex-col items-center p-3 bg-white border border-gray-300 rounded">
                        {/* Vertical Barcode */}
                        <div className="w-full bg-white mb-2 p-2 flex justify-center">
                          <div className="flex gap-0.5">
                            {Array.from({ length: 12 }).map((_, i) => {
                              const heights = [32, 40, 36, 38, 34, 40, 36, 38, 32, 40, 34, 38];
                              return (
                                <div
                                  key={i}
                                  className="bg-gray-900"
                                  style={{
                                    width: i % 3 === 0 ? '3px' : '2px',
                                    height: `${heights[i]}px`
                                  }}
                                />
                              );
                            })}
                          </div>
                        </div>

                        {/* Barcode Number */}
                        <p className="font-mono text-sm font-bold text-gray-900 mb-2">
                          {book.barcode}
                        </p>

                        {/* Book Info */}
                        <div className="w-full text-center border-t border-gray-200 pt-2">
                          <p className="text-xs font-semibold text-gray-800 truncate" title={book.title}>
                            {book.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {book.accessionNo}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="text-center mt-6 pt-4 border-t-2 border-gray-300">
                    <p className="text-xs text-gray-500">
                      Generated on: {new Date().toLocaleDateString()} • Total: {selectedBooksForBarcode.length || mockBooks.slice(0, 12).length} barcodes
                    </p>
                  </div>
                </div>
              </div>

              {/* Print Button */}
              <button
                onClick={handlePrintBarcodes}
                className="w-full mt-6 inline-flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:from-purple-700 hover:to-indigo-700 font-bold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                <Download size={20} />
                <span>Download & Print Barcodes (PDF)</span>
              </button>

              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Tip:</strong> Print on adhesive label sheets (70mm × 37mm labels) for easy application to books.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Issue/Return Desk */}
      {activeSubNav === 'desk' && (
        <div>
          {/* Minimalist Checkout Counter */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
            <div className="px-8 py-6 bg-gradient-to-r from-purple-600 to-indigo-600">
              <h2 className="text-white text-xl font-semibold">Issue/Return Desk</h2>
              <p className="text-purple-100 mt-1">Lightning-fast checkout system</p>
            </div>

            {/* Large Prominent Input Fields */}
            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Book Barcode Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                    <Scan className="inline mr-2" size={18} />
                    Book Barcode
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={scanInput}
                      onChange={(e) => setScanInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleScan()}
                      placeholder="Scan or enter barcode..."
                      className="flex-1 px-6 py-5 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 text-xl font-mono shadow-sm"
                      autoFocus
                    />
                    <button
                      onClick={handleScan}
                      className="px-8 py-5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
                    >
                      Search
                    </button>
                  </div>
                </div>

                {/* Account Type + Registration Number */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                    <User className="inline mr-2" size={18} />
                    Account Type & Registration Number
                  </label>
                  <div className="flex gap-3">
                    <select
                      className="px-6 py-5 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 text-lg font-medium shadow-sm"
                    >
                      <option value="student">Student</option>
                      <option value="staff">Staff</option>
                    </select>
                    <input
                      type="text"
                      value={studentInput}
                      onChange={(e) => setStudentInput(e.target.value)}
                      placeholder="Registration number..."
                      className="flex-1 px-6 py-5 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 text-xl font-mono shadow-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Rich Book Details Card */}
              {scannedBook && (
                <div className="border-2 border-purple-200 rounded-2xl overflow-hidden shadow-xl animate-in">
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-6 py-3 border-b border-purple-200">
                    <p className="text-sm font-semibold text-purple-900">BOOK FOUND</p>
                  </div>

                  <div className="p-8">
                    <div className="flex gap-6">
                      {/* Book Cover Thumbnail - Left */}
                      <div className="flex-shrink-0">
                        <div className="w-40 h-56 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-lg shadow-md flex items-center justify-center border-2 border-purple-200">
                          <div className="text-center p-4">
                            <BookOpen size={48} className="mx-auto mb-2 text-purple-400" />
                            <p className="text-xs text-purple-600 font-medium">No Cover</p>
                          </div>
                        </div>
                      </div>

                      {/* Book Details - Right */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{scannedBook.title}</h3>
                            <p className="text-lg text-gray-600 mb-1">{scannedBook.author}</p>
                            <p className="text-sm text-gray-500">{scannedBook.publisher}</p>
                          </div>
                          <span
                            className={`flex-shrink-0 ml-4 px-4 py-2 rounded-full text-sm font-bold border-2 ${
                              scannedBook.status === 'available'
                                ? 'bg-green-50 text-green-700 border-green-300'
                                : scannedBook.status === 'issued'
                                ? 'bg-blue-50 text-blue-700 border-blue-300'
                                : 'bg-red-50 text-red-700 border-red-300'
                            }`}
                          >
                            {scannedBook.status === 'available' && '● AVAILABLE'}
                            {scannedBook.status === 'issued' && '● ISSUED'}
                            {scannedBook.status === 'overdue' && '● OVERDUE'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                          <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500 mb-1">Price</p>
                            <p className="text-lg font-bold text-gray-900">₹{scannedBook.cost}</p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500 mb-1">Barcode</p>
                            <p className="text-lg font-mono font-bold text-gray-900">{scannedBook.barcode}</p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500 mb-1">Category</p>
                            <p className="text-lg font-semibold text-gray-900">{scannedBook.category}</p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <p className="text-xs text-gray-500 mb-1">ISBN</p>
                            <p className="text-sm font-mono font-bold text-gray-900">{scannedBook.isbn}</p>
                          </div>
                        </div>

                        {scannedBook.issuedTo && (
                          <div className="p-4 bg-amber-50 rounded-lg border-2 border-amber-200 mb-6">
                            <div className="flex items-start gap-3">
                              <AlertCircle className="text-amber-600 flex-shrink-0" size={20} />
                              <div className="flex-1">
                                <p className="text-sm font-bold text-amber-900 mb-1">Currently Issued To:</p>
                                <p className="text-sm text-amber-800 font-medium">{scannedBook.issuedTo}</p>
                                <p className="text-xs text-amber-600 mt-2">
                                  Issue Date: {scannedBook.issueDate} • Due Date: {scannedBook.dueDate}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Bold Primary Action Button */}
                        <div className="flex gap-4">
                          {scannedBook.status === 'available' && (
                            <button
                              onClick={handleIssue}
                              className="flex-1 px-8 py-5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-bold text-xl shadow-lg hover:shadow-xl transition-all"
                            >
                              <CheckCircle className="inline mr-3" size={24} />
                              Issue Now
                            </button>
                          )}
                          {(scannedBook.status === 'issued' || scannedBook.status === 'overdue') && (
                            <button
                              onClick={handleReturn}
                              className="flex-1 px-8 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 font-bold text-xl shadow-lg hover:shadow-xl transition-all"
                            >
                              <CheckCircle className="inline mr-3" size={24} />
                              Return Book
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setScannedBook(null);
                              setScanInput('');
                            }}
                            className="px-8 py-5 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold text-lg transition-all"
                          >
                            Clear
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Empty State */}
              {!scannedBook && (
                <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                  <Scan size={64} className="mx-auto mb-4 text-gray-300" />
                  <p className="text-xl font-medium text-gray-500 mb-2">Ready to scan</p>
                  <p className="text-sm text-gray-400">Scan or enter a book barcode to get started</p>
                </div>
              )}
            </div>
          </div>

          {/* Today's Activity - Below */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-gray-900 font-medium">Today's Activity</h2>
                <p className="text-sm text-gray-600 mt-0.5">Recent transactions</p>
              </div>
              <div className="p-6 space-y-3">
                {[
                  { type: 'issue', book: 'Physics for Class 10', student: 'Aarav Kumar (10-A)', time: '10:30 AM' },
                  { type: 'return', book: 'Mathematics Fundamentals', student: 'Maya Singh (10-A)', time: '10:15 AM' },
                  { type: 'issue', book: 'Chemistry Concepts', student: 'Rohan Das (10-B)', time: '09:45 AM' },
                  { type: 'return', book: 'Indian History', student: 'Priya Sharma (10-A)', time: '09:20 AM' },
                ].map((activity, index) => (
                  <div key={index} className="p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          activity.type === 'issue'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {activity.type.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500">
                        <Clock size={12} className="inline mr-1" />
                        {activity.time}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{activity.book}</p>
                    <p className="text-xs text-gray-600 mt-1">{activity.student}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-gray-900 font-medium">Quick Stats</h2>
                <p className="text-sm text-gray-600 mt-0.5">Today's summary</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                      <CheckCircle size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-green-600">Books Issued</p>
                      <p className="text-2xl font-bold text-green-900">12</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <CheckCircle size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-blue-600">Books Returned</p>
                      <p className="text-2xl font-bold text-blue-900">8</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                      <User size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-purple-600">Active Borrowers</p>
                      <p className="text-2xl font-bold text-purple-900">28</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stock & Overdue Reports */}
      {activeSubNav === 'reports' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-gray-900 font-medium mb-4">Filter Reports</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">From Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">To Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="">All Categories</option>
                  <option value="science">Science</option>
                  <option value="mathematics">Mathematics</option>
                  <option value="language">Language</option>
                  <option value="history">History</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="">All Status</option>
                  <option value="available">Available</option>
                  <option value="issued">Issued</option>
                  <option value="overdue">Not Returned (Overdue)</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">
                Apply Filters
              </button>
              <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium">
                Clear
              </button>
              <button className="ml-auto px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium inline-flex items-center gap-2">
                <Download size={18} />
                Export Report
              </button>
            </div>
          </div>

          {/* Overdue Books */}
          <div className="bg-white rounded-xl border border-red-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-red-50 to-pink-50 border-b border-red-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-gray-900 font-medium">Overdue Books (Not Returned)</h2>
                  <p className="text-sm text-gray-600 mt-0.5">Books past their due date</p>
                </div>
                <span className="px-3 py-1 bg-red-600 text-white rounded-full text-sm font-bold">
                  {overdueBooks} Overdue
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Book</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Issued To</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Issue Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Due Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Days Overdue</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockBooks
                    .filter(b => b.status === 'overdue')
                    .map((book) => {
                      const daysOverdue = 3; // Mock calculation
                      return (
                        <tr key={book.id} className="hover:bg-red-50">
                          <td className="px-6 py-4">
                            <div className="font-medium text-gray-900">{book.title}</div>
                            <div className="text-sm text-gray-600">{book.author}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900">{book.issuedTo}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{book.issueDate}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{book.dueDate}</td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold">
                              {daysOverdue} days
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button className="text-red-600 hover:text-red-700 font-medium text-sm">
                              Send Reminder
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Stock Summary */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-gray-900 font-medium">Stock Summary by Category</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {['Science', 'Mathematics', 'Language', 'History'].map((category) => {
                  const count = mockBooks.filter(b => b.category === category).length;
                  return (
                    <div key={category} className="p-4 border border-gray-200 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">{category}</h3>
                      <p className="text-3xl font-bold text-purple-600">{count}</p>
                      <p className="text-sm text-gray-600 mt-1">books</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
