import React, { useState } from 'react';
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw, Award } from 'lucide-react';

const ProductInfo = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('50ml');
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = () => {
    // TODO: Connect to cart functionality when ready
    console.log('Added to cart:', { product: product.name, quantity, size: selectedSize });
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    // TODO: Connect to wishlist API when ready
  };

  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-purple-400/20 rounded-2xl p-8">
      {/* Brand and Category */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-purple-300 font-medium">{product.brand}</span>
        <span className="bg-purple-500/20 text-purple-200 px-3 py-1 rounded-full text-sm">{product.category}</span>
      </div>

      {/* Product Name */}
      <h1 className="text-3xl font-bold text-white mb-4">{product.name}</h1>

      {/* Rating */}
      <div className="flex items-center mb-6">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={18} 
              className={`${i < Math.floor(product.rating) ? 'text-gold-400 fill-current' : 'text-gray-400'}`}
            />
          ))}
        </div>
        <span className="text-white font-medium ml-2">{product.rating}</span>
        <span className="text-purple-300 ml-2">({product.reviewCount} reviews)</span>
      </div>

      {/* Price */}
      <div className="flex items-center mb-6">
        <span className="text-3xl font-bold text-white">${product.price}</span>
        {product.originalPrice && (
          <>
            <span className="text-purple-300 line-through ml-3">${product.originalPrice}</span>
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-sm ml-3">
              -{product.discount}%
            </span>
          </>
        )}
      </div>

      {/* Description */}
      <p className="text-purple-200 leading-relaxed mb-8">{product.description}</p>

      {/* Fragrance Notes */}
      <div className="mb-8">
        <h3 className="text-white font-semibold mb-4">Fragrance Notes</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <span className="text-gold-400 font-medium">Top Notes: </span>
            <span className="text-purple-200">{product.notes.top.join(', ')}</span>
          </div>
          <div>
            <span className="text-gold-400 font-medium">Heart Notes: </span>
            <span className="text-purple-200">{product.notes.heart.join(', ')}</span>
          </div>
          <div>
            <span className="text-gold-400 font-medium">Base Notes: </span>
            <span className="text-purple-200">{product.notes.base.join(', ')}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div>
          <span className="text-purple-300 text-sm">Longevity</span>
          <p className="text-white font-medium">{product.longevity}</p>
        </div>
        <div>
          <span className="text-purple-300 text-sm">Sillage</span>
          <p className="text-white font-medium">{product.sillage}</p>
        </div>
        <div>
          <span className="text-purple-300 text-sm">Best For</span>
          <p className="text-white font-medium">{product.occasion}</p>
        </div>
        <div>
          <span className="text-purple-300 text-sm">Size</span>
          <p className="text-white font-medium">{product.size}</p>
        </div>
      </div>

      {/* Size Selection */}
      <div className="mb-6">
        <h3 className="text-white font-semibold mb-3">Size</h3>
        <div className="flex space-x-3">
          {['30ml', '50ml', '100ml'].map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 rounded-lg border transition-all duration-200 ${
                selectedSize === size
                  ? 'bg-purple-500 border-purple-500 text-white'
                  : 'bg-white/10 border-purple-400/30 text-purple-200 hover:border-purple-400/60'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="mb-8">
        <h3 className="text-white font-semibold mb-3">Quantity</h3>
        <div className="flex items-center space-x-3">
          <button
            onClick={decrementQuantity}
            className="bg-white/10 hover:bg-white/20 border border-purple-400/30 w-10 h-10 rounded-lg flex items-center justify-center text-white transition-all duration-200"
          >
            -
          </button>
          <span className="text-white font-medium w-12 text-center">{quantity}</span>
          <button
            onClick={incrementQuantity}
            className="bg-white/10 hover:bg-white/20 border border-purple-400/30 w-10 h-10 rounded-lg flex items-center justify-center text-white transition-all duration-200"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-4 mb-8">
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2"
        >
          <ShoppingCart size={20} />
          <span>Add to Cart</span>
        </button>
        <button
          onClick={toggleWishlist}
          className={`p-3 rounded-xl border transition-all duration-200 ${
            isWishlisted
              ? 'bg-red-500 border-red-500 text-white'
              : 'bg-white/10 border-purple-400/30 text-white hover:border-purple-400/60'
          }`}
        >
          <Heart size={20} className={isWishlisted ? 'fill-current' : ''} />
        </button>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-2">
          <Truck size={16} className="text-purple-400" />
          <span className="text-purple-200 text-sm">Free Shipping</span>
        </div>
        <div className="flex items-center space-x-2">
          <Shield size={16} className="text-purple-400" />
          <span className="text-purple-200 text-sm">Authentic Products</span>
        </div>
        <div className="flex items-center space-x-2">
          <RotateCcw size={16} className="text-purple-400" />
          <span className="text-purple-200 text-sm">30-Day Returns</span>
        </div>
        <div className="flex items-center space-x-2">
          <Award size={16} className="text-purple-400" />
          <span className="text-purple-200 text-sm">Premium Quality</span>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;