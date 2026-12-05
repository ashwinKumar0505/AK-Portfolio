import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { ScrollProgressBar } from "./components/common/ScrollProgressBar";
import { HomePage } from "./components/sections/HomePage";
import { ProductCaseStudyPage } from "./components/products/ProductCaseStudyPage";
import { useTheme } from "./hooks/useTheme";
import { getSeoForPath } from "./utils/seo";

function RouteMetadataSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeoForPath(pathname);
    document.title = seo.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute("content", seo.description);
    }

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute("href", seo.canonical);
    }
  }, [pathname]);

  return null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-canvas text-ink">
      <ScrollProgressBar />
      <RouteMetadataSync />
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:slug" element={<ProductCaseStudyPage />} />
          <Route path="/experience" element={<Navigate to="/#experience" replace />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/contact" element={<Navigate to="/#contact" replace />} />
          <Route path="/resume" element={<Navigate to="/#contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
