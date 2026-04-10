import { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Coffee, LayoutDashboard, BookOpen, CalendarDays, Star,
  MessageSquare, ShoppingBag, Plus, Edit2, Trash2, Check,
  X, LogOut, Menu, ChevronDown, Eye
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/StarRating';

// ── Axios helper ───────────────────────────────────────────────────────────────
const api = (token) => axios.create({
  headers: { Authorization: `Bearer ${token}` }
});

// ── Stat Card ─────────────────────────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-coffee-900/60 border border-coffee-800/50 rounded-2xl p-5 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      <Icon size={22} className="text-cream" />
    </div>
    <div>
      <p className="text-coffee-500 text-xs uppercase tracking-wide">{label}</p>
      <p className="font-display text-3xl text-cream">{value}</p>
    </div>
  </div>
);

// ── Menu Form Modal ────────────────────────────────────────────────────────────
const MENU_INIT = { name: '', description: '', price: '', category: 'Coffee', image: '', isAvailable: true, isFeatured: false, tags: '' };

function MenuFormModal({ item, onClose, onSave, token }) {
  const [form, setForm] = useState(item ? { ...item, tags: item.tags?.join(', ') || '' } : MENU_INIT);
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    if (!form.name || !form.price) return toast.error('Name and price are required');
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
      if (item) await api(token).put(`/api/menu/${item._id}`, payload);
      else      await api(token).post('/api/menu', payload);
      toast.success(item ? 'Menu item updated!' : 'Menu item added!');
      onSave();
    } catch {
      toast.error('Failed to save item');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-coffee-900 border border-coffee-700 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display text-xl text-cream">{item ? 'Edit Item' : 'Add Menu Item'}</h3>
          <button onClick={onClose} className="text-coffee-500 hover:text-cream"><X size={20} /></button>
        </div>
        <div className="space-y-4">
          <input className="input-field" placeholder="Item name *" value={form.name} onChange={e => set('name', e.target.value)} />
          <textarea className="input-field resize-none" rows={2} placeholder="Description *" value={form.description} onChange={e => set('description', e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <input className="input-field" type="number" placeholder="Price (₹) *" value={form.price} onChange={e => set('price', e.target.value)} />
            <select className="input-field" value={form.category} onChange={e => set('category', e.target.value)}>
              {['Coffee', 'Beverages', 'Food', 'Desserts'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <input className="input-field" placeholder="Image URL" value={form.image} onChange={e => set('image', e.target.value)} />
          <input className="input-field" placeholder="Tags (comma-separated: hot, sweet)" value={form.tags} onChange={e => set('tags', e.target.value)} />
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isAvailable} onChange={e => set('isAvailable', e.target.checked)} className="accent-coffee-500" />
              <span className="text-cream text-sm">Available</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isFeatured} onChange={e => set('isFeatured', e.target.checked)} className="accent-coffee-500" />
              <span className="text-cream text-sm">Featured</span>
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="btn-outline flex-1 py-2">Cancel</button>
            <button onClick={handleSave} disabled={saving} className="btn-primary flex-1 py-2 disabled:opacity-60">
              {saving ? 'Saving...' : 'Save Item'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ── SECTIONS ──────────────────────────────────────────────────────────────────

function MenuSection({ token }) {
  const [items,   setItems]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal,   setModal]   = useState(null); // null | 'new' | item object

  const load = () => axios.get('/api/menu').then(r => setItems(r.data.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const deleteItem = async (id) => {
    if (!confirm('Delete this menu item?')) return;
    try { await api(token).delete(`/api/menu/${id}`); toast.success('Deleted'); load(); }
    catch { toast.error('Failed to delete'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl text-cream">Menu Items</h2>
        <button onClick={() => setModal('new')} className="btn-primary py-2 px-5 flex items-center gap-2 text-sm">
          <Plus size={16} /> Add Item
        </button>
      </div>
      {loading ? <p className="text-coffee-500">Loading...</p> : (
        <div className="grid gap-3">
          {items.map(item => (
            <div key={item._id} className="bg-coffee-900/60 border border-coffee-800/50 rounded-xl p-4 flex items-center gap-4">
              {item.image && <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />}
              <div className="flex-1 min-w-0">
                <p className="font-body font-bold text-cream truncate">{item.name}</p>
                <p className="text-coffee-500 text-xs">{item.category} · ₹{item.price}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`text-xs px-2 py-0.5 rounded-full ${item.isAvailable ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}`}>
                  {item.isAvailable ? 'Active' : 'Off'}
                </span>
                <button onClick={() => setModal(item)} className="p-2 hover:bg-coffee-800 rounded-lg text-coffee-400 hover:text-cream transition-colors"><Edit2 size={14} /></button>
                <button onClick={() => deleteItem(item._id)} className="p-2 hover:bg-red-900/30 rounded-lg text-coffee-400 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      <AnimatePresence>
        {modal && <MenuFormModal item={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSave={() => { setModal(null); load(); }} token={token} />}
      </AnimatePresence>
    </div>
  );
}

function BookingsSection({ token }) {
  const [bookings, setBookings] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const load = () => api(token).get('/api/bookings').then(r => setBookings(r.data.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try { await api(token).put(`/api/bookings/${id}/status`, { status }); toast.success('Status updated'); load(); }
    catch { toast.error('Failed'); }
  };

  const deleteBooking = async (id) => {
    if (!confirm('Delete this booking?')) return;
    try { await api(token).delete(`/api/bookings/${id}`); toast.success('Deleted'); load(); }
    catch { toast.error('Failed'); }
  };

  const STATUS_COLORS = { pending: 'text-amber-400 bg-amber-900/30', confirmed: 'text-green-400 bg-green-900/30', cancelled: 'text-red-400 bg-red-900/30' };

  return (
    <div>
      <h2 className="font-display text-2xl text-cream mb-6">Bookings ({bookings.length})</h2>
      {loading ? <p className="text-coffee-500">Loading...</p> : (
        <div className="space-y-3">
          {bookings.map(b => (
            <div key={b._id} className="bg-coffee-900/60 border border-coffee-800/50 rounded-xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-body font-bold text-cream">{b.name}</p>
                  <p className="text-coffee-500 text-sm">{b.email} · {b.phone}</p>
                  <p className="text-coffee-400 text-sm mt-1">
                    📅 {new Date(b.date).toLocaleDateString('en-IN')} at {b.time} · {b.guests} guests
                  </p>
                  {b.message && <p className="text-coffee-600 text-xs mt-1 italic">"{b.message}"</p>}
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-3 py-1 rounded-full font-bold capitalize ${STATUS_COLORS[b.status]}`}>{b.status}</span>
                  <select
                    value={b.status} onChange={e => updateStatus(b._id, e.target.value)}
                    className="bg-coffee-800 border border-coffee-700 text-cream text-xs rounded-lg px-2 py-1"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirm</option>
                    <option value="cancelled">Cancel</option>
                  </select>
                  <button onClick={() => deleteBooking(b._id)} className="p-1.5 hover:bg-red-900/30 rounded text-coffee-500 hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewsSection({ token }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const load = () => api(token).get('/api/reviews/all').then(r => setReviews(r.data.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const approve = async (id) => {
    try { await api(token).put(`/api/reviews/${id}/approve`); toast.success('Approved'); load(); }
    catch { toast.error('Failed'); }
  };
  const remove = async (id) => {
    if (!confirm('Delete review?')) return;
    try { await api(token).delete(`/api/reviews/${id}`); toast.success('Deleted'); load(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-cream mb-6">Reviews ({reviews.length})</h2>
      {loading ? <p className="text-coffee-500">Loading...</p> : (
        <div className="space-y-3">
          {reviews.map(r => (
            <div key={r._id} className={`bg-coffee-900/60 border rounded-xl p-5 ${r.isApproved ? 'border-green-900/30' : 'border-amber-900/40'}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-body font-bold text-cream text-sm">{r.name}</p>
                    <StarRating rating={r.rating} size={13} />
                    {!r.isApproved && <span className="text-xs bg-amber-900/50 text-amber-400 px-2 py-0.5 rounded-full">Pending</span>}
                  </div>
                  <p className="text-coffee-400 text-sm italic">"{r.comment}"</p>
                  <p className="text-coffee-700 text-xs mt-1">{new Date(r.createdAt).toLocaleDateString('en-IN')}</p>
                </div>
                <div className="flex gap-2">
                  {!r.isApproved && (
                    <button onClick={() => approve(r._id)} className="p-1.5 bg-green-900/40 hover:bg-green-900/70 rounded-lg text-green-400 transition-colors">
                      <Check size={14} />
                    </button>
                  )}
                  <button onClick={() => remove(r._id)} className="p-1.5 hover:bg-red-900/30 rounded-lg text-coffee-500 hover:text-red-400 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MessagesSection({ token }) {
  const [messages, setMessages] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const load = () => api(token).get('/api/contact').then(r => setMessages(r.data.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const markRead = async (id) => {
    try { await api(token).put(`/api/contact/${id}/read`); load(); }
    catch {}
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-cream mb-6">Messages ({messages.length})</h2>
      {loading ? <p className="text-coffee-500">Loading...</p> : (
        <div className="space-y-3">
          {messages.map(m => (
            <div key={m._id} className={`bg-coffee-900/60 border rounded-xl p-5 ${m.isRead ? 'border-coffee-800/30' : 'border-coffee-600/50'}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-body font-bold text-cream text-sm">{m.name}</p>
                    {!m.isRead && <span className="w-2 h-2 bg-coffee-400 rounded-full" />}
                  </div>
                  <p className="text-coffee-500 text-xs">{m.email} · {m.subject}</p>
                  <p className="text-coffee-400 text-sm mt-2">{m.message}</p>
                </div>
                {!m.isRead && (
                  <button onClick={() => markRead(m._id)} className="p-1.5 hover:bg-coffee-800 rounded text-coffee-500 hover:text-cream flex-shrink-0">
                    <Eye size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OrdersSection({ token }) {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const load = () => api(token).get('/api/orders').then(r => setOrders(r.data.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const STATUS_COLORS = {
    placed: 'text-blue-400', preparing: 'text-amber-400',
    ready: 'text-green-400', delivered: 'text-coffee-400', cancelled: 'text-red-400'
  };

  const updateStatus = async (id, status) => {
    try { await api(token).put(`/api/orders/${id}/status`, { status }); toast.success('Updated'); load(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div>
      <h2 className="font-display text-2xl text-cream mb-6">Orders ({orders.length})</h2>
      {loading ? <p className="text-coffee-500">Loading...</p> : (
        <div className="space-y-3">
          {orders.map(o => (
            <div key={o._id} className="bg-coffee-900/60 border border-coffee-800/50 rounded-xl p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-body font-bold text-cream">{o.customerName}</p>
                  <p className="text-coffee-500 text-xs">{o.customerEmail} · {o.customerPhone}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {o.items.map((item, i) => (
                      <span key={i} className="text-xs bg-coffee-800 text-coffee-300 px-2 py-0.5 rounded">
                        {item.name} ×{item.quantity}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-display text-coffee-300 text-lg">₹{o.totalAmount}</p>
                  <select
                    value={o.status} onChange={e => updateStatus(o._id, e.target.value)}
                    className={`bg-coffee-800 border border-coffee-700 text-xs rounded-lg px-2 py-1 capitalize ${STATUS_COLORS[o.status]}`}
                  >
                    {['placed','preparing','ready','delivered','cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Dashboard Overview ────────────────────────────────────────────────────────
function DashboardOverview({ token }) {
  const [stats, setStats] = useState({ menu: 0, bookings: 0, reviews: 0, messages: 0, orders: 0 });

  useEffect(() => {
    Promise.all([
      axios.get('/api/menu'),
      api(token).get('/api/bookings'),
      api(token).get('/api/reviews/all'),
      api(token).get('/api/contact'),
      api(token).get('/api/orders'),
    ]).then(([m, b, r, c, o]) => setStats({
      menu: m.data.data.length,
      bookings: b.data.data.length,
      reviews: r.data.data.length,
      messages: c.data.data.length,
      orders: o.data.data.length,
    })).catch(() => {});
  }, []);

  return (
    <div>
      <h2 className="font-display text-2xl text-cream mb-6">Overview</h2>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={BookOpen}      label="Menu Items"  value={stats.menu}     color="bg-coffee-700" />
        <StatCard icon={CalendarDays}  label="Bookings"    value={stats.bookings} color="bg-indigo-800" />
        <StatCard icon={Star}          label="Reviews"     value={stats.reviews}  color="bg-amber-800" />
        <StatCard icon={MessageSquare} label="Messages"    value={stats.messages} color="bg-teal-800" />
        <StatCard icon={ShoppingBag}   label="Orders"      value={stats.orders}   color="bg-rose-900" />
      </div>
      <div className="mt-8 bg-coffee-900/40 border border-coffee-800/50 rounded-2xl p-6">
        <h3 className="font-display text-xl text-cream mb-3">Quick Tips</h3>
        <ul className="space-y-2 text-coffee-400 text-sm">
          <li>• Use <strong className="text-cream">Menu Items</strong> to add, edit or disable items from the menu</li>
          <li>• <strong className="text-cream">Bookings</strong> — confirm or cancel table reservations</li>
          <li>• <strong className="text-cream">Reviews</strong> — approve customer reviews before they appear publicly</li>
          <li>• <strong className="text-cream">Orders</strong> — track and update takeaway/dine-in order status</li>
        </ul>
      </div>
    </div>
  );
}

// ── Main Dashboard ────────────────────────────────────────────────────────────
const NAV = [
  { id: 'dashboard', label: 'Dashboard',  icon: LayoutDashboard },
  { id: 'menu',      label: 'Menu Items', icon: BookOpen },
  { id: 'bookings',  label: 'Bookings',   icon: CalendarDays },
  { id: 'orders',    label: 'Orders',     icon: ShoppingBag },
  { id: 'reviews',   label: 'Reviews',    icon: Star },
  { id: 'messages',  label: 'Messages',   icon: MessageSquare },
];

export default function AdminDashboard() {
  const { token, logout, isAdmin } = useAuth();
  const navigate                   = useNavigate();
  const [section,  setSection]     = useState('dashboard');
  const [sideOpen, setSideOpen]    = useState(false);

  if (!isAdmin) return <Navigate to="/admin/login" replace />;

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  const renderSection = () => {
    switch (section) {
      case 'dashboard': return <DashboardOverview token={token} />;
      case 'menu':      return <MenuSection token={token} />;
      case 'bookings':  return <BookingsSection token={token} />;
      case 'reviews':   return <ReviewsSection token={token} />;
      case 'messages':  return <MessagesSection token={token} />;
      case 'orders':    return <OrdersSection token={token} />;
      default:          return null;
    }
  };

  const SidebarContent = () => (
    <div className="h-full flex flex-col">
      {/* Brand */}
      <div className="p-6 border-b border-coffee-800">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-coffee-500 rounded-xl flex items-center justify-center">
            <Coffee size={18} className="text-cream" />
          </div>
          <div>
            <p className="font-display text-cream text-sm leading-tight">Brew n Bistro</p>
            <p className="text-coffee-600 text-xs">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { setSection(id); setSideOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body font-bold transition-all duration-200 ${
              section === id
                ? 'bg-coffee-600/40 text-cream border border-coffee-600/30'
                : 'text-coffee-500 hover:text-cream hover:bg-coffee-900'
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-coffee-900">
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-coffee-500 hover:text-red-400 hover:bg-red-900/20 transition-all font-body font-bold">
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-espresso flex">

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-60 bg-coffee-900/50 border-r border-coffee-800 flex-shrink-0">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sideOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-black/60 z-40" onClick={() => setSideOpen(false)} />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              className="md:hidden fixed top-0 left-0 h-full w-60 bg-coffee-900 border-r border-coffee-800 z-50">
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <div className="h-14 bg-coffee-900/40 border-b border-coffee-800 flex items-center justify-between px-6">
          <button onClick={() => setSideOpen(true)} className="md:hidden text-coffee-400 hover:text-cream">
            <Menu size={20} />
          </button>
          <p className="font-display text-cream capitalize">{section}</p>
          <p className="text-coffee-600 text-xs hidden sm:block">Brew n Bistro Admin</p>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <motion.div key={section} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {renderSection()}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
