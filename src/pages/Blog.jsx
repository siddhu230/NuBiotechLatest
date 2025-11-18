import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Leaf, Beaker, Sprout, Users, Award, Target, FlaskConical, Microscope, TestTube } from 'lucide-react';

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Sustainable Agriculture",
      excerpt: "Discover how biotechnology is revolutionizing farming practices for a greener tomorrow. Explore the latest innovations in sustainable agriculture.",
      date: "Nov 15, 2024",
      author: "Dr. Rajesh Sharma",
      category: "Agriculture",
      image: "🌱",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Breakthrough in Plant Tissue Culture",
      excerpt: "Our latest research shows promising results in orchid cultivation techniques. Learn about the cutting-edge methods we're developing.",
      date: "Nov 10, 2024",
      author: "Dr. Priya Gupta",
      category: "Research",
      image: "🔬",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Biofertilizers: A Game Changer",
      excerpt: "Learn how our eco-friendly fertilizers are improving crop yields across India. Real results from real farmers.",
      date: "Nov 5, 2024",
      author: "Amit Kumar",
      category: "Products",
      image: "🌾",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Mushroom Cultivation Made Easy",
      excerpt: "Step-by-step guide to starting your own profitable mushroom farm. Everything you need to know to get started.",
      date: "Oct 28, 2024",
      author: "Neha Patel",
      category: "Guide",
      image: "🍄",
      readTime: "10 min read"
    },
    {
      id: 5,
      title: "The Science Behind Biopesticides",
      excerpt: "Understanding how natural pest control works at the molecular level. Dive deep into the biology.",
      date: "Oct 20, 2024",
      author: "Dr. Vikram Singh",
      category: "Science",
      image: "🧪",
      readTime: "8 min read"
    },
    {
      id: 6,
      title: "Success Stories: Farmer Testimonials",
      excerpt: "Real experiences from farmers who transformed their yields with NuBiotech products. Inspiring stories of growth.",
      date: "Oct 15, 2024",
      author: "Marketing Team",
      category: "Success Stories",
      image: "🎯",
      readTime: "4 min read"
    }
  ];

  return (
    <div id="blog" className="min-h-screen bg-white pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-dark-accent mb-6">Our Blog</h1>
          <p className="text-xl text-brown-accent max-w-3xl mx-auto">
            Insights, research, and stories from the world of biotechnology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-pale-green rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="h-48 bg-gradient-to-br from-primary/20 to-dark-accent/20 flex items-center justify-center text-6xl">
                {post.image}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-brown-accent">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-dark-accent mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-brown-accent text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-brown-accent border-t border-primary/20 pt-4">
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                </div>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="mt-4 text-primary font-semibold flex items-center hover:gap-2 transition-all"
                >
                  Read More <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
 export default Blog;