import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';
import { Link } from 'react-router-dom';


const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      title: "The Future of Sustainable Agriculture",
      excerpt: "Discover how biotechnology is revolutionizing farming practices for a greener tomorrow.",
      date: "Nov 15, 2024",
      image: "🌱",
      category: "Agriculture"
    },
    {
      id: 2,
      title: "Breakthrough in Plant Tissue Culture",
      excerpt: "Our latest research shows promising results in orchid cultivation techniques.",
      date: "Nov 10, 2024",
      image: "🔬",
      category: "Research"
    },
    {
      id: 3,
      title: "Biofertilizers: A Game Changer",
      excerpt: "Learn how our eco-friendly fertilizers are improving crop yields across India.",
      date: "Nov 5, 2024",
      image: "🌾",
      category: "Products"
    },
    {
      id: 4,
      title: "Mushroom Cultivation Made Easy",
      excerpt: "Step-by-step guide to starting your own profitable mushroom farm.",
      date: "Oct 28, 2024",
      image: "🍄",
      category: "Guide"
    }
  ];

  return (
    <section id="blog-preview" className="py-20 px-6 bg-light-contrast">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-accent mb-4">Latest from Our Blog</h2>
          <p className="text-brown-accent text-lg">Stay updated with the latest in biotechnology</p>
        </motion.div>

        <div className="overflow-x-auto pb-4 pt-6 -mx-6 px-6">
          <div className="flex space-x-6 w-max">
            {blogs.map((blog, i) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden leaf-hover shadow-lg hover:shadow-2xl transition-all w-80 flex-shrink-0 cursor-pointer"
              >
                <div className="h-48 bg-gradient-to-br from-primary/20 to-dark-accent/20 flex items-center justify-center text-6xl">
                  {blog.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {blog.category}
                    </span>
                    <span className="text-xs text-brown-accent">{blog.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-dark-accent mb-2">{blog.title}</h3>
                  <p className="text-brown-accent text-sm mb-4">{blog.excerpt}</p>
                  <Link to="/blog" className="text-primary font-semibold flex items-center hover:gap-2 transition-all">
                    Read More <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <motion.div
            
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-6 py-3 bg-primary text-dark-accent font-semibold rounded-full hover:bg-primary/90 transition"
          >
            <Link to="/blog">View All Posts</Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

 export default BlogSection;