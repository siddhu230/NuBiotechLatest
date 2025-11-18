import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';
import { Link } from 'react-router-dom';
const Footer = () => {
    const quickLinks = [
        {
            name:"Home",
            navlink:"/home"
        },
        {
            name:"About Us",
            navlink:"/about"
        },
        {
            name:"Products",
            navlink:"/product"
        },
        {
            name:"Services",
            navlink:"/service"
        },
        {
            name:"Careers",
            navlink:"/career"
        },
        {
            name:"Contact",
            navlink:"/contact"
        },
    ]
  return (
    <footer className="bg-dark-accent text-light-contrast py-12 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        <div>
          {/* <div className="flex items-center space-x-2 mb-4">
            <Leaf className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-primary">NuBiotech</span>
          </div>
          <p className="text-sm mb-2">Nerds United for Revolution</p> */}
          <img src='/logo/NameLogo.png'
            className='h-20 w-45 backdrop-blur-xl bg-white/60'
          />
          <p className="text-xs text-light-contrast/70">Leading biotechnology solutions for a sustainable future</p>
        </div>
        
        <div>
          <h4 className="text-primary font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map(link => (
              <li key={link.name}>
                <Link to={link.navlink} >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-primary font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center">
              <Mail className="w-4 h-4 mr-2 flex-shrink-0" /> 
              info@nubiotech.com
            </li>
            <li className="flex items-center">
              <Phone className="w-4 h-4 mr-2 flex-shrink-0" /> 
              +91 123 456 7890
            </li>
            <li className="flex items-center">
              <MapPin className="w-4 h-4 mr-2 flex-shrink-0" /> 
              Chennai, Tamil Nadu, India
            </li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-primary font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-5 h-5 hover:text-primary cursor-pointer transition" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-primary/20 text-center text-sm">
        <p>&copy; 2024 NuBiotech. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;