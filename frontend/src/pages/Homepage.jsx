import React from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const Homepage = () => {
  // TODO: Connect to the backend API when ready.
  // const fetchProducts = async () => {
  //   try {
  //     const response = await fetch('http://localhost:8000/api/products');
  //     const data = await response.json();
  //     setProducts(data);
  //   } catch (error) {
  //     console.error('Error fetching products:', error);
  //   }
  // };

  // Using mock data for now
  const mockProducts = [
    {
      id: 1,
      name: 'Royal Amethyst',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
      description: 'A luxurious blend of lavender and bergamot',
      isNew: true
    },
    {
      id: 2,
      name: 'Golden Orchid',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=400&fit=crop',
      description: 'Exotic floral notes with hints of vanilla',
      isNew: true
    },
    {
      id: 3,
      name: 'Midnight Velvet',
      price: 159.99,
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=400&fit=crop',
      description: 'Deep and mysterious with sandalwood base',
      isNew: false
    },
    {
      id: 4,
      name: 'Aurora Mist',
      price: 119.99,
      image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=400&h=400&fit=crop',
      description: 'Fresh citrus with ocean breeze undertones',
      isNew: true
    },
    {
      id: 5,
      name: 'Empress Rose',
      price: 139.99,
      image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=400&fit=crop',
      description: 'Classic rose with modern sophistication',
      isNew: false
    },
    {
      id: 6,
      name: 'Crystal Noir',
      price: 179.99,
      image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=400&h=400&fit=crop',
      description: 'Bold and elegant with amber finish',
      isNew: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      <Navbar />
      <main>
        <Banner />
        
        {/* Featured Products Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">New Arrivals</h2>
              <p className="text-purple-200 text-lg max-w-2xl mx-auto">
                Discover our latest collection of premium fragrances, crafted with the finest ingredients
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mockProducts.map((product) => (
                <ProductCard 
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;