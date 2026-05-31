import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { locations } from '@/data/locationData';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, ArrowRight } from 'lucide-react';

const LOGO_URL = 'https://d64gsuwffb70l.cloudfront.net/685afce20bfda24fc0f1d36c_1773401391081_115addd1.png';


const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#2C2C2C] text-white">
      {/* Newsletter Bar */}
      <div className="bg-[#6B7F3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">Join the Pressed. Club</h3>
              <p className="text-white/80 mt-1">Get exclusive deals, new menu drops & more.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 md:w-72 px-5 py-3 rounded-full bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:border-white focus:bg-white/30 transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-[#6B7F3A] font-bold rounded-full hover:bg-gray-100 transition-colors flex items-center gap-2"
              >
                {subscribed ? 'Subscribed!' : 'Join'}
                {!subscribed && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <img src={LOGO_URL} alt="Pressed." className="h-10 w-auto brightness-0 invert mb-4" />
            <p className="text-[#A3B86C] font-semibold text-sm italic mb-2">Stay Fresh. Stay Pressed.</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Adelaide's best paninis — serving up fresh, perfectly pressed goodness from two locations.
            </p>

            <div className="flex gap-3 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#6B7F3A] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#6B7F3A] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { to: '/menu', label: 'Menu' },
                { to: '/order', label: 'Order Online' },
                { to: '/catering', label: 'Catering' },
                { to: '/locations', label: 'Locations' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
                { to: '/privacy', label: 'Privacy Policy' },
              ].map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-300 hover:text-[#6B7F3A] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location 1 - Myer Centre */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">{locations[0].name}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#6B7F3A] mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{locations[0].address}<br />{locations[0].addressLine2}</span>
              </li>
              <li>
                <a href={`tel:${locations[0].phone}`} className="flex items-center gap-3 text-gray-300 hover:text-[#6B7F3A] transition-colors text-sm">
                  <Phone className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                  {locations[0].phoneFormatted}
                </a>
              </li>
              <li>
                <a href={`mailto:${locations[0].email}`} className="flex items-center gap-3 text-gray-300 hover:text-[#6B7F3A] transition-colors text-sm">
                  <Mail className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                  {locations[0].email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#6B7F3A] mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <div className="text-gray-300">Mon–Wed: {locations[0].hours[0].hours}</div>
                  <div className="text-gray-300">Thu–Fri: {locations[0].hours[3].hours}</div>
                  <div className="text-gray-300">Sat: {locations[0].hours[5].hours}</div>
                  <div className="text-gray-300">Sun: {locations[0].hours[6].hours}</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Location 2 - Tea Tree Plaza */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">{locations[1].name}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#6B7F3A] mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{locations[1].address}<br />{locations[1].addressLine2}</span>
              </li>
              <li>
                <a href={`tel:${locations[1].phone}`} className="flex items-center gap-3 text-gray-300 hover:text-[#6B7F3A] transition-colors text-sm">
                  <Phone className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                  {locations[1].phoneFormatted}
                </a>
              </li>
              <li>
                <a href={`mailto:${locations[1].email}`} className="flex items-center gap-3 text-gray-300 hover:text-[#6B7F3A] transition-colors text-sm">
                  <Mail className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                  {locations[1].email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#6B7F3A] mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <div className="text-gray-300">Mon–Wed: {locations[1].hours[0].hours}</div>
                  <div className="text-gray-300">Thu–Fri: {locations[1].hours[3].hours}</div>
                  <div className="text-gray-300">Sat: {locations[1].hours[5].hours}</div>
                  <div className="text-gray-300">Sun: {locations[1].hours[6].hours}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} Pressed. & Co. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs">
            Built &amp; Designed by{' '}
            <a
              href="https://nexadigital.com.au"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#A3B86C] transition-colors font-medium"
            >
              Nexa Digital Pty Ltd
            </a>
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link to="/privacy" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
