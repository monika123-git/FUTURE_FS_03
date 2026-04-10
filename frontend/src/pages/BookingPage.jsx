import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Clock, Users, CheckCircle2, ChevronRight } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const TIME_SLOTS = [
  '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM',
  '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM',
];

const INITIAL = { name: '', email: '', phone: '', date: '', time: '', guests: 2, message: '' };

export default function BookingPage() {
  const [form,      setForm]      = useState(INITIAL);
  const [loading,   setLoading]   = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  // Get today's date string for min-date
  const today = new Date().toISOString().split('T')[0];

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      return toast.error('Please fill in all required fields');
    }
    setLoading(true);
    try {
      const res = await axios.post('/api/bookings', form);
      setConfirmed(res.data.data);
      toast.success('Table reserved! See you soon ☕');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setConfirmed(null); setForm(INITIAL); };

  return (
    <div className="min-h-screen pt-24">

      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1400&q=80" alt="Café table" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-espresso/85" />
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center px-6">
          <p className="font-accent text-coffee-300 text-2xl mb-3">Plan Your Visit</p>
          <h1 className="font-display text-6xl text-cream mb-4">Reserve a Table</h1>
          <p className="text-cream/60 max-w-lg mx-auto">
            Secure your spot and let us prepare the perfect experience for you.
          </p>
        </motion.div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16">
        <AnimatePresence mode="wait">

          {/* ── Confirmation View ─────────────────────────────────────────── */}
          {confirmed ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center max-w-lg mx-auto bg-coffee-900/40 border border-coffee-700/50 rounded-3xl p-12"
            >
              <motion.div
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
                className="w-20 h-20 bg-green-900/50 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 size={40} className="text-green-400" />
              </motion.div>
              <h2 className="font-display text-3xl text-cream mb-3">You're all set!</h2>
              <p className="text-coffee-400 mb-8">
                Table reserved for <strong className="text-cream">{confirmed.guests} guest{confirmed.guests > 1 ? 's' : ''}</strong> on{' '}
                <strong className="text-cream">{new Date(confirmed.date).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</strong> at{' '}
                <strong className="text-cream">{confirmed.time}</strong>.
              </p>
              <div className="bg-coffee-800/50 rounded-2xl p-5 mb-8 text-left space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-coffee-500">Name</span><span className="text-cream">{confirmed.name}</span></div>
                <div className="flex justify-between"><span className="text-coffee-500">Email</span><span className="text-cream">{confirmed.email}</span></div>
                <div className="flex justify-between"><span className="text-coffee-500">Phone</span><span className="text-cream">{confirmed.phone}</span></div>
                <div className="flex justify-between"><span className="text-coffee-500">Status</span><span className="text-amber-400 capitalize">{confirmed.status}</span></div>
              </div>
              <p className="text-coffee-500 text-xs mb-6">
                We'll send a confirmation to <strong className="text-coffee-300">{confirmed.email}</strong>. Please arrive 5 minutes early.
              </p>
              <button onClick={reset} className="btn-outline">Make Another Booking</button>
            </motion.div>
          ) : (

          /* ── Booking Form ───────────────────────────────────────────────── */
          <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="grid md:grid-cols-5 gap-10">

              {/* Left — Info */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h2 className="font-display text-3xl text-cream mb-4">Book Your Table</h2>
                  <p className="text-coffee-400 text-sm leading-relaxed">
                    Fill in the form and we'll hold your table. Walk-ins welcome, but reservations ensure the best experience.
                  </p>
                </div>
                {[
                  [CalendarDays, 'Advance Booking', 'Reserve up to 30 days in advance'],
                  [Users, 'Group Friendly', 'We accommodate groups up to 20'],
                  [Clock, 'Flexible Hours', 'Available 7am to 10pm daily'],
                ].map(([Icon, title, sub]) => (
                  <div key={title} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-full bg-coffee-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={18} className="text-coffee-400" />
                    </div>
                    <div>
                      <p className="font-body font-bold text-cream text-sm">{title}</p>
                      <p className="text-coffee-500 text-xs">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right — Form */}
              <form onSubmit={handleSubmit} className="md:col-span-3 bg-coffee-900/40 border border-coffee-800/50 rounded-3xl p-8 space-y-5">

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-coffee-400 text-xs mb-1.5 block">Full Name *</label>
                    <input className="input-field" placeholder="Ravi Kumar" value={form.name} onChange={e => set('name', e.target.value)} required />
                  </div>
                  <div>
                    <label className="text-coffee-400 text-xs mb-1.5 block">Phone *</label>
                    <input className="input-field" placeholder="+91 98765 43210" value={form.phone} onChange={e => set('phone', e.target.value)} required />
                  </div>
                </div>

                <div>
                  <label className="text-coffee-400 text-xs mb-1.5 block">Email *</label>
                  <input className="input-field" type="email" placeholder="ravi@example.com" value={form.email} onChange={e => set('email', e.target.value)} required />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-coffee-400 text-xs mb-1.5 block">Date *</label>
                    <input className="input-field" type="date" min={today} value={form.date} onChange={e => set('date', e.target.value)} required />
                  </div>
                  <div>
                    <label className="text-coffee-400 text-xs mb-1.5 block">Guests *</label>
                    <select className="input-field" value={form.guests} onChange={e => set('guests', Number(e.target.value))}>
                      {Array.from({ length: 20 }, (_, i) => i + 1).map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Time slots */}
                <div>
                  <label className="text-coffee-400 text-xs mb-2 block">Preferred Time *</label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {TIME_SLOTS.map(slot => (
                      <button
                        key={slot} type="button"
                        onClick={() => set('time', slot)}
                        className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all duration-150 ${
                          form.time === slot
                            ? 'bg-coffee-500 border-coffee-400 text-cream'
                            : 'bg-coffee-900/60 border-coffee-800 text-coffee-400 hover:border-coffee-600'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-coffee-400 text-xs mb-1.5 block">Special Requests</label>
                  <textarea className="input-field resize-none" rows={3} placeholder="Any dietary needs, occasion details, seating preferences..." value={form.message} onChange={e => set('message', e.target.value)} />
                </div>

                <button type="submit" disabled={loading || !form.time} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                  {loading ? 'Reserving...' : (<>Confirm Reservation <ChevronRight size={16} /></>)}
                </button>
              </form>
            </div>
          </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
