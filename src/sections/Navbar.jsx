import React, { useState } from 'react';
import { Menu, X, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/home' },
    { name: 'About Us', href: '/about' },
    { name: 'Products', href: '/product' },
    { name: 'Services', href: '/service' },
    { name: 'Careers', href: '/careers' },
    { name: 'Blog', href: '/blog' },
  ];

  return (
    <>
     

      {/* Desktop Navbar */}
      <div className="hidden md:block">
        {/* Menu Trigger */}
        <div
          className="fixed top-6 right-6 z-50 cursor-pointer"
          onMouseEnter={() => setIsOpen(true)}
        >
          <div className=" text-primary leaf-flow font-rubikDistressed text-5xl px-6 py-3 rounded-full font-bold tracking-wider transition-colors duration-300">
            MENU
          </div>
        </div>

        {/* Expanded Navbar */}
        {isOpen && (
          <div
            className="fixed top-0 right-0 h-screen w-80 bg-dark-accent shadow-2xl z-40 slide-in-right"
            onMouseLeave={() => setIsOpen(false)}
          >
            <div className="flex flex-col h-full p-8">
              {/* Logo */}
              <div className="mb-12 mt-10">
                    
                </div>

              {/* Navigation Links */}
              <nav className="flex-1 flex flex-col space-y-1">
                {navLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="text-pale-green text-lg font-medium py-3 px-4 rounded-lg hover:bg-brown-accent  hover:text-primary transition-all duration-200 transform hover:translate-x-2"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              {/* Contact Quick Link */}
              <div className="mt-auto pt-6 border-t border-light-contrast border-opacity-20">
                <Link
                  to="/contact"
                  className="block text-center bg-primary text-dark-accent font-bold py-3 px-6 rounded-lg hover:bg-brown-accent hover:text-primary transition-all duration-300 shadow-lg"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden">
        {/* Hamburger Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="fixed top-4 right-0 z-50 p-1 "
        >
          {/* {isMobileMenuOpen ? <X size={0} /> : <Menu size={24} />} */}
          <div className=" text-primary leaf-flow font-rubikDistressed text-2xl px-2 py-3 rounded-full font-bold tracking-wider transition-colors duration-300">
            MENU
          </div>
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-30"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>

            {/* Menu Content */}
            <div className="fixed top-0 right-0 h-screen w-3/4 max-w-sm bg-dark-accent shadow-2xl z-40 slide-in-right">
              <div className="flex flex-col h-full p-6 pt-20">
                {/* Logo
                <div className="mb-8 flex">
                  
                </div> */}

                {/* Navigation Links */}
                <nav className="flex-1 flex flex-col space-y-1">
                  {navLinks.map((link, index) => (
                    <Link
                      key={index}
                      to={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-pale-green text-base font-medium py-3 px-4 rounded-lg hover:bg-brown-accent hover:text-primary transition-all duration-200"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>

                {/* Contact Quick Link */}
                <div className="mt-auto pt-6 border-t border-light-contrast border-opacity-20">
                  <Link
                    to="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center bg-primary text-dark-accent font-bold py-3 px-6 rounded-lg hover:bg-brown-accent hover:text-primary transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

     
    </>
  );
};

export default Navbar;