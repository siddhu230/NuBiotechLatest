
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';

const PartnersSection = () => {
  const partners = [
    'BioTech Innovations', 
    'AgriGrow Solutions', 
    'GreenLab Research', 
    'NatureFarm Co.', 
    'EcoSolutions Ltd.', 
    'PlantGen Industries',
    'BioScience Corp.',
    'Agro Ventures'
  ];

  return (
    <section className="py-16 bg-light-contrast overflow-hidden">
      <div className="max-w-6xl mx-auto mb-8 text-center px-6">
        <h3 className="text-3xl md:text-4xl font-bold text-dark-accent mb-2">Our Trusted Partners</h3>
        <p className="text-brown-accent">Collaborating for a sustainable future</p>
      </div>
      
      <div className="relative">
        <motion.div
          animate={{ x: [0, -2400] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex space-x-12"
        >
          {[...partners, ...partners, ...partners].map((partner, i) => (
            <div 
              key={i} 
              className="flex-shrink-0 leaf-hover w-64 h-32 bg-white rounded-xl flex items-center justify-center shadow-md hover:shadow-xl transition-shadow border-2 border-transparent hover:border-primary"
            >
              <span className="text-xl font-bold text-dark-accent px-4 text-center">{partner}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;