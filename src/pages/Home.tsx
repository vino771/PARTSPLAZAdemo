import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Wrench, Zap, Car, Settings, Star } from 'lucide-react';
import ProductCard from '../components/Product/ProductCard';
import { Product } from '../types';

// Mock data - in real app, this would come from Firestore
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Engine Oil Filter',
    description: 'High-performance oil filter for superior engine protection',
    price: 24.99,
    category: 'Engine',
    partNumber: 'EOF-001',
    imageUrl: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'LED Headlight Bulbs',
    description: 'Ultra-bright LED headlight bulbs with extended lifespan',
    price: 89.99,
    category: 'Electrical',
    partNumber: 'LED-H7',
    imageUrl: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Brake Pad Set',
    description: 'Premium ceramic brake pads for optimal stopping power',
    price: 129.99,
    category: 'Brake System',
    partNumber: 'BP-CER-01',
    imageUrl: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    featured: true
  },
  {
    id: '4',
    name: 'Air Filter Element',
    description: 'High-flow air filter for improved engine performance',
    price: 34.99,
    category: 'Engine',
    partNumber: 'AF-HF-001',
    imageUrl: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=400',
    inStock: true,
    featured: false
  }
];

const categories = [
  { name: 'Engine', icon: Settings, color: 'bg-blue-100 text-blue-600', count: 145 },
  { name: 'Electrical', icon: Zap, color: 'bg-yellow-100 text-yellow-600', count: 89 },
  { name: 'Brake System', icon: Wrench, color: 'bg-red-100 text-red-600', count: 67 },
  { name: 'Accessories', icon: Car, color: 'bg-green-100 text-green-600', count: 234 }
];

const Home: React.FC = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    // In real app, fetch from Firestore
    setFeaturedProducts(mockProducts.filter(p => p.featured));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find the Perfect <span className="text-yellow-400">Spare Parts</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Quality parts for every vehicle, delivered to your door
            </p>
            <div className="max-w-md mx-auto">
              <Link
                to="/search"
                className="flex items-center bg-white text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Search className="h-5 w-5 mr-3" />
                <span>Start Shopping</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Shop by Category</h2>
            <p className="text-gray-600">Find exactly what you need for your vehicle</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Link
                  key={index}
                  to={`/search?category=${encodeURIComponent(category.name)}`}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 group"
                >
                  <div className={`${category.color} w-16 h-16 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-center">{category.count} items</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Featured Products</h2>
            <p className="text-gray-600">Hand-picked quality parts at the best prices</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/search"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <span>View All Products</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-green-600 fill-current" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Quality</h3>
              <p className="text-gray-600">All parts tested and verified for quality assurance</p>
            </div>
            
            <div className="p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Fast Shipping</h3>
              <p className="text-gray-600">Quick delivery to get your vehicle back on the road</p>
            </div>
            
            <div className="p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Expert Support</h3>
              <p className="text-gray-600">Professional assistance to find the right parts</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;