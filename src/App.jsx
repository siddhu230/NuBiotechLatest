// App.jsx
import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout sections
import Navbar from "./sections/Navbar";
import Footer from "./sections/Footer";

// Fallback loader shown while lazy-loaded chunks arrive
import Loader from "./components/Loader";

// Import SmoothScroll
import SmoothScroll from "./components/SmoothScroll";

// Lazy-load pages for smaller initial bundle
const Home = lazy(() => import("./pages/Home"));
const AboutUs = lazy(() => import("./pages/Aboutus"));
const Product = lazy(() => import("./pages/Product"));
const Service = lazy(() => import("./pages/Service"));
const Careers = lazy(() => import("./pages/Careers"));
const Blog = lazy(() => import("./pages/Blog"));
const Contact = lazy(() => import("./pages/Contact"));

function App() {
  return (
    <>
      <BrowserRouter>
          <Navbar/>
        
          {/* Suspense fallback shown while pages load */}
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Navigate to="/" replace />} />

              <Route path="/about" element={<AboutUs />} />
              <Route path="/product" element={<Product />} />
              <Route path="/service" element={<Service />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />

              {/* 404 - simple fallback */}
              <Route
                path="*"
                element={
                  <div className="min-h-[60vh] flex items-center justify-center p-8 text-center">
                    <div>
                      <h1 className="text-3xl font-bold mb-3">404 — Page not found</h1>
                      <p className="mb-4">The page you were looking for doesn't exist.</p>
                      <a href="/" className="underline">
                        Go back home
                      </a>
                    </div>
                  </div>
                }
              />
            </Routes>
          </Suspense>

          <Footer />
      </BrowserRouter>
    </>
  );
}
export default App;