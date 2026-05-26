import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Topbar from './components/Layout/Topbar';
import Sidebar from './components/Layout/Sidebar';

// Shared Pages
import Dashboard from './pages/Dashboard';
import Leadership from './pages/Leadership';
import RecognitionHub from './pages/Recognition';
import PeopleDirectory from './pages/People';
import KnowledgeHub from './pages/KnowledgeHub';
import MediaGallery from './pages/Gallery';
import Profile from './pages/Profile';

// Admin & Login Pages
import Login from './pages/Login';
import AdminDashboard from './pages/Admin/AdminDashboard';
import EmployeeManagement from './pages/Admin/EmployeeManagement';
import ContentAnnouncements from './pages/Admin/ContentAnnouncements';
import ModerationCentre from './pages/Admin/ModerationCentre';
import EngagementAnalysis from './pages/Admin/EngagementAnalysis';
import MediaKnowledge from './pages/Admin/MediaKnowledge';

function AppContent() {
  const { isAuthenticated, currentUserRole, viewMode, setViewMode, isSidebarOpen } = useApp();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return <Login />;
  }

  const isAdmin = currentUserRole === 'admin';

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-[#0f1117] text-gray-900 dark:text-gray-100 transition-colors duration-200">
      <Topbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className={`transition-all duration-300 min-h-[calc(100vh-64px)] px-8 py-8 overflow-x-hidden bg-gray-50 dark:bg-[#0f1117] ${isSidebarOpen ? 'ml-64 w-[calc(100vw-256px)]' : 'ml-0 w-full'}`}>
          <div className="max-w-7xl mx-auto w-full">
            
            {/* Admin preview mode alert banner */}
            {isAdmin && viewMode === 'employee' && (
              <div className="bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 px-6 py-3 rounded-2xl flex items-center justify-between mb-6 shadow-sm animate-in">
                <div className="flex items-center gap-2 text-violet-700 dark:text-violet-300">
                  <span className="material-symbols-outlined text-lg">preview</span>
                  <span className="text-sm font-semibold">
                    You are previewing the Employee Intranet as Admin.
                  </span>
                </div>
                <button
                  onClick={() => {
                    setViewMode('admin');
                    navigate('/admin');
                  }}
                  className="text-xs font-bold bg-violet-600 text-white px-4 py-1.5 rounded-full hover:bg-violet-500 active:scale-95 transition-all cursor-pointer"
                >
                  Return to Admin Panel
                </button>
              </div>
            )}


            <Routes>
              {/* Employee Routes */}
              <Route path="/" element={<Dashboard />} />
              <Route path="/leadership" element={<Leadership />} />
              <Route path="/recognition" element={<RecognitionHub />} />
              <Route path="/people" element={<PeopleDirectory />} />
              <Route path="/knowledge" element={<KnowledgeHub />} />
              <Route path="/gallery" element={<MediaGallery />} />
              <Route path="/profile" element={<Profile />} />

              {/* Admin Routes */}
              {isAdmin ? (
                <>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/employees" element={<EmployeeManagement />} />
                  <Route path="/admin/content" element={<ContentAnnouncements />} />
                  <Route path="/admin/moderation" element={<ModerationCentre />} />
                  <Route path="/admin/engagement" element={<EngagementAnalysis />} />
                  <Route path="/admin/media-knowledge" element={<MediaKnowledge />} />
                </>
              ) : (
                // Prevent routing to admin if employee role
                <Route path="/admin/*" element={<Dashboard />} />
              )}
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <AppContent />
      </Router>
    </AppProvider>
  );
}

export default App;
