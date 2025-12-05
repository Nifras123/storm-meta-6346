import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black/40 backdrop-blur-md border-t border-purple-400/20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-purple-400 to-gold-400 p-2 rounded-lg">
                <div className="w-6 h-6 bg-white/20 rounded backdrop-blur-sm"></div>
              </div>
              <span className="text-2xl font-bold text-white">LuxeScent</span>
            </div>
            <p className="text-purple-200 leading-relaxed">
              Discover the art of fine fragrance with our carefully curated collection of premium perfumes from around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all duration-200">
                <Facebook size={20} className="text-white" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all duration-200">
                <Twitter size={20} className="text-white" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all duration-200">
                <Instagram size={20} className="text-white" />
              </a>
              <a href="#" className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-all duration-200">
                <Youtube size={20} className="text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <div className="space-y-4">
              <Link to="/" className="block text-purple-200 hover:text-white transition-colors duration-200">
                Home
              </Link>
              <Link to="/products" className="block text-purple-200 hover:text-white transition-colors duration-200">
                Products
              </Link>
              <Link to="/collections" className="block text-purple-200 hover:text-white transition-colors duration-200">
                Collections
              </Link>
              <Link to="/about" className="block text-purple-200 hover:text-white transition-colors duration-200">
                About Us
              </Link>
              <Link to="/contact" className="block text-purple-200 hover:text-white transition-colors duration-200">
                Contact
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Customer Service</h3>
            <div className="space-y-4">
              <Link to="/shipping" className="block text-purple-200 hover:text-white transition-colors duration-200">
                Shipping Info
              </Link>
              <Link to="/returns" className="block text-purple-200 hover:text-white transition-colors duration-200">
                Returns
              </Link>
              <Link to="/faq" className="block text-purple-200 hover:text-white transition-colors duration-200">
                FAQ
              </Link>
              <Link to="/size-guide" className="block text-purple-200 hover:text-white transition-colors duration-200">
                Size Guide
              </Link>
              <Link to="/support" className="block text-purple-200 hover:text-white transition-colors duration-200">
                Support
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-purple-400" />
                <span className="text-purple-200">123 Fragrance St, Perfume City, PC 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-purple-400" />
                <span className="text-purple-200">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-purple-400" />
                <span className="text-purple-200">info@luxescent.com</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="text-white font-medium mb-4">Stay Updated</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 bg-white/10 border border-purple-400/20 rounded-l-lg px-4 py-2 text-white placeholder-purple-300 focus:outline-none focus:border-purple-400"
                />
                <button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-6 py-2 rounded-r-lg transition-all duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-400/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-purple-200 text-sm">
              © 2024 LuxeScent. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-purple-200 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-purple-200 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-purple-200 hover:text-white text-sm transition-colors duration-200">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;