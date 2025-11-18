import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';




const ServicesProductsSection = () => {
  const services = [
    { 
      icon: Sprout, 
      title: 'Biofertilizers', 
      desc: 'Eco-friendly alternatives to synthetic fertilizers that enhance soil health naturally.',
      color: 'from-primary/20 to-primary/5'
    },
    { 
      icon: Beaker, 
      title: 'Biopesticides', 
      desc: 'Natural solutions to protect crops from pests without harmful chemicals.',
      color: 'from-dark-accent/20 to-dark-accent/5'
    },
    { 
      icon: Leaf, 
      title: 'Biocompost', 
      desc: 'Organic compost enriched with beneficial microorganisms for optimal growth.',
      color: 'from-brown-accent/20 to-brown-accent/5'
    },
  ];

  const products = [
    { 
      icon: FlaskConical,
      title: 'Genomic Kits', 
      desc: 'Tailored for academic and industrial research in genomic sequencing and DNA/RNA extraction.',
      features: ['PCR Analysis', 'DNA Extraction', 'RNA Sequencing']
    },
    { 
      icon: Microscope,
      title: 'Mushroom Culture', 
      desc: 'High-quality mushroom spawn for sustainable and profitable cultivation.',
      features: ['Multiple Varieties', 'High Yield', 'Quality Assured']
    },
    { 
      icon: TestTube,
      title: 'Plant Tissue Culture', 
      desc: 'Disease-free plantlets for horticulture, orchids, and agricultural applications.',
      features: ['Disease-Free', 'Better Yield', 'Fast Growth']
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-accent mb-4">Our Services</h2>
          <p className="text-brown-accent text-lg">Sustainable solutions for modern agriculture</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`bg-gradient-to-br ${service.color} p-8 rounded-2xl border-2 border-transparent hover:border-primary transition-all shadow-lg`}
            >
              <service.icon className="w-16 h-16 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-dark-accent mb-3">{service.title}</h3>
              <p className="text-brown-accent">{service.desc}</p>
              <a href="#services" className="inline-flex items-center mt-4 text-primary font-semibold hover:gap-2 transition-all">
                Learn More <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-accent mb-4">Our Products</h2>
          <p className="text-brown-accent text-lg">Premium biotechnology products for research and agriculture</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-pale-green p-8 rounded-2xl border-2 border-primary/20 hover:border-primary transition-all shadow-lg hover:shadow-xl"
            >
              <product.icon className="w-14 h-14 text-primary mb-4" />
              <h3 className="text-2xl font-bold text-dark-accent mb-3">{product.title}</h3>
              <p className="text-brown-accent mb-4">{product.desc}</p>
              <ul className="space-y-2 mb-6">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-brown-accent">
                    <ChevronRight className="w-4 h-4 text-primary mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#products" className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all">
                View Details <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default ServicesProductsSection;