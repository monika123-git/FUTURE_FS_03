import { motion } from 'framer-motion';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function MenuCard({ item, index = 0 }) {
  const { dispatch } = useCart();

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: item });
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="card group flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-coffee-900 flex items-center justify-center">
            <span className="text-6xl">☕</span>
          </div>
        )}
        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-espresso/80 backdrop-blur-sm text-coffee-300 text-xs px-3 py-1 rounded-full border border-coffee-700">
          {item.category}
        </span>
        {/* Featured badge */}
        {item.isFeatured && (
          <span className="absolute top-3 right-3 bg-coffee-500/90 text-cream text-xs px-3 py-1 rounded-full flex items-center gap-1">
            <Star size={10} fill="currentColor" /> Featured
          </span>
        )}
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-all duration-300" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-cream text-lg mb-1">{item.name}</h3>
        <p className="text-coffee-500 text-sm leading-relaxed flex-1 mb-4">{item.description}</p>

        {/* Tags */}
        {item.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {item.tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-xs text-coffee-600 bg-coffee-900/80 px-2 py-0.5 rounded-full border border-coffee-800">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="font-display text-2xl text-coffee-300">₹{item.price}</span>
          <button
            onClick={addToCart}
            disabled={!item.isAvailable}
            className="flex items-center gap-2 bg-coffee-800 hover:bg-coffee-600 disabled:opacity-40 text-cream text-sm px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-coffee-900/60 active:scale-95"
          >
            <ShoppingCart size={14} />
            {item.isAvailable ? 'Add' : 'Unavailable'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
