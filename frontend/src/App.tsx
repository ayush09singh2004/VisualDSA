import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { AuthInitializer } from '@/components/auth/AuthInitializer';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { PublicRoute } from '@/components/auth/PublicRoute';
import { MainLayout } from '@/layouts/MainLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { Loader } from '@/components/ui';

const LandingPage = lazy(() =>
  import('@/pages/LandingPage').then((m) => ({ default: m.LandingPage }))
);
const LoginPage = lazy(() =>
  import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('@/pages/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const DashboardPage = lazy(() =>
  import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const ProfilePage = lazy(() =>
  import('@/pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const SettingsPage = lazy(() =>
  import('@/pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);
const SavedPage = lazy(() =>
  import('@/pages/SavedPage').then((m) => ({ default: m.SavedPage }))
);
const AlgorithmsPage = lazy(() =>
  import('@/pages/AlgorithmsPage').then((m) => ({ default: m.AlgorithmsPage }))
);
const SortingPage = lazy(() =>
  import('@/pages/SortingPage').then((m) => ({ default: m.SortingPage }))
);
const LinkedListPage = lazy(() =>
  import('@/pages/LinkedListPage').then((m) => ({ default: m.LinkedListPage }))
);
const StackPage = lazy(() =>
  import('@/pages/StackPage').then((m) => ({ default: m.StackPage }))
);
const QueuePage = lazy(() =>
  import('@/pages/QueuePage').then((m) => ({ default: m.QueuePage }))
);
const BinaryTreePage = lazy(() =>
  import('@/pages/BinaryTreePage').then((m) => ({ default: m.BinaryTreePage }))
);
const BSTPage = lazy(() =>
  import('@/pages/BSTPage').then((m) => ({ default: m.BSTPage }))
);
const HeapPage = lazy(() =>
  import('@/pages/HeapPage').then((m) => ({ default: m.HeapPage }))
);
const GraphPage = lazy(() =>
  import('@/pages/GraphPage').then((m) => ({ default: m.GraphPage }))
);
const PathFindingPage = lazy(() =>
  import('@/pages/PathFindingPage').then((m) => ({
    default: m.PathFindingPage,
  }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const PageLoader = () => <Loader fullScreen text="Loading..." />;

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthInitializer>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public landing */}
              <Route element={<MainLayout />}>
                <Route index element={<LandingPage />} />
              </Route>

              {/* Auth routes */}
              <Route
                element={
                  <PublicRoute>
                    <AuthLayout />
                  </PublicRoute>
                }
              >
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
              </Route>

              {/* Protected dashboard routes */}
              <Route
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="algorithms" element={<AlgorithmsPage />} />
                <Route path="saved" element={<SavedPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="algorithms/sorting" element={<SortingPage />} />
                <Route path="algorithms/linked-list" element={<LinkedListPage />} />
                <Route path="algorithms/stack" element={<StackPage />} />
                <Route path="algorithms/queue" element={<QueuePage />} />
                <Route path="algorithms/binary-tree" element={<BinaryTreePage />} />
                <Route path="algorithms/bst" element={<BSTPage />} />
                <Route path="algorithms/heap" element={<HeapPage />} />
                <Route path="algorithms/graph" element={<GraphPage />} />
                <Route
                  path="algorithms/path-finding"
                  element={<PathFindingPage />}
                />
              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AuthInitializer>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1a1a2e',
              color: '#e2e8f0',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#3B82F6', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#EF4444', secondary: '#fff' },
            },
          }}
        />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
