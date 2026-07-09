import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { Toaster } from 'sonner';
import Layout from './components/Layout';
import BrowseStudents from './components/BrowseStudents';
import AddStudent from './components/AddStudent';
import StudentProfile from './components/StudentProfile';
import BulkImport from './components/BulkImport';
import StudentPromotion from './components/StudentPromotion';
import DocumentVault from './components/DocumentVault';
import Certificates from './components/Certificates';
import TransferCertificate from './components/TransferCertificate';
import StudentTags from './components/StudentTags';
import BehaviourLogs from './components/BehaviourLogs';
import WithdrawnAlumni from './components/WithdrawnAlumni';
import AdvancedSearch from './components/AdvancedSearch';
import Reports from './components/Reports';
import EnquiryPipeline from './components/enquiry/EnquiryPipeline';
import EnquiryDetail from './components/enquiry/EnquiryDetail';
import AddEnquiry from './components/enquiry/AddEnquiry';
import FollowupManager from './components/enquiry/FollowupManager';
import FormBuilder from './components/enquiry/FormBuilder';
import FormPublishing from './components/enquiry/FormPublishing';
import EnquiryAnalytics from './components/enquiry/EnquiryAnalytics';
import EnquiryTrends from './components/enquiry/EnquiryTrends';
import ConversionFunnel from './components/enquiry/ConversionFunnel';
import AreaCampaignAnalysis from './components/enquiry/AreaCampaignAnalysis';
import Attendance from './components/Attendance';
import Fees from './components/Fees';
import TransportFleet from './components/infrastructure/TransportFleet';
import LibraryOperations from './components/infrastructure/LibraryOperations';
import InventoryAssets from './components/infrastructure/InventoryAssets';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<BrowseStudents />} />
          <Route path="/students" element={<BrowseStudents />} />
          <Route path="/students/add" element={<AddStudent />} />
          <Route path="/students/:id" element={<StudentProfile />} />
          <Route path="/students/:id/edit" element={<AddStudent />} />
          <Route path="/bulk-import" element={<BulkImport />} />
          <Route path="/promotion" element={<StudentPromotion />} />
          <Route path="/documents" element={<DocumentVault />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/transfer-certificate" element={<TransferCertificate />} />
          <Route path="/tags" element={<StudentTags />} />
          <Route path="/behaviour" element={<BehaviourLogs />} />
          <Route path="/withdrawn-alumni" element={<WithdrawnAlumni />} />
          <Route path="/search" element={<AdvancedSearch />} />
          <Route path="/reports" element={<Reports />} />

          {/* Enquiry Management Routes */}
          <Route path="/enquiry/pipeline" element={<EnquiryPipeline />} />
          <Route path="/enquiry/:id" element={<EnquiryDetail />} />
          <Route path="/enquiry/add" element={<AddEnquiry />} />
          <Route path="/enquiry/followup" element={<FollowupManager />} />
          <Route path="/enquiry/form-builder" element={<FormBuilder />} />
          <Route path="/enquiry/form-builder/:id/publish" element={<FormPublishing />} />
          <Route path="/enquiry/analytics" element={<EnquiryAnalytics />} />
          <Route path="/enquiry/reports" element={<ConversionFunnel />} />
          <Route path="/enquiry/trends" element={<EnquiryTrends />} />
          <Route path="/enquiry/area-analysis" element={<AreaCampaignAnalysis />} />

          {/* Attendance Module */}
          <Route path="/attendance" element={<Attendance />} />

          {/* Fees Module */}
          <Route path="/fees" element={<Fees />} />

          {/* Infrastructure Module */}
          <Route path="/infrastructure" element={<Navigate to="/infrastructure/transport" replace />} />
          <Route path="/infrastructure/transport" element={<TransportFleet />} />
          <Route path="/infrastructure/library" element={<LibraryOperations />} />
          <Route path="/infrastructure/inventory" element={<InventoryAssets />} />

          <Route path="/academics" element={<div className="text-center py-12"><h1 className="text-gray-900 mb-2">Academics Module</h1><p className="text-gray-600">Coming soon...</p></div>} />
          <Route path="/communication" element={<div className="text-center py-12"><h1 className="text-gray-900 mb-2">Communication Module</h1><p className="text-gray-600">Coming soon...</p></div>} />
          <Route path="/analytics" element={<div className="text-center py-12"><h1 className="text-gray-900 mb-2">Reports & Analytics</h1><p className="text-gray-600">Coming soon...</p></div>} />
          <Route path="/settings" element={<div className="text-center py-12"><h1 className="text-gray-900 mb-2">Settings</h1><p className="text-gray-600">Coming soon...</p></div>} />
        </Routes>
      </Layout>
      <Toaster position="top-right" />
    </BrowserRouter>
  );
}
