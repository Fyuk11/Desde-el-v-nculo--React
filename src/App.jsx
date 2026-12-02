import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import AnalyticsTracker from './components/layout/AnalyticsTracker';

import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import LunoPage from './pages/LunoPage';
import AboutPage from './pages/AboutPage';

const BibliotecaPage = lazy(() => import('./pages/BibliotecaPage'));
const GameShell = lazy(() => import('./components/games/GameShell'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-[#A3B18A] text-sm font-medium">
      Cargando experiencia...
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AnalyticsTracker />
      <div className="min-h-screen bg-[#121413] text-[#E8E6E1] selection:bg-[#4A6758] selection:text-white flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/productos/:id" element={<ProductDetail />} />

              {/* Redirección de ruta corta antigua/alternativa a la ruta canónica de producto */}
              <Route
                path="/pack-completo"
                element={<Navigate to="/productos/pack-completo" replace />}
              />

              <Route path="/luno" element={<LunoPage />} />
              <Route path="/sobre-mi" element={<AboutPage />} />
              <Route path="/biblioteca" element={<BibliotecaPage />} />
              <Route path="/juego/:gameId" element={<GameShell />} />

              {/* Opcional: si cae en una ruta inexistente, redirige al inicio */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}