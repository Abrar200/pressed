import React, { useState, useEffect } from 'react';
import { Link, useLocation as useRouterLocation } from 'react-router-dom';
import { useLocation as useLocationCtx } from '@/context/LocationContext';
import { Menu, X, Phone, ExternalLink, MapPin } from 'lucide-react';

const LOGO_URL = 'https://d64gsuwffb70l.cloudfront.net/685afce20bfda24fc0f1d36c_1773401391081_115addd1.png';


const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/order', label: 'Order Online' },
  { to: '/catering', label: 'Catering' },
  { to: '/locations', label: 'Locations' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { selectedLocation, locations } = useLocationCtx();
  const location = useRouterLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const phoneNumber = selectedLocation ? selectedLocation.phone : locations[0]?.phone || '+61882231456';
  const phoneFormatted = selectedLocation ? selectedLocation.phoneFormatted : locations[0]?.phoneFormatted || '(08) 8223 1456';

  return (
    <header
      className={`transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img src={LOGO_URL} alt="Pressed." className="h-10 sm:h-12 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-[#6B7F3A] bg-[#6B7F3A]/10'
                    : 'text-gray-600 hover:text-[#6B7F3A] hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href={`tel:${phoneNumber}`}
              className="hidden xl:flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#6B7F3A] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{phoneFormatted}</span>
            </a>

            {/* Order CTA - links to /order page */}
            <Link
              to="/order"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#6B7F3A] text-white text-sm font-semibold rounded-full hover:bg-[#5a6d30] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
                <rect x="8" y="8" width="8" height="8" rx="1.5" fill="currentColor"/>
              </svg>
              Order Online
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  location.pathname === link.to
                    ? 'text-[#6B7F3A] bg-[#6B7F3A]/10'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-100">
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-2 px-4 py-3 text-gray-600"
              >
                <Phone className="w-4 h-4" />
                {phoneFormatted}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
