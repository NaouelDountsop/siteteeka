import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import FloatingSearch from './components/FloatingSearch';
import Home from './pages/Home';
import Kits from './pages/Kits';
import Shop from './pages/Shop';
import Contact from './pages/Contact';
import KitDetail from './pages/KitDetail';
import ProductDetail from './pages/ProductDetail';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import AdminBrands from './pages/admin/AdminBrands';
import AdminAttributes from './pages/admin/AdminAttributes';
import AdminImages from './pages/admin/AdminImages';
import AdminInquiries from './pages/admin/AdminInquiries';
import { AdminSessionProvider } from './components/admin/AdminSession';

function ScrollManager() {
  const location = useLocation();
  const { pathname, hash } = location;

  useEffect(() => {
    const scrollToLocation = () => {
      if (pathname === '/boutique') {
        const shopScrollY = (location.state as { shopScrollY?: number } | null)?.shopScrollY;
        if (typeof shopScrollY === 'number') return;
      }
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, left: 0 });
    };

    const frame = window.requestAnimationFrame(scrollToLocation);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, location.state]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) {
    return (
      <AdminSessionProvider>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/produits" element={<AdminProducts />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/marques" element={<AdminBrands />} />
          <Route path="/admin/attributs" element={<AdminAttributes />} />
          <Route path="/admin/images" element={<AdminImages />} />
          <Route path="/admin/demandes" element={<AdminInquiries />} />
        </Routes>
      </AdminSessionProvider>
    );
  }

  return (
    <div className="app-shell">
      <ScrollManager />
      <div aria-hidden="true" className="teeka-watermark pointer-events-none fixed inset-0 z-0" />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kits" element={<Kits />} />
          <Route path="/kits/:id" element={<KitDetail />} />
          <Route path="/boutique" element={<Shop />} />
          <Route path="/boutique/:id" element={<ProductDetail />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <FloatingSearch />
      <WhatsAppButton />
    </div>
  );
}
