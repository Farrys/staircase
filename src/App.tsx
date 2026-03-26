import { Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingSupportWidget } from '@/components/common/FloatingSupportWidget';
import { ProtectedRoute, AdminRoute } from '@/components/Routes';
import HomePage from '@/pages/HomePage';
import ServicesPage from '@/pages/ServicesPage';
import GalleryPage from '@/pages/GalleryPage';
import CalculatorPage from '@/pages/CalculatorPage';
import ReviewsPage from '@/pages/ReviewsPage';
import ContactsPage from '@/pages/ContactsPage';
import AuthPage from '@/pages/AuthPage';
import ProfilePage from '@/pages/ProfilePage';
import OrdersPage from '@/pages/OrdersPage';
import NewOrderPage from '@/pages/NewOrderPage';
import DashboardPage from '@/pages/admin/DashboardPage';
import AdminOrdersPage from '@/pages/admin/AdminOrdersPage';
import AdminReviewsPage from '@/pages/admin/AdminReviewsPage';
import AdminMessagesPage from '@/pages/admin/AdminMessagesPage';
import AdminGalleryPage from '@/pages/admin/AdminGalleryPage';
import AdminServicesPage from '@/pages/admin/AdminServicesPage';

function App() {
  return (
    <>
      <Navbar />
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
      <Footer />
      <FloatingSupportWidget />
      <Toaster position="top-right" />
    </>
  );
}

export default App;
