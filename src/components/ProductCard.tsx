'use client';

import { motion } from 'framer-motion';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const formatPrice = (min: number, max: number) => {
    if (min === max) {
      return `Rp ${min.toLocaleString('id-ID')}`;
    }
    return `Rp ${min.toLocaleString('id-ID')} - ${max.toLocaleString('id-ID')}`;
  };

  const getPriceColor = (priceRange: string) => {
    switch (priceRange) {
      case 'budget': return 'text-green-400';
      case 'mid-range': return 'text-yellow-400';
      case 'premium': return 'text-pink-400';
      default: return 'text-gray-300';
    }
  };

  const getBadgeColor = (category: string) => {
    const colors = {
      'cleanser': 'bg-blue-500/20 text-blue-300 border-blue-400/30',
      'toner': 'bg-purple-500/20 text-purple-300 border-purple-400/30',
      'serum': 'bg-pink-500/20 text-pink-300 border-pink-400/30',
      'moisturizer': 'bg-green-500/20 text-green-300 border-green-400/30',
      'sunscreen': 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30',
      'treatment': 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30',
      'mask': 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500/20 text-gray-300 border-gray-400/30';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ duration: 0.3 }}
      className="backdrop-blur-xl bg-gradient-to-br from-pink-950/20 to-purple-950/20 border border-pink-300/20 rounded-2xl p-6 hover:border-pink-300/40 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getBadgeColor(product.category)}`}>
              {product.category.toUpperCase()}
            </span>
            {product.availability === 'limited' && (
              <span className="px-2 py-1 text-xs font-medium rounded-full bg-orange-500/20 text-orange-300 border border-orange-400/30">
                LIMITED
              </span>
            )}
          </div>
          <h3 className="font-bold text-lg text-gray-100 mb-1">{product.name}</h3>
          <p className="text-sm text-gray-400 mb-2">{product.brand}</p>
        </div>
        
        {/* Rating */}
        <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-lg">
          <span className="text-yellow-400">★</span>
          <span className="text-xs font-medium text-yellow-300">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>
      </div>

      {/* Price */}
      <div className="mb-4">
        <p className={`text-lg font-bold ${getPriceColor(product.priceRange)}`}>
          {formatPrice(product.price.min, product.price.max)}
        </p>
        <p className="text-xs text-gray-500 capitalize">{product.priceRange} range</p>
      </div>

      {/* Key Ingredients */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-300 mb-2">Key Ingredients:</p>
        <div className="flex flex-wrap gap-1">
          {product.keyIngredients.slice(0, 3).map((ingredient, idx) => (
            <span 
              key={idx}
              className="px-2 py-1 text-xs bg-gray-800/50 text-gray-300 rounded-lg border border-gray-600/30"
            >
              {ingredient}
            </span>
          ))}
          {product.keyIngredients.length > 3 && (
            <span className="px-2 py-1 text-xs text-gray-500">
              +{product.keyIngredients.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Benefits */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-300 mb-2">Benefits:</p>
        <ul className="space-y-1">
          {product.benefits.slice(0, 2).map((benefit, idx) => (
            <li key={idx} className="text-xs text-gray-400 flex items-center gap-2">
              <span className="w-1 h-1 bg-pink-400 rounded-full"></span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-400 mb-4 line-clamp-2">
        {product.description}
      </p>

      {/* Shop Links */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-400">Available at:</p>
        <div className="flex flex-wrap gap-2">
          {product.shopLinks.shopee && (
            <a
              href={product.shopLinks.shopee}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-xs bg-orange-500/20 text-orange-300 rounded-lg border border-orange-400/30 hover:bg-orange-500/30 transition-colors"
            >
              Shopee
            </a>
          )}
          {product.shopLinks.tokopedia && (
            <a
              href={product.shopLinks.tokopedia}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-xs bg-green-500/20 text-green-300 rounded-lg border border-green-400/30 hover:bg-green-500/30 transition-colors"
            >
              Tokopedia
            </a>
          )}
          {product.shopLinks.sociolla && (
            <a
              href={product.shopLinks.sociolla}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-xs bg-pink-500/20 text-pink-300 rounded-lg border border-pink-400/30 hover:bg-pink-500/30 transition-colors"
            >
              Sociolla
            </a>
          )}
          {product.shopLinks.blibli && (
            <a
              href={product.shopLinks.blibli}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-xs bg-blue-500/20 text-blue-300 rounded-lg border border-blue-400/30 hover:bg-blue-500/30 transition-colors"
            >
              Blibli
            </a>
          )}
        </div>
      </div>

      {/* Action Button */}
      {onSelect && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(product)}
          className="w-full mt-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all duration-200"
        >
          Get More Details
        </motion.button>
      )}
    </motion.div>
  );
}