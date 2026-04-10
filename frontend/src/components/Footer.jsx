import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-espresso border-t border-coffee-900 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-coffee-500 flex items-center justify-center">
                <Coffee size={18} className="text-cream" />
              </div>
              <span className="font-display text-xl text-cream">
                Brew <span className="text-coffee-400 font-accent">&</span> Bistro
              </span>
            </div>
            <p className="text-coffee-400 text-sm leading-relaxed mb-5">
              Where every cup tells a story. Specialty coffee and artisanal cuisine in the heart of Visakhapatnam.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-coffee-800 flex items-center justify-center hover:bg-coffee-600 transition-colors">
                  <Icon size={15} className="text-coffee-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-cream text-lg mb-4">Explore</h4>
            <ul className="space-y-2">
              {[['/', 'Home'], ['/menu', 'Our Menu'], ['/booking', 'Book a Table'], ['/contact', 'Contact Us']].map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className="text-coffee-400 hover:text-coffee-200 text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-cream text-lg mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-coffee-400">
              <li className="flex justify-between"><span>Mon – Fri</span><span className="text-coffee-200">7am – 10pm</span></li>
              <li className="flex justify-between"><span>Saturday</span><span className="text-coffee-200">8am – 11pm</span></li>
              <li className="flex justify-between"><span>Sunday</span><span className="text-coffee-200">9am – 9pm</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-cream text-lg mb-4">Find Us</h4>
            <ul className="space-y-3">
              {[
                [MapPin,  'Beach Road, Visakhapatnam, Andhra Pradesh 530002'],
                [Phone,   '+91 98765 43210'],
                [Mail,    'hello@brewnbistro.in'],
              ].map(([Icon, text], i) => (
                <li key={i} className="flex gap-3 items-start text-sm text-coffee-400">
                  <Icon size={16} className="text-coffee-500 mt-0.5 flex-shrink-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-coffee-900 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-coffee-700">
          <p>© 2025 Brew n Bistro Café. All rights reserved.</p>
          <p className="font-accent text-coffee-600 text-sm">Made with ☕ in Visakhapatnam</p>
          <Link to="/admin/login" className="hover:text-coffee-500 transition-colors">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
