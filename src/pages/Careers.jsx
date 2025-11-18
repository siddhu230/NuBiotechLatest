import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';

const Careers = () => {
  const positions = [
    {
      title: "Biotechnology Research Scientist",
      department: "R&D",
      location: "Patna, Bihar",
      type: "Full-time",
      description: "Lead research projects in developing innovative biofertilizer formulations."
    },
    {
      title: "Quality Control Manager",
      department: "Quality Assurance",
      location: "Patna, Bihar",
      type: "Full-time",
      description: "Ensure product quality and compliance with industry standards."
    },
    {
      title: "Agricultural Field Officer",
      department: "Operations",
      location: "Multiple Locations",
      type: "Full-time",
      description: "Provide on-ground support to farmers and monitor product performance."
    },
    {
      title: "Lab Technician",
      department: "Laboratory",
      location: "Patna, Bihar",
      type: "Full-time",
      description: "Assist in laboratory operations and sample analysis."
    }
  ];

  return (
    <div id="careers" className="min-h-screen bg-white pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-dark-accent mb-6">Join Our Team</h1>
          <p className="text-xl text-brown-accent max-w-3xl mx-auto">
            Be part of the revolution in sustainable biotechnology
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-pale-green p-8 md:p-12 rounded-3xl mb-12"
        >
          <h2 className="text-3xl font-bold text-dark-accent mb-6 text-center">Why Work With Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Great Team", desc: "Work with passionate scientists and innovators" },
              { icon: Award, title: "Growth", desc: "Continuous learning and career advancement" },
              { icon: Leaf, title: "Impact", desc: "Make a real difference in sustainable agriculture" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-dark-accent mb-2">{item.title}</h3>
                <p className="text-brown-accent">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <h2 className="text-3xl font-bold text-dark-accent mb-8">Open Positions</h2>
        <div className="space-y-6">
          {positions.map((position, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-light-contrast p-6 rounded-2xl hover:shadow-lg transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-dark-accent mb-2">{position.title}</h3>
                  <p className="text-brown-accent mb-2">{position.description}</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="text-sm bg-primary/20 text-dark-accent px-3 py-1 rounded-full">
                      {position.department}
                    </span>
                    <span className="text-sm bg-primary/20 text-dark-accent px-3 py-1 rounded-full">
                      {position.location}
                    </span>
                    <span className="text-sm bg-primary/20 text-dark-accent px-3 py-1 rounded-full">
                      {position.type}
                    </span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-primary text-dark-accent font-semibold rounded-xl hover:bg-primary/90 transition whitespace-nowrap"
                >
                  Apply Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

 export default Careers;