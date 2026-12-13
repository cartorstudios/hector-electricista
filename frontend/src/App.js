import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "@/App.css";
import ErrorBoundary from "@/components/ErrorBoundary";
import SmoothScroll from "@/components/SmoothScroll";
import Site from "@/pages/Site";
import Propuesta from "@/pages/Propuesta";
import Panel from "@/pages/Panel";
import { Toaster } from "@/components/ui/sonner";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <SmoothScroll />
        <Routes>
          <Route path="/" element={<Site />} />
          <Route path="/propuesta" element={<Propuesta />} />
          <Route path="/panel" element={<Panel />} />
        </Routes>
        <Toaster position="bottom-right" theme="dark" />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
