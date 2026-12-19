import React, { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loading from "./Loading";
import ScrollToTop from "./ScrollToTop";
import ProductPage from "./components/ProductPage";
import { IntlProvider } from "react-intl";
import { translate } from "./translation/translate";
import { useSelector } from "react-redux";
import { Toaster } from "react-hot-toast";

const HomePage = lazy(() => import("./components/HomePage"));
const ContactPage = lazy(() => import("./components/ContactPage"));
const AboutUs = lazy(() => import("./components/AboutUs"));
const ProjectsPage = lazy(() => import("./components/OutProject"));
const Blog = lazy(() => import("./components/Blog"));

export default function App() {
  const language = useSelector((state) => state.language.language);

  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showLoader) {
    return <Loading />;
  }

  return (
    <Router>
      <Toaster position="top-right" />

      <Suspense fallback={<Loading />}>
        <IntlProvider
          locale={language}
          formats={{ translate: "translate" }}
          messages={translate[language]}
        >
          <ScrollToTop />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/products" element={<ProductPage />} />
            <Route path="/blog" element={<Blog />} />
          </Routes>
        </IntlProvider>
      </Suspense>
    </Router>
  );
}
