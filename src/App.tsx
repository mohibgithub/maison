import * as React from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StorefrontProvider } from './context/StorefrontContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import CartDrawer from './components/CartDrawer/CartDrawer';
import SearchModal from './components/SearchModal/SearchModal';
import HomePage from './pages/HomePage/HomePage';
import CollectionPage from './pages/CollectionPage/CollectionPage';
import ProductPage from './pages/ProductPage/ProductPage';

function ScrollManager() {
  const { pathname, search, hash } = useLocation();

  React.useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, search, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StorefrontProvider>
        <ScrollManager />
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<HomePage />} />
          <Route path="/products" element={<CollectionPage />} />
          <Route path="/products.html" element={<CollectionPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/product.html" element={<ProductPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <Footer />
        <CartDrawer />
        <SearchModal />
      </StorefrontProvider>
    </BrowserRouter>
  );
}
