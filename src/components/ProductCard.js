'use client';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const { t } = useTranslation();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-gray-100">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {/* Wishlist Button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md transition-all duration-200 hover:bg-red-50"
        >
          <svg 
            className={`w-5 h-5 transition-colors duration-200 ${
              isWishlisted ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-500'
            }`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
            />
          </svg>
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
          {product.name}
        </h3>
        
        {/* Pricing */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-green-600">
            {product.newPrice} {t('riyal')}
          </span>
          <span className="text-sm text-gray-500 line-through">
            {product.oldPrice} {t('riyal')}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button className="w-full bg-green-600 text-white py-2 px-4 rounded-md font-medium transition-all duration-200 hover:bg-green-700 hover:shadow-lg transform hover:scale-105">
          {t('addToCart')}
        </button>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300 pointer-events-none" />
    </div>
  );
};

export default ProductCard; 