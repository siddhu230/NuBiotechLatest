import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';
const Product = () => {
  const products = [
    {
      icon: FlaskConical,
      title: 'Genomic Kits',
      description: 'Comprehensive genomic research solutions tailored for both academic and industrial applications.',
      features: [
        'Genomic sequencing tools',
        'PCR analysis kits',
        'DNA/RNA extraction systems',
        'High accuracy and reliability',
        'Complete documentation'
      ],
      applications: ['Research Labs', 'Universities', 'Biotech Companies']
    },
    {
      icon: Microscope,
      title: 'Mushroom Culture',
      description: 'Premium quality mushroom spawn for sustainable and profitable cultivation.',
      features: [
        'Multiple mushroom varieties',
        'High colonization rate',
        'Contamination-free spawn',
        'Expert cultivation support',
        'Consistent quality'
      ],
      applications: ['Commercial Farming', 'Home Cultivation', 'Agricultural Business']
    },
    {
      icon: TestTube,
      title: 'Plant Tissue Culture',
      description: 'Specialized tissue culture services for horticulture, orchids, and agricultural plants.',
      features: [
        'Disease-free plantlets',
        'Rapid multiplication',
        'Genetic uniformity',
        'Better survival rate',
        'Year-round availability'
      ],
      applications: ['Orchid Cultivation', 'Horticulture', 'Commercial Agriculture']
    }
  ];

  return (
    <div id="products" className="min-h-screen bg-white pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-dark-accent mb-6">Our Products</h1>
          <p className="text-xl text-brown-accent max-w-3xl mx-auto">
            Premium biotechnology products designed for excellence in research and agriculture
          </p>
        </motion.div>

        <div className="space-y-12">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-pale-green rounded-3xl p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all"
            >
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <div className="flex items-center mb-6">
                    <product.icon className="w-16 h-16 text-primary mr-4" />
                    <h2 className="text-3xl font-bold text-dark-accent">{product.title}</h2>
                  </div>
                  <p className="text-brown-accent text-lg mb-6">{product.description}</p>
                  
                  <h3 className="text-xl font-bold text-dark-accent mb-4">Key Features:</h3>
                  <ul className="space-y-3 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <ChevronRight className="w-5 h-5 text-primary mr-2 mt-1 flex-shrink-0" />
                        <span className="text-brown-accent">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-8 rounded-2xl">
                  <h3 className="text-xl font-bold text-dark-accent mb-4">Applications:</h3>
                  <div className="space-y-3 mb-6">
                    {product.applications.map((app, idx) => (
                      <div key={idx} className="flex items-center bg-light-contrast px-4 py-3 rounded-lg">
                        <Leaf className="w-5 h-5 text-primary mr-3" />
                        <span className="text-brown-accent font-medium">{app}</span>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full px-6 py-4 bg-primary text-dark-accent font-bold rounded-xl hover:bg-primary/90 transition"
                  >
                    Request Quote
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

 export default Product;