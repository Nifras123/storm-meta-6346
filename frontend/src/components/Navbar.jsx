import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, User, Search } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-black/30 backdrop-blur-md border-b border-purple-400/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-purple-400 to-gold-400 p-2 rounded-lg">
              <div className="w-6 h-6 bg-white/20 rounded backdrop-blur-sm"></div>
            </div>
            <span className="text-xl font-bold text-white">LuxeScent</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-white hover:text-purple-300 transition-colors duration-200 font-medium">
              Home
            </Link>
            <Link to="/products" className="text-white hover:text-purple-300 transition-colors duration-200 font-medium">
              Products
            </Link>
            <Link to="/collections" className="text-white hover:text-purple-300 transition-colors duration-200 font-medium">
              Collections
            </Link>
            <Link to="/about" className="text-white hover:text-purple-300 transition-colors duration-200 font-medium">
              About
            </Link>
            <Link to="/contact" className="text-white hover:text-purple-300 transition-colors duration-200 font-medium">
              Contact
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-white hover:text-purple-300 transition-colors duration-200">
              <Search size={20} />
            </button>
            <button className="text-white hover:text-purple-300 transition-colors duration-200">
              <User size={20} />
            </button>
            <button className="text-white hover:text-purple-300 transition-colors duration-200 relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-gold-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                2
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white hover:text-purple-300 transition-colors duration-200"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-purple-400/20">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="text-white hover:text-purple-300 transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/products" 
                className="text-white hover:text-purple-300 transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </Link>
              <Link 
                to="/collections" 
                className="text-white hover:text-purple-300 transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Collections
              </Link>
              <Link 
                to="/about" 
                className="text-white hover:text-purple-300 transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/contact" 
                className="text-white hover:text-purple-300 transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              
              <div className="flex items-center space-x-6 pt-4 border-t border-purple-400/20">
                <button className="text-white hover:text-purple-300 transition-colors duration-200">
                  <Search size={20} />
                </button>
                <button className="text-white hover:text-purple-300 transition-colors duration-200">
                  <User size={20} />
                </button>
                <button className="text-white hover:text-purple-300 transition-colors duration-200 relative">
                  <ShoppingBag size={20} />
                  <span className="absolute -top-2 -right-2 bg-gold-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    2
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;