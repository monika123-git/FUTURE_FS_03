import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const INITIAL = { name: '', email: '', subject: '', message: '' };

export default function ContactPage() {
  const [form,    setForm]    = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/contact', form);
      setSent(true);
      toast.success('Message sent! We\'ll get back to you soon.');
      setForm(INITIAL);
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24">

      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=1400&q=80" alt="Contact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-espresso/85" />
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center px-6">
          <p className="font-accent text-coffee-300 text-2xl mb-3">Get in Touch</p>
          <h1 className="font-display text-6xl text-cream mb-4">Contact Us</h1>
          <p className="text-cream/60 max-w-lg mx-auto">
            Have a question, feedback, or just want to say hello? We'd love to hear from you.
          </p>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">

          {/* Left — Info + Map */}
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-display text-3xl text-cream mb-6">Visit Us</h2>
              <div className="space-y-5">
                {[
                  [MapPin, 'Our Location', 'Beach Road, Visakhapatnam\nAndhra Pradesh 530002, India'],
                  [Phone, 'Call Us', '+91 98765 43210\n+91 89123 45678'],
                  [Mail, 'Email Us', 'hello@brewnbistro.in\nsupport@brewnbistro.in'],
                  [Clock, 'Opening Hours', 'Mon–Fri: 7:00 AM – 10:00 PM\nSat: 8:00 AM – 11:00 PM\nSun: 9:00 AM – 9:00 PM'],
                ].map(([Icon, title, detail]) => (
                  <div key={title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-coffee-800 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-coffee-400" />
                    </div>
                    <div>
                      <p className="font-body font-bold text-cream text-sm mb-1">{title}</p>
                      <p className="text-coffee-400 text-sm whitespace-pre-line">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Google Maps embed — Visakhapatnam Beach Road */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="rounded-2xl overflow-hidden border border-coffee-800 h-64"
            >
              <iframe
                title="Brew n Bistro Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15211.539752827413!2d83.2876!3d17.6869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39431389e6973f%3A0x92d9c20395498468!2sBeach%20Road%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1698765432100!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.4)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* Right — Contact Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center bg-coffee-900/40 border border-coffee-800 rounded-3xl p-12">
                <CheckCircle2 size={48} className="text-green-400 mb-4" />
                <h3 className="font-display text-2xl text-cream mb-2">Message Sent!</h3>
                <p className="text-coffee-400 mb-6">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="btn-outline">Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-coffee-900/40 border border-coffee-800/50 rounded-3xl p-8 space-y-5">
                <h2 className="font-display text-3xl text-cream mb-2">Send a Message</h2>
                <p className="text-coffee-500 text-sm mb-6">We typically reply within 24 hours.</p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-coffee-400 text-xs mb-1.5 block">Your Name</label>
                    <input className="input-field" placeholder="Priya Sharma" value={form.name} onChange={e => set('name', e.target.value)} required />
                  </div>
                  <div>
                    <label className="text-coffee-400 text-xs mb-1.5 block">Email</label>
                    <input className="input-field" type="email" placeholder="priya@example.com" value={form.email} onChange={e => set('email', e.target.value)} required />
                  </div>
                </div>

                <div>
                  <label className="text-coffee-400 text-xs mb-1.5 block">Subject</label>
                  <select className="input-field" value={form.subject} onChange={e => set('subject', e.target.value)} required>
                    <option value="">Select a subject...</option>
                    <option>General Inquiry</option>
                    <option>Reservation Query</option>
                    <option>Menu Information</option>
                    <option>Feedback</option>
                    <option>Event Booking</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-coffee-400 text-xs mb-1.5 block">Message</label>
                  <textarea
                    className="input-field resize-none" rows={6}
                    placeholder="Tell us how we can help..."
                    value={form.message} onChange={e => set('message', e.target.value)} required
                  />
                </div>

                <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
                  <Send size={16} />
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
