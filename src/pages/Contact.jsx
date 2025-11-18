import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';

const Contact = () => {
  return (
    <div id="contact" className="min-h-screen bg-pale-green pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-dark-accent mb-6">Contact Us</h1>
          <p className="text-xl text-brown-accent">We'd love to hear from you</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-dark-accent mb-6">Get In Touch</h2>
            <div className="space-y-6">
              {[
                { icon: Mail, label: "Email", value: "info@nubiotech.com" },
                { icon: Phone, label: "Phone", value: "+91 123 456 7890" },
                { icon: MapPin, label: "Address", value: "Patna, Bihar, India" }
              ].map((item, i) => (
                <div key={i} className="flex items-start bg-white p-6 rounded-xl shadow-md">
                  <item.icon className="w-6 h-6 text-primary mr-4 mt-1" />
                  <div>
                    <h3 className="font-bold text-dark-accent mb-1">{item.label}</h3>
                    <p className="text-brown-accent">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="font-bold text-dark-accent mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.2, y: -3 }}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer"
                  >
                    <Icon className="w-6 h-6 text-primary" />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-8 rounded-2xl shadow-xl"
          >
            <h2 className="text-2xl font-bold text-dark-accent mb-6">Send us a message</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-dark-accent font-medium mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border-2 border-light-contrast rounded-lg focus:border-primary focus:outline-none transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-dark-accent font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border-2 border-light-contrast rounded-lg focus:border-primary focus:outline-none transition"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-dark-accent font-medium mb-2">Message</label>
                <textarea
                  rows="5"
                  className="w-full px-4 py-3 border-2 border-light-contrast rounded-lg focus:border-primary focus:outline-none transition resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-4 bg-primary text-dark-accent font-bold rounded-xl hover:bg-primary/90 transition shadow-lg"
              >
                Send Message
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

 export default Contact;