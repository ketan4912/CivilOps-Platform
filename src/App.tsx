import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { Navbar } from './components/layout/Navbar';

// Public Pages
import Home from './pages/public/Home';
import Services from './pages/public/Services';
import Portfolio from './pages/public/Portfolio';
import Contact from './pages/public/Contact'; // <-- 1. Imported the Contact component
import Login from './pages/public/Login';

// Customer Pages
import BookService from './pages/customer/BookService';
import CustomerDashboard from './pages/customer/Dashboard';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
            
            {/* The Animated Navbar goes here! */}
            <Navbar />

            {/* Page Content */}
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/contact" element={<Contact />} /> {/* <-- 2. Added the Contact route */}
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute allowedRoles={['CUSTOMER', 'ADMIN']} />}>
                  <Route path="/book" element={<BookService />} />
                  <Route path="/dashboard" element={<CustomerDashboard />} />
                </Route>

                <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                </Route>
              </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}