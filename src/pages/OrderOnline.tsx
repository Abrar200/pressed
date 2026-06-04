import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLocation as useLocationCtx } from '@/context/LocationContext';
import { locations } from '@/data/locationData';
import { ExternalLink, Phone, MapPin, Clock, ArrowRight, Check, ChevronRight, ShoppingBag, Utensils, Truck, CreditCard } from 'lucide-react';

const OrderOnline: React.FC = () => {
  const { selectedLocationId, selectedLocation, setSelectedLocationId } = useLocationCtx();
  const [bulkForm, setBulkForm] = useState({ name: '', email: '', phone: '', details: '', location: '' });
  const [bulkSubmitted, setBulkSubmitted] = useState(false);

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBulkSubmitted(true);
    setBulkForm({ name: '', email: '', phone: '', details: '', location: '' });
    setTimeout(() => setBulkSubmitted(false), 5000);
  };

  const getTodayHours = (loc: typeof locations[0]) => {
    const day = new Date().getDay();
    const idx = day === 0 ? 6 : day - 1;
    return loc.hours[idx]?.hours || 'Closed';
  };

  const handleOrderClick = (loc: typeof locations[0]) => {
    window.open(loc.orderUrl, '_blank', 'noopener,noreferrer');
  };

  // Only open (non-coming-soon) locations for the "call to order" section
  const openLocations = locations.filter(l => !l.comingSoon);

  return (
    <div>

      {/* Hero */}
      <div className="bg-[#FAFAF5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Order</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-2">Order Online</h1>
          <p className="text-gray-500 text-lg mt-3 max-w-xl">
            Order ahead through Square for fast pickup. Skip the queue and have your panini ready when you arrive.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* How it works */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: MapPin, step: '1', title: 'Visit Myer Centre', desc: 'Find us at Myer Centre, Rundle Mall UG Level' },
              { icon: Utensils, step: '2', title: 'Order on Square', desc: 'Browse the menu and place your order online' },
              { icon: ShoppingBag, step: '3', title: 'Pick Up Fresh', desc: 'Collect your order when it\'s ready — no waiting' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 mx-auto bg-[#6B7F3A]/10 rounded-2xl flex items-center justify-center mb-4">
                  <s.icon className="w-6 h-6 text-[#6B7F3A]" />
                </div>
                <span className="text-[#6B7F3A] font-bold text-xs">{s.step}</span>
                <h3 className="text-base font-bold text-gray-900 mt-1 mb-1">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Location Order Cards */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Choose Your Location</h2>
          <p className="text-gray-500 text-center mb-8">Select a store to start your order on Square</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {locations.map(loc => (
              <div
                key={loc.id}
                className={`rounded-2xl border-2 overflow-hidden transition-all group ${
                  loc.comingSoon
                    ? 'border-gray-100 bg-gray-50 opacity-80'
                    : 'border-gray-100 hover:border-[#6B7F3A]/30 hover:shadow-xl bg-white'
                }`}
              >
                {/* Location Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={loc.image}
                    alt={loc.name}
                    className={`w-full h-full object-cover transition-transform duration-500 ${loc.comingSoon ? '' : 'group-hover:scale-105'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white">{loc.name}</h3>
                      {loc.comingSoon && (
                        <span className="bg-amber-400 text-amber-900 text-xs font-bold px-2.5 py-1 rounded-full">
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <p className="text-white/80 text-sm mt-0.5">{loc.address}</p>
                  </div>
                </div>

                {/* Location Details */}
                <div className="p-6">
                  {loc.comingSoon ? (
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-500 text-sm">{loc.address}, {loc.addressLine2}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-400 text-sm italic">Opening hours to be announced</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{loc.address}, {loc.addressLine2}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                        <span className="text-gray-600 text-sm">Today: {getTodayHours(loc)}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                        <a href={`tel:${loc.phone}`} className="text-gray-600 text-sm hover:text-[#6B7F3A] transition-colors">
                          {loc.phoneFormatted}
                        </a>
                      </div>
                    </div>
                  )}

                  {loc.comingSoon ? (
                    <div className="w-full py-4 bg-gray-200 text-gray-400 font-bold rounded-xl flex items-center justify-center gap-3 cursor-default">
                      Coming Soon
                    </div>
                  ) : (
                    <>
                      {/* Order on Square Button */}
                      <button
                        onClick={() => handleOrderClick(loc)}
                        className="w-full py-4 bg-[#6B7F3A] text-white font-bold rounded-xl hover:bg-[#5a6d30] transition-all flex items-center justify-center gap-3 group/btn"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
                          <rect x="8" y="8" width="8" height="8" rx="1.5" fill="currentColor"/>
                        </svg>
                        Order on Square
                        <ExternalLink className="w-4 h-4 opacity-60 group-hover/btn:opacity-100 transition-opacity" />
                      </button>

                      {/* Secondary actions */}
                      <div className="grid grid-cols-2 gap-3 mt-3">
                        <a
                          href={`tel:${loc.phone}`}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:border-[#6B7F3A] hover:text-[#6B7F3A] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Call to Order
                        </a>
                        <a
                          href={loc.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:border-[#6B7F3A] hover:text-[#6B7F3A] transition-colors"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          Directions
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Powered by Square badge */}
        <div className="flex items-center justify-center gap-3 mb-16 py-6">
          <div className="flex items-center gap-2 px-5 py-3 bg-gray-50 rounded-full">
            <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2"/>
              <rect x="8" y="8" width="8" height="8" rx="1.5" fill="currentColor"/>
            </svg>
            <span className="text-sm text-gray-500 font-medium">Ordering powered by</span>
            <span className="text-sm text-gray-800 font-bold">Square</span>
            <CreditCard className="w-4 h-4 text-gray-400 ml-1" />
          </div>
        </div>

        {/* Delivery Partners */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Prefer Delivery?</h2>
          <p className="text-gray-500 text-center mb-8">Order through one of our delivery partners</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { name: 'Uber Eats', desc: 'Delivery to your door', color: 'bg-gray-900', textColor: 'text-white' },
              { name: 'DoorDash', desc: 'Fast delivery available', color: 'bg-red-600', textColor: 'text-white' },
              { name: 'Menulog', desc: 'Order for delivery', color: 'bg-orange-500', textColor: 'text-white' },
            ].map((platform, i) => (
              <button
                key={i}
                className={`${platform.color} ${platform.textColor} p-5 rounded-2xl text-left hover:opacity-90 transition-opacity group`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-base">{platform.name}</h3>
                    <p className="text-sm opacity-80 mt-0.5">{platform.desc}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Phone Order */}
        <div className="bg-[#FAFAF5] rounded-2xl p-8 mb-16 max-w-3xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#6B7F3A]/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-[#6B7F3A]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Prefer to call?</h3>
              <p className="text-gray-500 mt-1">
                Give us a ring and we'll have your order ready when you arrive.
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                {openLocations.map(loc => (
                  <a
                    key={loc.id}
                    href={`tel:${loc.phone}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#6B7F3A] text-white font-semibold rounded-full hover:bg-[#5a6d30] transition-colors text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    {loc.shortName}: {loc.phoneFormatted}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bulk Order Form */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Large Order Enquiry</h2>
          <p className="text-gray-500 mb-6">Ordering for 10+ people? Fill out the form and we'll get back to you.</p>
          {bulkSubmitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
              <div className="w-14 h-14 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Check className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-green-800">Enquiry Sent!</h3>
              <p className="text-green-600 mt-2">We'll get back to you within 2 hours during business hours.</p>
            </div>
          ) : (
            <form onSubmit={handleBulkSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input type="text" required value={bulkForm.name} onChange={e => setBulkForm({ ...bulkForm, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" required value={bulkForm.phone} onChange={e => setBulkForm({ ...bulkForm, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" required value={bulkForm.email} onChange={e => setBulkForm({ ...bulkForm, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Location</label>
                  <select
                    value={bulkForm.location}
                    onChange={e => setBulkForm({ ...bulkForm, location: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors"
                  >
                    <option value="">Select location</option>
                    {openLocations.map(loc => (
                      <option key={loc.id} value={loc.id}>{loc.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order Details</label>
                <textarea required rows={4} value={bulkForm.details} onChange={e => setBulkForm({ ...bulkForm, details: e.target.value })} placeholder="Tell us what you need — number of people, preferences, dietary requirements..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors resize-none" />
              </div>
              <button type="submit" className="px-8 py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors">
                Send Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderOnline;