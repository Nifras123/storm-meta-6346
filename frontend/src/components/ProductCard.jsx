import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    // TODO: Connect to cart functionality when ready
    console.log('Added to cart:', product.name);
  };

  const toggleWishlist = (e) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
    // TODO: Connect to wishlist API when ready
  };

  return (
    <div 
      className="group relative bg-white/10 backdrop-blur-md border border-purple-400/20 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-white/15 hover:border-purple-400/40 hover:transform hover:scale-105 hover:shadow-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* New Badge */}
      {product.isNew && (
        <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-gold-400 to-gold-500 text-black text-xs font-bold px-3 py-1 rounded-full">
          NEW
        </div>
      )}

      {/* Wishlist Button */}
      <button
        onClick={toggleWishlist}
        className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm hover:bg-white/30 p-2 rounded-full transition-all duration-200"
      >
        <Heart 
          size={16} 
          className={`${isWishlisted ? 'text-red-400 fill-current' : 'text-white'} transition-colors duration-200`}
        />
      </button>

      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex space-x-3">
            <Link 
              to={`/product/${product.id}`}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 p-3 rounded-full transition-all duration-200 transform hover:scale-110"
            >
              <Eye size={20} className="text-white" />
            </Link>
            <button
              onClick={handleAddToCart}
              className="bg-purple-500 hover:bg-purple-600 p-3 rounded-full transition-all duration-200 transform hover:scale-110"
            >
              <ShoppingCart size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        {/* Rating */}
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={14} 
              className={`${i < 4 ? 'text-gold-400 fill-current' : 'text-gray-400'}`}
            />
          ))}
          <span className="text-purple-200 text-sm ml-2">(4.8)</span>
        </div>

        {/* Product Name */}
        <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors duration-200">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-purple-200 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-white">
              ${product.price}
            </span>
            <span className="text-purple-300 text-sm">Free shipping</span>
          </div>
          
          <Link 
            to={`/product/${product.id}`}
            className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium px-6 py-2 rounded-lg transition-all duration-200 transform hover:scale-105"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;