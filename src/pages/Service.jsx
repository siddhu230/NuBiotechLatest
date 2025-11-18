import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';
const Services = () => {
  const services = [
    {
      icon: Sprout,
      title: 'Biofertilizers',
      tagline: 'Nature\'s way to nourish your crops',
      description: 'Our biofertilizers are eco-friendly alternatives to synthetic fertilizers, enriched with beneficial microorganisms that enhance soil health and boost crop productivity naturally.',
      benefits: [
        'Improves soil structure and fertility',
        'Reduces chemical fertilizer dependency',
        'Enhances nutrient uptake',
        'Environmentally sustainable',
        'Cost-effective solution',
        'Increases crop yield by 20-30%'
      ],
      types: ['Nitrogen-fixing biofertilizers', 'Phosphate-solubilizing biofertilizers', 'Potash-mobilizing biofertilizers']
    },
    {
      icon: Beaker,
      title: 'Biopesticides',
      tagline: 'Protect crops naturally',
      description: 'Our biopesticides offer natural and effective solutions to protect crops from pests and diseases without harming beneficial insects or contaminating the environment.',
      benefits: [
        'Safe for humans and animals',
        'No harmful residues',
        'Targets specific pests',
        'No pest resistance development',
        'Protects beneficial insects',
        'Suitable for organic farming'
      ],
      types: ['Microbial biopesticides', 'Plant-based biopesticides', 'Biochemical pesticides']
    },
    {
      icon: Leaf,
      title: 'Biocompost',
      tagline: 'Rich organic matter for soil health',
      description: 'Premium quality biocompost produced through controlled decomposition of organic matter, enriched with beneficial microorganisms for optimal plant growth and soil conditioning.',
      benefits: [
        'Improves water retention',
        'Enhances soil aeration',
        'Provides slow-release nutrients',
        'Suppresses plant diseases',
        'Reduces soil erosion',
        'Promotes root development'
      ],
      types: ['Vermicompost', 'Enriched compost', 'Specialty compost blends']
    }
  ];

  return (
    <div id="services" className="min-h-screen bg-pale-green pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-dark-accent mb-6">Our Services</h1>
          <p className="text-xl text-brown-accent max-w-3xl mx-auto">
            Comprehensive biotechnology solutions for sustainable agriculture
          </p>
        </motion.div>

        <div className="space-y-16">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-xl"
            >
              <div className="flex items-center mb-6">
                <div className="bg-primary/20 p-4 rounded-2xl mr-6">
                  <service.icon className="w-12 h-12 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-dark-accent">{service.title}</h2>
                  <p className="text-primary font-medium italic">{service.tagline}</p>
                </div>
              </div>

              <p className="text-brown-accent text-lg mb-8">{service.description}</p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-dark-accent mb-4">Benefits:</h3>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start">
                        <ChevronRight className="w-5 h-5 text-primary mr-2 mt-1 flex-shrink-0" />
                        <span className="text-brown-accent">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark-accent mb-4">Available Types:</h3>
                  <div className="space-y-3">
                    {service.types.map((type, idx) => (
                      <div key={idx} className="bg-light-contrast px-4 py-3 rounded-lg">
                        <span className="text-brown-accent font-medium">{type}</span>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full mt-6 px-6 py-4 bg-primary text-dark-accent font-bold rounded-xl hover:bg-primary/90 transition"
                  >
                    Get Started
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

 export default Services;