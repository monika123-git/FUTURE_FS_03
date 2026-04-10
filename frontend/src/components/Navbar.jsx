import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, Coffee } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { path: '/',        label: 'Home' },
  { path: '/menu',    label: 'Menu' },
  { path: '/booking', label: 'Book a Table' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartPulse,  setCartPulse]  = useState(false);
  const { count, dispatch }         = useCart();
  const location                    = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pulse cart icon when items added
  useEffect(() => {
    if (count > 0) { setCartPulse(true); setTimeout(() => setCartPulse(false), 600); }
  }, [count]);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-espresso/95 backdrop-blur-md shadow-xl shadow-black/50 py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-coffee-500 flex items-center justify-center group-hover:bg-coffee-400 transition-colors">
            <Coffee size={18} className="text-cream" />
          </div>
          <span className="font-display text-xl text-cream">
            Brew <span className="text-coffee-400 font-accent">&</span> Bistro
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body text-sm tracking-wide transition-colors relative group ${
                location.pathname === link.path ? 'text-coffee-300' : 'text-cream/70 hover:text-cream'
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-px bg-coffee-400 transition-all duration-300 ${
                location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Cart */}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_CART' })}
            className={`relative p-2 rounded-full hover:bg-coffee-800/50 transition-all ${cartPulse ? 'scale-125' : 'scale-100'} duration-300`}
            aria-label="Open cart"
          >
            <ShoppingCart size={20} className="text-cream" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-coffee-500 rounded-full text-xs flex items-center justify-center text-cream font-bold">
                {count}
              </span>
            )}
          </button>

          {/* Book CTA */}
          <Link to="/booking" className="hidden md:block btn-primary text-sm py-2 px-5">
            Reserve Table
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-cream"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-espresso/98 border-t border-coffee-800 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`font-body text-base py-2 border-b border-coffee-900 ${
                    location.pathname === link.path ? 'text-coffee-300' : 'text-cream/70'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/booking" onClick={() => setMobileOpen(false)} className="btn-primary text-center mt-2">
                Reserve a Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
