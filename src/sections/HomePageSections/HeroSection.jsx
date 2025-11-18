import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';
import { Link } from 'react-router-dom';


const HeroSection = () => {
    return (
        <section id="home" className="relative h-screen overflow-hidden">
            {/* Video Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-dark-accent/95 via-dark-accent/80 to-dark-accent/60 z-10" />
            <div className="absolute inset-0 bg-dark-accent">
                {/* Placeholder for video - you would add your video element here */}
                <div className="w-full h-full">
                    <video
                        className="w-full h-full object-cover"
                        src="/videos/NuBiotechWebsiteBG.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                </div>
                <div className="w-full h-full bg-gradient-to-br from-dark-accent to-brown-accent opacity-50"></div>
            </div>

            <div className="relative z-20 h-full flex flex-col">
                {/* Top Bar with Logo and Menu */}
                <div className="flex justify-between items-start p-6">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center space-x-3 bg-dark-accent/50  px-4 py-2 rounded-xl"
                    >
                        {/* <Leaf className="w-12 h-12 text-primary" />
                        <div>
                            <h1 className="text-2xl font-bold text-primary">NuBiotech</h1>
                            <p className="text-xs text-light-contrast italic">Nerds United for Revolution</p>
                        </div> */}
                        <img src="/logo/Logo.png"
                            className='w-49 h-20'
                        />
                    </motion.div>


                </div>

                {/* Hero Content */}
                <div className="flex-1 flex items-center justify-center px-6">

                    <motion.button
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.9 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="
      absolute bottom-14 
      px-8 py-4 bg-primary text-dark-accent font-semibold rounded-full 
      hover:bg-primary/90 transition shadow-lg hover:shadow-primary/50
    "
                    >
                        <Link to="/service">
                            Explore Our Solutions
                        </Link>
                    </motion.button>
                </div>
            </div>
        </section>
    );
};
export default HeroSection;