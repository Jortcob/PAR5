/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
  useParams,
} from "react-router-dom";
import { useEffect, Suspense, lazy, useState } from "react";
import { HelmetProvider } from "react-helmet-async";
import ComingSoon from "./pages/ComingSoon";
import { Loader2 } from "lucide-react";

import Layout from "./components/Layout";
import Home from "./pages/Home";
const Academy = lazy(() => import("./pages/Academy"));
const Events = lazy(() => import("./pages/Events"));
const Rates = lazy(() => import("./pages/Rates"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Booking = lazy(() => import("./pages/Booking"));
const About = lazy(() => import("./pages/About"));
const Hospitality = lazy(() => import("./pages/Hospitality"));
const Magazine = lazy(() => import("./pages/Magazine"));
const Article = lazy(() => import("./pages/Article"));
const ExecutiveGolf = lazy(() => import("./pages/ExecutiveGolf"));
const Tech = lazy(() => import("./pages/Tech"));
const BarShop = lazy(() => import("./pages/BarShop"));
const Contact = lazy(() => import("./pages/Contact"));
const AvisoLegal = lazy(() => import("./pages/AvisoLegal"));
const PoliticaPrivacidad = lazy(() => import("./pages/PoliticaPrivacidad"));
const PoliticaCookies = lazy(() => import("./pages/PoliticaCookies"));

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

function NavigateToCommunityArticle() {
  const { id } = useParams();
  return <Navigate to={`/comunidad/${id || ""}`} replace />;
}

export default function App() {
  const [maintenance, setMaintenance] = useState<boolean | null>(null);

  useEffect(() => {
    // Leemos la configuración desde el archivo externo
    fetch(`/config.json?v=${Date.now()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setMaintenance(!!data.maintenance))
      .catch(() => setMaintenance(false)); // Si falla el archivo, la web se muestra normal
  }, []);

  // Mientras carga la configuración, mostramos un loader limpio
  if (maintenance === null) return <PageLoader />;

  // Si el modo mantenimiento está activo (config.json => true)
  if (maintenance) {
    return (
      <Router>
        <ComingSoon />
      </Router>
    );
  }

  // Web completa activa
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
              <Route path="/comunidad" element={<Magazine />} />
              <Route path="/comunidad/:id" element={<Article />} />
              <Route
                path="/magazine"
                element={<Navigate to="/comunidad" replace />}
              />
              <Route
                path="/magazine/:id"
                element={<NavigateToCommunityArticle />}
              />
              <Route path="/executive-golf" element={<ExecutiveGolf />} />
              <Route path="/tecnologia" element={<Tech />} />
              <Route path="/bar-shop" element={<BarShop />} />
              <Route path="/contacto" element={<Contact />} />
              <Route path="/aviso-legal" element={<AvisoLegal />} />
              <Route
                path="/politica-privacidad"
                element={<PoliticaPrivacidad />}
              />
              <Route path="/politica-cookies" element={<PoliticaCookies />} />
            </Routes>
          </Layout>
        </Suspense>
      </Router>
    </HelmetProvider>
  );
}
