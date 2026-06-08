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

function InitialOfferPopup() {
  const [open, setOpen] = useState(true);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-forest/20 px-6 backdrop-blur-md">
      <div className="relative w-full max-w-lg overflow-hidden rounded-[2.5rem] bg-gold p-8 text-center text-forest md:p-12 offer-pulse">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-forest/10 text-forest transition-colors hover:bg-forest hover:text-white"
          aria-label="Cerrar oferta inicial"
        >
          ×
        </button>
        <div className="space-y-5">
          <span className="block text-[10px] font-black uppercase tracking-[0.5em] opacity-60">
            Oferta inicial
          </span>
          <h2 className="font-serif text-4xl leading-tight tracking-tighter md:text-6xl">
            25 primeros socios al 50%
          </h2>
          <p className="text-sm font-black uppercase tracking-[0.25em] opacity-70">
            Acceso anticipado
          </p>
          <a
            href="https://forms.par5.es"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded-full bg-forest px-10 py-4 text-[10px] font-black uppercase tracking-[0.25em] text-white transition-all hover:bg-white hover:text-forest"
          >
            Inscribite
          </a>
        </div>
      </div>
    </div>
  );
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
            <InitialOfferPopup />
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
