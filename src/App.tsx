/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";
import { HelmetProvider } from "react-helmet-async";
import ComingSoon from "./pages/ComingSoon";
import { Loader2 } from "lucide-react";

// --- CONFIGURACIÓN DE SEGURIDAD TOTAL ---
// true  => La web generada SOLO contiene "Próximamente". Imposible acceder al resto.
// false => Web completa activa (para trabajar en local).
const MODO_MANTENIMIENTO_ESTRICTO = true;

// Carga diferida (Solo se activan si el modo estricto es false)
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Academy from "./pages/Academy";
const Events = lazy(() => import("./pages/Events"));
const Rates = lazy(() => import("./pages/Rates"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Booking = lazy(() => import("./pages/Booking"));
const About = lazy(() => import("./pages/About"));
const Hospitality = lazy(() => import("./pages/Hospitality"));
const Magazine = lazy(() => import("./pages/Magazine"));
const Article = lazy(() => import("./pages/Article"));

function PageLoader() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-forest">
      <Loader2 className="text-gold animate-spin" size={40} />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  // Si el modo estricto está activo, devolvemos ÚNICAMENTE la página de construcción
  // Esto hace que el resto del código no sea accesible ni rastreable en el navegador
  if (MODO_MANTENIMIENTO_ESTRICTO) {
    return (
      <Router>
        <ComingSoon />
      </Router>
    );
  }

  // Si el modo estricto está en false (trabajo local), cargamos la web completa
  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <Suspense fallback={<PageLoader />}>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/academia" element={<Academy />} />
              <Route path="/eventos" element={<Events />} />
              <Route path="/tarifas" element={<Rates />} />
              <Route path="/galeria" element={<Gallery />} />
              <Route path="/reserva" element={<Booking />} />
              <Route path="/sobre-nosotros" element={<About />} />
              <Route path="/huespedes" element={<Hospitality />} />
              <Route path="/magazine" element={<Magazine />} />
              <Route path="/magazine/:id" element={<Article />} />
            </Routes>
          </Layout>
        </Suspense>
      </Router>
    </HelmetProvider>
  );
}
