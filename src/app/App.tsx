import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollKeeper } from "@/components/layout/ScrollKeeper";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import Portfolio from "@/pages/Portfolio";
import Request from "@/pages/Request";

/** Aparte: quien visita la web no descarga estas páginas. */
const Panel = lazy(() => import("@/pages/Panel"));
const Privacy = lazy(() => import("@/pages/Privacy"));

const App = () => (
  <LanguageProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/solicitar" element={<Request />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/panel" element={<Suspense fallback={null}><Panel /></Suspense>} />
        <Route path="/privacidad" element={<Suspense fallback={null}><Privacy /></Suspense>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {/* Después de las rutas: necesita la página ya medida */}
      <ScrollKeeper />
    </BrowserRouter>
  </LanguageProvider>
);

export default App;
