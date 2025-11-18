import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark-accent"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 mx-auto mb-6 relative"
        >
          <Leaf className="w-24 h-24 text-primary" />
        </motion.div>
        <motion.h1
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-4xl font-bold text-primary"
        >
          NuBiotech
        </motion.h1>
        <p className="text-light-contrast mt-2">Nerds United for Revolution</p>
      </div>
    </motion.div>
  );
};
 export default Loader; 