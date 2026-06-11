import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AdminProvider, useAdmin } from './context/AdminContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Personalized from './pages/Personalized';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

function AdminRoute() {
  const { isAdmin } = useAdmin();
  return isAdmin ? <AdminDashboard /> : <AdminLogin />;
}

function ShopLayout() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Routes>
        <Route path="/" element={<Home searchQuery={searchQuery} />} />
        <Route path="/personalized" element={<Personalized />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order/:id" element={<OrderConfirmation />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <CartProvider>
        <WishlistProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              style: { fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', borderRadius: '10px', background: '#1C1917', color: '#fff' },
              success: { iconTheme: { primary: '#D97706', secondary: '#fff' } },
            }}
          />
          <Routes>
            <Route path="/admin/*" element={<AdminRoute />} />
            <Route path="/*" element={<ShopLayout />} />
          </Routes>
        </WishlistProvider>
      </CartProvider>
    </AdminProvider>
  );
}
