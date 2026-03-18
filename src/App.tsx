import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './CartContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import MenuPage from './pages/Menu';
import AboutPage from './pages/About';
import FindUsPage from './pages/FindUs';
import OrderOnlinePage from './pages/OrderOnline';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/find-us" element={<FindUsPage />} />
            <Route path="/order-online" element={<OrderOnlinePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </Layout>
        <Toaster 
          position="bottom-left"
          toastOptions={{
            duration: 2000,
            style: {
              background: '#3D2B1F',
              color: '#FDFCF8',
              borderRadius: '0px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            },
          }}
        />
      </Router>
    </CartProvider>
  );
}
