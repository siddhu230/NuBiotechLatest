import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';


const AboutSection = () => {
  return (
    <section id="about-preview" className="py-20 px-6 bg-pale-green">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark-accent mb-6">
              About <span className="text-primary">NuBiotech</span>
            </h2>
            <p className="text-brown-accent text-lg mb-4">
              We are a team of passionate scientists and innovators dedicated to revolutionizing agriculture through cutting-edge biotechnology solutions.
            </p>
            <p className="text-brown-accent mb-6">
              Founded with a vision to make sustainable farming accessible to all, NuBiotech combines traditional wisdom with modern science to create products that benefit both farmers and the environment.
            </p>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-6 py-3 bg-primary text-dark-accent font-semibold rounded-full hover:bg-primary/90 transition"
            >
              Learn More About Us <ChevronRight className="w-5 h-5 ml-2" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { icon: Users, label: "Expert Team", value: "50+" },
              { icon: Award, label: "Awards Won", value: "15+" },
              { icon: Target, label: "Projects", value: "200+" },
              { icon: Leaf, label: "Happy Clients", value: "1000+" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition"
              >
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-dark-accent mb-1">{stat.value}</div>
                <div className="text-sm text-brown-accent">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;