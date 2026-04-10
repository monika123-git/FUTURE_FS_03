import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import BookingPage from './pages/BookingPage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              style: { background: '#3b2619', color: '#f5e6cc', border: '1px solid #8B5E3C' },
              success: { iconTheme: { primary: '#8B5E3C', secondary: '#f5e6cc' } },
            }}
          />
          <Routes>
            {/* Admin routes — no Navbar/Footer */}
            <Route path="/admin/login"     element={<AdminLogin />} />
            <Route path="/admin/*"         element={<AdminDashboard />} />

            {/* Public routes */}
            <Route path="*" element={
              <div className="min-h-screen flex flex-col">
                <Navbar />
                <CartDrawer />
                <main className="flex-1">
                  <Routes>
                    <Route path="/"        element={<HomePage />} />
                    <Route path="/menu"    element={<MenuPage />} />
                    <Route path="/booking" element={<BookingPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            } />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
