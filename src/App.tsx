import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProtectedRoute, AdminRoute } from '@/components/Routes';
import { Spinner } from '@/components/ui/Spinner';
import { useDeferredActivation } from '@/hooks/useDeferredActivation';
import HomePage from '@/pages/HomePage';

const ServicesPage = lazy(() => import('@/pages/ServicesPage'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage'));
const CalculatorPage = lazy(() => import('@/pages/CalculatorPage'));
const ReviewsPage = lazy(() => import('@/pages/ReviewsPage'));
const ContactsPage = lazy(() => import('@/pages/ContactsPage'));
const AuthPage = lazy(() => import('@/pages/AuthPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const OrdersPage = lazy(() => import('@/pages/OrdersPage'));
const NewOrderPage = lazy(() => import('@/pages/NewOrderPage'));
const DashboardPage = lazy(() => import('@/pages/admin/DashboardPage'));
const AdminOrdersPage = lazy(() => import('@/pages/admin/AdminOrdersPage'));
const AdminReviewsPage = lazy(() => import('@/pages/admin/AdminReviewsPage'));
const AdminMessagesPage = lazy(() => import('@/pages/admin/AdminMessagesPage'));
const AdminGalleryPage = lazy(() => import('@/pages/admin/AdminGalleryPage'));
const AdminServicesPage = lazy(() => import('@/pages/admin/AdminServicesPage'));
const FloatingSupportWidget = lazy(() =>
  import('@/components/common/FloatingSupportWidget').then((module) => ({
    default: module.FloatingSupportWidget,
  })),
);

function RouteFallback() {
  return (
    <main className="container-page min-h-[70vh] py-10">
      <Spinner className="py-24" />
    </main>
  );
}

function App() {
  const supportReady = useDeferredActivation(1600);

  return (
    <>
      <Navbar />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/new" element={<NewOrderPage />} />
          </Route>
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<DashboardPage />} />
            <Route path="/admin/orders" element={<AdminOrdersPage />} />
            <Route path="/admin/reviews" element={<AdminReviewsPage />} />
            <Route path="/admin/messages" element={<AdminMessagesPage />} />
            <Route path="/admin/gallery" element={<AdminGalleryPage />} />
            <Route path="/admin/services" element={<AdminServicesPage />} />
          </Route>
        </Routes>
      </Suspense>
      <Footer />
      {supportReady && (
        <Suspense fallback={null}>
          <FloatingSupportWidget />
        </Suspense>
      )}
      <Toaster position="top-right" />
    </>
  );
}

export default App;
