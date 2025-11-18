
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';



const TestimonialSection = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Farmer, Bihar",
      content: "NuBiotech's biofertilizers have transformed my farm. My crop yield increased by 40% in just one season!",
      rating: 5
    },
    {
      name: "Dr. Priya Sharma",
      role: "Research Scientist",
      content: "The genomic kits are top-notch. They've made our research work much more efficient and accurate.",
      rating: 5
    },
    {
      name: "Amit Patel",
      role: "Mushroom Cultivator",
      content: "Their mushroom spawn is excellent quality. I've successfully expanded my business thanks to NuBiotech.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 px-6 bg-dark-accent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">What Our Clients Say</h2>
          <p className="text-light-contrast text-lg">Real results from real people</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="bg-pale-green p-8 rounded-2xl shadow-lg"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-primary text-xl">★</span>
                ))}
              </div>
              <p className="text-brown-accent mb-6 italic">"{testimonial.content}"</p>
              <div>
                <h4 className="text-dark-accent font-bold">{testimonial.name}</h4>
                <p className="text-brown-accent text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;