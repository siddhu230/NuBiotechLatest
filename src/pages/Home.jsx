// src/pages/Home.jsx
import React from 'react';

// Import your homepage sections from the specified folder
import HeroSection from '../sections/HomePageSections/HeroSection';
import BlogSection from '../sections/HomePageSections/BlogSection';
import AboutSection from '../sections/HomePageSections/AboutSection';
import ServicesProductsSection from '../sections/HomePageSections/ServicesProductsSection';
import PartnersSection from '../sections/HomePageSections/PartnersSection';
import TestimonialSection from '../sections/HomePageSections/TestimonialSection';

/**
 * Home page composed of multiple sections.
 *
 * Each section is assigned an `id` that matches common nav anchors so
 * your Navbar or `<a href="#about">` links will scroll to them.
 *
 * Props:
 *  - onMenuHover (function) optional, forwarded to HeroSection
 *  - onMenuLeave (function) optional, forwarded to HeroSection
 */
const Home = ({ onMenuHover, onMenuLeave }) => {
  return (
    <div className="page-home">

      {/* Hero / top of page */}
      <section id="home" aria-label="Home - Hero section">
        <HeroSection onMenuHover={onMenuHover} onMenuLeave={onMenuLeave} />
      </section>

      {/* Blog highlights (anchor: #blog) */}
      <section id="blog" aria-label="Blog section" className="pt-16">
        <BlogSection />
      </section>

      {/* About us (anchor: #about) */}
      <section id="about" aria-label="About us" className="pt-16">
        <AboutSection />
      </section>

      {/* Products & Services (anchor: #products and #services)
          If you want separate anchors for products and services, inside
          ServicesProductsSection you can use internal ids like #products and #services.
      */}
      <section id="products" aria-label="Products" className="pt-16">
        <ServicesProductsSection />
      </section>

      <section id="services" aria-label="Services" className="pt-16" hidden>
        {/* optionally expose services separately if you split them internally;
            kept hidden so duplicate content isn't shown if ServicesProductsSection
            already renders both. Remove `hidden` if you want the same content repeated. */}
      </section>

      {/* Partners (anchor: #partners) */}
      <section id="partners" aria-label="Partners" className="pt-16">
        <PartnersSection />
      </section>

      {/* Testimonials (anchor: #testimonials) */}
      <section id="testimonials" aria-label="Testimonials" className="pt-16">
        <TestimonialSection />
      </section>

    </div>
  );
};

export default Home;
