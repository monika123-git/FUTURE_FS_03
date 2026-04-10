import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function CartDrawer() {
  const { items, total, count, dispatch } = useCart();
  const [open, setOpen]     = useState(false);
  const [form, setForm]     = useState({ customerName: '', customerEmail: '', customerPhone: '', orderType: 'takeaway', notes: '' });
  const [placing, setPlacing] = useState(false);

  // Listen for toggle from Navbar
  const handleKeyboard = (e) => { if (e.key === 'Escape') setOpen(false); };

  const placeOrder = async () => {
    if (!form.customerName || !form.customerEmail || !form.customerPhone) {
      return toast.error('Please fill in your details');
    }
    if (items.length === 0) return toast.error('Cart is empty!');
    setPlacing(true);
    try {
      await axios.post('/api/orders', {
        ...form,
        items: items.map(i => ({ menuItem: i._id, name: i.name, price: i.price, quantity: i.quantity })),
        totalAmount: total,
      });
      toast.success('Order placed! We\'ll have it ready shortly ☕');
      dispatch({ type: 'CLEAR_CART' });
      setOpen(false);
      setForm({ customerName: '', customerEmail: '', customerPhone: '', orderType: 'takeaway', notes: '' });
    } catch {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <>
      {/* Floating cart button */}
      <button
        onClick={() => setOpen(true)}
        onKeyDown={handleKeyboard}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-coffee-500 hover:bg-coffee-400 rounded-full shadow-2xl shadow-coffee-900/60 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
        aria-label="Open cart"
      >
        <ShoppingBag size={22} className="text-cream" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-amber-400 text-espresso rounded-full text-xs font-bold flex items-center justify-center">
            {count}
          </span>
        )}
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-espresso border-l border-coffee-800 z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-coffee-900">
                <h2 className="font-display text-2xl text-cream">Your Order</h2>
                <button onClick={() => setOpen(false)} className="p-2 hover:bg-coffee-800 rounded-full transition-colors">
                  <X size={20} className="text-cream" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="text-center py-20">
                    <ShoppingBag size={48} className="text-coffee-700 mx-auto mb-4" />
                    <p className="text-coffee-500 font-body">Your cart is empty</p>
                    <p className="text-coffee-700 text-sm mt-1">Add some items from our menu</p>
                  </div>
                ) : (
                  items.map(item => (
                    <motion.div key={item._id} layout className="flex gap-3 bg-coffee-900/60 rounded-xl p-3 border border-coffee-800">
                      {item.image && (
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-body font-bold text-cream text-sm truncate">{item.name}</p>
                        <p className="text-coffee-400 text-xs">₹{item.price}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => item.quantity === 1 ? dispatch({ type: 'REMOVE_ITEM', payload: item._id }) : dispatch({ type: 'UPDATE_QTY', payload: { id: item._id, qty: item.quantity - 1 } })}
                            className="w-6 h-6 rounded-full bg-coffee-800 flex items-center justify-center hover:bg-coffee-700"
                          >
                            <Minus size={12} className="text-cream" />
                          </button>
                          <span className="text-cream text-sm w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => dispatch({ type: 'UPDATE_QTY', payload: { id: item._id, qty: item.quantity + 1 } })}
                            className="w-6 h-6 rounded-full bg-coffee-800 flex items-center justify-center hover:bg-coffee-700"
                          >
                            <Plus size={12} className="text-cream" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between">
                        <button onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item._id })} className="text-coffee-600 hover:text-red-400 transition-colors">
                          <Trash2 size={14} />
                        </button>
                        <p className="text-coffee-300 font-bold text-sm">₹{item.price * item.quantity}</p>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Order Form + Total */}
              {items.length > 0 && (
                <div className="p-6 border-t border-coffee-900 space-y-3">
                  <div className="flex justify-between text-lg font-bold mb-4">
                    <span className="text-cream font-display">Total</span>
                    <span className="text-coffee-300">₹{total}</span>
                  </div>
                  <input className="input-field text-sm" placeholder="Your name" value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} />
                  <input className="input-field text-sm" placeholder="Email" type="email" value={form.customerEmail} onChange={e => setForm({ ...form, customerEmail: e.target.value })} />
                  <input className="input-field text-sm" placeholder="Phone" value={form.customerPhone} onChange={e => setForm({ ...form, customerPhone: e.target.value })} />
                  <select className="input-field text-sm" value={form.orderType} onChange={e => setForm({ ...form, orderType: e.target.value })}>
                    <option value="takeaway">Takeaway</option>
                    <option value="dine-in">Dine-in</option>
                  </select>
                  <button onClick={placeOrder} disabled={placing} className="btn-primary w-full disabled:opacity-60">
                    {placing ? 'Placing Order...' : 'Place Order ☕'}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
