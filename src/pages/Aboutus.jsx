import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';


const Aboutus = () => {
  return (
    <div id="about" className="min-h-screen bg-pale-green pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-dark-accent mb-6">
            About <span className="text-primary">NuBiotech</span>
          </h1>
          <p className="text-xl text-brown-accent max-w-3xl mx-auto">
            Nerds United for Revolution - Pioneering sustainable biotechnology solutions since our inception
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h2 className="text-3xl font-bold text-dark-accent mb-4">Our Mission</h2>
            <p className="text-brown-accent leading-relaxed">
              To revolutionize agriculture and research through innovative biotechnology solutions that are sustainable, accessible, and effective. We strive to empower farmers and researchers with cutting-edge products that enhance productivity while protecting our environment.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h2 className="text-3xl font-bold text-dark-accent mb-4">Our Vision</h2>
            <p className="text-brown-accent leading-relaxed">
              To be India's leading biotechnology company, recognized globally for our commitment to sustainability, innovation, and excellence. We envision a future where biotechnology creates harmony between agricultural productivity and environmental conservation.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-dark-accent text-light-contrast p-12 rounded-2xl shadow-xl"
        >
          <h2 className="text-3xl font-bold text-primary mb-6 text-center">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Innovation", desc: "Constantly pushing boundaries in biotechnology" },
              { title: "Sustainability", desc: "Protecting our planet for future generations" },
              { title: "Excellence", desc: "Delivering the highest quality in everything we do" }
            ].map((value, i) => (
              <div key={i} className="text-center">
                <h3 className="text-xl font-bold text-primary mb-2">{value.title}</h3>
                <p className="text-light-contrast">{value.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

 export default Aboutus;