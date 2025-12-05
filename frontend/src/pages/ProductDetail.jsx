import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductInfo from '../components/ProductInfo';
import Reviews from '../components/Reviews';
import ImageGallery from '../components/ImageGallery';
import SocialShare from '../components/SocialShare';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Connect to the backend API when ready.
    // const fetchProduct = async () => {
    //   try {
    //     const response = await fetch(`http://localhost:8000/api/product/${id}`);
    //     const data = await response.json();
    //     setProduct(data);
    //     setLoading(false);
    //   } catch (error) {
    //     console.error('Error fetching product:', error);
    //     setLoading(false);
    //   }
    // };
    // fetchProduct();

    // Using mock data for now
    setTimeout(() => {
      const mockProduct = {
        id: parseInt(id),
        name: 'Royal Amethyst',
        price: 129.99,
        originalPrice: 159.99,
        discount: 19,
        rating: 4.8,
        reviewCount: 247,
        description: 'A luxurious blend of lavender and bergamot that captures the essence of royalty. This sophisticated fragrance opens with fresh citrus notes, develops into a heart of lavender and jasmine, and settles into a warm base of sandalwood and amber.',
        longDescription: 'Royal Amethyst is an exquisite fragrance that embodies elegance and sophistication. Crafted by master perfumers using the finest ingredients sourced from around the world, this scent tells a story of luxury and refinement. The top notes of bergamot and lemon create an invigorating opening, while the heart reveals delicate lavender and jasmine petals. The base notes of sandalwood, amber, and white musk provide a lasting, memorable finish that lingers beautifully on the skin.',
        category: 'Floral',
        brand: 'LuxeScent',
        size: '50ml',
        inStock: true,
        images: [
          'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=600&fit=crop',
          'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=600&fit=crop',
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&h=600&fit=crop',
          'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600&h=600&fit=crop'
        ],
        ingredients: ['Bergamot', 'Lavender', 'Jasmine', 'Sandalwood', 'Amber', 'White Musk'],
        notes: {
          top: ['Bergamot', 'Lemon', 'Pink Pepper'],
          heart: ['Lavender', 'Jasmine', 'Rose Petals'],
          base: ['Sandalwood', 'Amber', 'White Musk']
        },
        longevity: '8-10 hours',
        sillage: 'Moderate to Strong',
        occasion: 'Evening, Special Events'
      };
      setProduct(mockProduct);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto"></div>
          <p className="text-white mt-4 text-center">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Product Not Found</h1>
          <p className="text-purple-200">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-purple-400/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gold-400/20 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Product Gallery and Info Section */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Image Gallery */}
            <div>
              <ImageGallery images={product.images} productName={product.name} />
            </div>

            {/* Product Info */}
            <div>
              <ProductInfo product={product} />
            </div>
          </div>

          {/* Social Share */}
          <div className="mb-16">
            <SocialShare product={product} />
          </div>

          {/* Reviews Section */}
          <div>
            <Reviews productId={product.id} rating={product.rating} reviewCount={product.reviewCount} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;