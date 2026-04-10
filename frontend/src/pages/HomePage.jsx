import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight, Clock, MapPin, Star, Quote } from 'lucide-react';
import axios from 'axios';
import MenuCard from '../components/MenuCard';
import StarRating from '../components/StarRating';
import toast from 'react-hot-toast';

// ── Review Submit Form ─────────────────────────────────────────────────────────
function ReviewForm() {
  const [form, setForm] = useState({ name: '', email: '', rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.comment) return toast.error('Please fill all fields');
    setSubmitting(true);
    try {
      await axios.post('/api/reviews', form);
      toast.success('Review submitted! It will appear after approval 🙏');
      setForm({ name: '', email: '', rating: 5, comment: '' });
    } catch {
      toast.error('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.6 }}
      className="bg-coffee-900/40 border border-coffee-800/50 rounded-2xl p-8 max-w-xl mx-auto"
    >
      <h3 className="font-display text-2xl text-cream mb-6">Share Your Experience</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input className="input-field" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input-field" placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <p className="text-coffee-400 text-sm mb-2">Your Rating</p>
          <StarRating rating={form.rating} size={28} interactive onRate={r => setForm({ ...form, rating: r })} />
        </div>
        <textarea
          className="input-field resize-none" rows={4}
          placeholder="Tell us about your visit..."
          value={form.comment} onChange={e => setForm({ ...form, comment: e.target.value })} required
        />
        <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
          {submitting ? 'Submitting...' : 'Submit Review'}
        </button>
      </div>
    </motion.form>
  );
}

// ── Main HomePage ──────────────────────────────────────────────────────────────
export default function HomePage() {
  const [featured, setFeatured]   = useState([]);
  const [reviews,  setReviews]    = useState([]);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY   = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOp  = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    axios.get('/api/menu?featured=true').then(r => setFeatured(r.data.data)).catch(() => {});
    axios.get('/api/reviews').then(r => setReviews(r.data.data)).catch(() => {});
  }, []);

  return (
    <div className="overflow-hidden">

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax BG */}
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&q=80"
            alt="Café ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/60 via-espresso/40 to-espresso" />
        </motion.div>

        {/* Hero Content */}
        <motion.div style={{ opacity: heroOp }} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="font-accent text-coffee-300 text-2xl md:text-3xl mb-4"
          >
            Welcome to
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="font-display text-6xl sm:text-7xl md:text-8xl text-cream mb-6 leading-none"
          >
            Brew <span className="text-coffee-400 italic">&</span> Bistro
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            className="font-body text-cream/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Where every cup tells a story. Specialty coffee sourced from Araku Valley, artisanal cuisine crafted with love — in the heart of Visakhapatnam.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link to="/menu" className="btn-primary text-base">
              Explore Menu
            </Link>
            <Link to="/booking" className="btn-outline text-base">
              Reserve a Table
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
            className="flex justify-center gap-12 mt-16"
          >
            {[['5+', 'Years Brewing'], ['200+', 'Menu Items'], ['4.9★', 'Average Rating']].map(([val, label]) => (
              <div key={label} className="text-center">
                <p className="font-display text-3xl text-coffee-300">{val}</p>
                <p className="text-coffee-600 text-xs uppercase tracking-widest mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-coffee-600"
        >
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* ── INFO STRIP ─────────────────────────────────────────────────────── */}
      <section className="bg-coffee-800/30 border-y border-coffee-800/40 py-6">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            [Clock, 'Open Daily', 'Mon–Fri 7am–10pm · Sat 8am–11pm'],
            [MapPin, 'Find Us', 'Beach Road, Visakhapatnam, AP'],
            [Star, 'Specialty Coffee', 'Araku Valley single-origin beans'],
          ].map(([Icon, title, sub]) => (
            <div key={title} className="flex items-center gap-3 justify-center">
              <div className="w-10 h-10 rounded-full bg-coffee-800 flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-coffee-400" />
              </div>
              <div className="text-left">
                <p className="font-body font-bold text-cream text-sm">{title}</p>
                <p className="text-coffee-500 text-xs">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT / STORY ──────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p className="section-subtitle">Our Story</p>
          <h2 className="section-title">Crafting Moments,<br /><span className="text-coffee-400 italic">One Cup at a Time</span></h2>
          <p className="text-coffee-400 leading-relaxed mb-6">
            Born from a passion for authentic coffee culture, Brew n Bistro was founded in 2019 with a simple mission — to bring the rich flavours of Araku Valley coffee to the streets of Visakhapatnam. We source our beans directly from tribal farmers in the Eastern Ghats, ensuring every cup supports a community.
          </p>
          <p className="text-coffee-500 leading-relaxed mb-8">
            Our kitchen pairs this exceptional coffee with a menu inspired by both global bistro culture and coastal Andhra flavours. Whether you're here for a morning espresso or a lazy Sunday brunch, we promise an experience worth savouring.
          </p>
          <Link to="/menu" className="inline-flex items-center gap-2 text-coffee-300 hover:text-coffee-200 font-body font-bold transition-colors group">
            Discover Our Menu <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="rounded-2xl overflow-hidden aspect-square">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"
              alt="Barista crafting coffee"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating card */}
          <div className="absolute -bottom-6 -left-6 bg-coffee-800 rounded-2xl p-5 border border-coffee-700 shadow-2xl">
            <p className="font-accent text-coffee-300 text-sm">Est. 2019</p>
            <p className="font-display text-cream text-lg">Vizag's Finest</p>
          </div>
        </motion.div>
      </section>

      {/* ── FEATURED MENU ──────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="section-subtitle">Handpicked for You</p>
          <h2 className="section-title">Featured Favourites</h2>
        </motion.div>

        {featured.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featured.slice(0, 8).map((item, i) => (
              <MenuCard key={item._id} item={item} index={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="card h-72 animate-pulse bg-coffee-900/40" />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link to="/menu" className="btn-outline">
            View Full Menu <ArrowRight size={16} className="inline ml-2" />
          </Link>
        </div>
      </section>

      {/* ── BOOK A TABLE BANNER ────────────────────────────────────────────── */}
      <section className="relative my-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1400&q=80"
            alt="Café interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-espresso/80" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative z-10 text-center py-24 px-6"
        >
          <p className="font-accent text-coffee-300 text-2xl mb-3">Reserve Your Spot</p>
          <h2 className="font-display text-5xl md:text-6xl text-cream mb-6">
            Book a Table
          </h2>
          <p className="text-cream/60 max-w-lg mx-auto mb-10 leading-relaxed">
            Whether it's a casual coffee date, a birthday celebration, or a business brunch — we'll set the perfect scene.
          </p>
          <Link to="/booking" className="btn-primary text-lg px-10 py-4">
            Make a Reservation
          </Link>
        </motion.div>
      </section>

      {/* ── REVIEWS ────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="section-subtitle">What Our Guests Say</p>
          <h2 className="section-title">Loved by Vizag</h2>
        </motion.div>

        {/* Review Cards */}
        {reviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {reviews.slice(0, 6).map((review, i) => (
              <motion.div
                key={review._id}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="card p-6"
              >
                <Quote size={24} className="text-coffee-700 mb-3" />
                <p className="text-coffee-300 leading-relaxed mb-5 text-sm italic">"{review.comment}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-coffee-700 flex items-center justify-center font-display text-cream">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="font-body font-bold text-cream text-sm">{review.name}</p>
                    <StarRating rating={review.rating} size={13} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <ReviewForm />
      </section>

    </div>
  );
}
