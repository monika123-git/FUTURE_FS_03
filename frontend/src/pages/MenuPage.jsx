import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import axios from 'axios';
import MenuCard from '../components/MenuCard';

const CATEGORIES = ['All', 'Coffee', 'Beverages', 'Food', 'Desserts'];

export default function MenuPage() {
  const [items,    setItems]    = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [category, setCategory] = useState('All');
  const [search,   setSearch]   = useState('');

  useEffect(() => {
    axios.get('/api/menu')
      .then(r => { setItems(r.data.data); setFiltered(r.data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Filter logic
  useEffect(() => {
    let result = [...items];
    if (category !== 'All') result = result.filter(i => i.category === category);
    if (search.trim()) result = result.filter(i =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.description.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [category, search, items]);

  return (
    <div className="min-h-screen pt-24">

      {/* ── Hero Banner ─────────────────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1400&q=80" alt="Menu" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-espresso/85" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center px-6"
        >
          <p className="font-accent text-coffee-300 text-2xl mb-3">What We Brew</p>
          <h1 className="font-display text-6xl text-cream mb-4">Our Menu</h1>
          <p className="text-cream/60 max-w-lg mx-auto">
            From single-origin espresso to hearty bistro plates — crafted fresh, served with care.
          </p>
        </motion.div>
      </section>

      {/* ── Search + Filters ────────────────────────────────────────────── */}
      <div className="sticky top-16 z-30 bg-espresso/95 backdrop-blur-md border-b border-coffee-900 py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row gap-4 items-center">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-coffee-600" />
            <input
              type="text"
              placeholder="Search menu..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-9 pr-8 py-2.5 text-sm"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-coffee-600 hover:text-cream">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category pills */}
          <div className="flex gap-2 flex-wrap justify-center">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-body font-bold transition-all duration-200 ${
                  category === cat
                    ? 'bg-coffee-500 text-cream shadow-lg shadow-coffee-900/50'
                    : 'bg-coffee-900/60 text-coffee-400 hover:bg-coffee-800 border border-coffee-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Menu Grid ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array(8).fill(0).map((_, i) => (
              <div key={i} className="card h-72 animate-pulse bg-coffee-900/40" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
            <p className="text-6xl mb-4">☕</p>
            <p className="font-display text-2xl text-cream mb-2">Nothing found</p>
            <p className="text-coffee-500">Try a different search or category</p>
            <button onClick={() => { setSearch(''); setCategory('All'); }} className="btn-outline mt-6">
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <>
            {/* Group by category when showing all */}
            {category === 'All' ? (
              CATEGORIES.slice(1).map(cat => {
                const catItems = filtered.filter(i => i.category === cat);
                if (!catItems.length) return null;
                return (
                  <div key={cat} className="mb-16">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4 mb-8"
                    >
                      <h2 className="font-display text-3xl text-cream">{cat}</h2>
                      <div className="flex-1 h-px bg-coffee-800" />
                      <span className="text-coffee-600 text-sm">{catItems.length} items</span>
                    </motion.div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {catItems.map((item, i) => <MenuCard key={item._id} item={item} index={i} />)}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((item, i) => <MenuCard key={item._id} item={item} index={i} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
