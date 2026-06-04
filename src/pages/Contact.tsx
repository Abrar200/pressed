import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { locations, combinedMapUrl } from '@/data/locationData';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Check, Send, Navigation } from 'lucide-react';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', location: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', message: '', location: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const getTodayIndex = () => {
    const day = new Date().getDay();
    return day === 0 ? 6 : day - 1;
  };

  const todayIndex = getTodayIndex();

  // Only open locations in the contact form location select
  const openLocations = locations.filter(l => !l.comingSoon);

  return (
    <div>

      {/* Hero */}
      <div className="bg-[#FAFAF5] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-2">Contact Us</h1>
          <p className="text-gray-500 text-lg mt-3 max-w-xl">
            Come say hi at our Myer Centre location, give us a call, or drop us a line.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Both Locations Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {locations.map(loc => (
            <div key={loc.id} className={`rounded-2xl p-6 sm:p-8 ${loc.comingSoon ? 'bg-gray-50 border border-gray-200' : 'bg-[#FAFAF5]'}`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${loc.comingSoon ? 'bg-gray-300' : 'bg-[#6B7F3A]'}`}>
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-gray-900">{loc.name}</h2>
                  {loc.comingSoon && (
                    <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className={`w-4 h-4 mt-0.5 flex-shrink-0 ${loc.comingSoon ? 'text-gray-400' : 'text-[#6B7F3A]'}`} />
                  <div>
                    <p className="text-sm text-gray-700">{loc.address}</p>
                    <p className="text-sm text-gray-500">{loc.addressLine2}</p>
                    {!loc.comingSoon && (
                      <a
                        href={loc.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-1 text-[#6B7F3A] text-sm font-semibold hover:underline"
                      >
                        <Navigation className="w-3 h-3" />
                        Get Directions
                      </a>
                    )}
                  </div>
                </div>

                {!loc.comingSoon && (
                  <>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                      <a href={`tel:${loc.phone}`} className="text-sm text-gray-700 hover:text-[#6B7F3A] transition-colors font-medium">
                        {loc.phoneFormatted}
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#6B7F3A] flex-shrink-0" />
                      <a href={`mailto:${loc.email}`} className="text-sm text-gray-700 hover:text-[#6B7F3A] transition-colors">
                        {loc.email}
                      </a>
                    </div>
                  </>
                )}

                {loc.comingSoon && (
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-sm text-gray-400 italic">Opening soon — hours to be announced</span>
                  </div>
                )}
              </div>

              {/* Trading Hours */}
              {!loc.comingSoon && (
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-[#6B7F3A]" />
                    <h3 className="text-sm font-bold text-gray-900">Trading Hours</h3>
                  </div>
                  <div className="space-y-1">
                    {loc.hours.map((row, i) => {
                      const isToday = i === todayIndex;
                      return (
                        <div
                          key={row.day}
                          className={`flex items-center justify-between py-1.5 px-2 rounded-lg text-sm ${
                            isToday ? 'bg-[#6B7F3A]/10' : ''
                          }`}
                        >
                          <span className={isToday ? 'font-bold text-[#6B7F3A]' : 'text-gray-600'}>
                            {row.day}
                            {isToday && (
                              <span className="ml-2 text-[10px] bg-[#6B7F3A] text-white px-1.5 py-0.5 rounded-full">
                                Today
                              </span>
                            )}
                          </span>
                          <span className={isToday ? 'font-bold text-gray-900' : 'text-gray-500'}>
                            {row.hours}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Coming Soon message */}
              {loc.comingSoon && (
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-400 italic text-center">
                    🚀 We're bringing Pressed. to Modbury — watch this space!
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              {!loc.comingSoon && (
                <div className="flex gap-3 mt-5">
                  <a
                    href={loc.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[#6B7F3A] text-[#6B7F3A] font-semibold text-sm hover:bg-[#6B7F3A] hover:text-white transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    Directions
                  </a>
                  <a
                    href={`tel:${loc.phone}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6B7F3A] text-white font-semibold text-sm hover:bg-[#5a6d30] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Map showing both locations */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 aspect-video mb-12">
          <iframe
            src={combinedMapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Pressed. locations map"
          />
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 mb-12">
          <a
            href="https://instagram.com/pressed"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAFAF5] text-gray-700 hover:bg-[#6B7F3A] hover:text-white transition-colors font-medium text-sm"
          >
            <Instagram className="w-4 h-4" />
            Instagram
          </a>
          <a
            href="https://facebook.com/pressed"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAFAF5] text-gray-700 hover:bg-[#6B7F3A] hover:text-white transition-colors font-medium text-sm"
          >
            <Facebook className="w-4 h-4" />
            Facebook
          </a>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a message</h2>
            <p className="text-gray-500 mb-8">We'll get back to you as soon as possible.</p>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
                <div className="w-14 h-14 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Check className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-green-800">Message Sent!</h3>
                <p className="text-green-600 mt-2">Thanks for reaching out. We'll reply shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Regarding Location</label>
                    <select
                      value={form.location}
                      onChange={e => setForm({ ...form, location: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors"
                    >
                      <option value="">General enquiry</option>
                      {openLocations.map(loc => (
                        <option key={loc.id} value={loc.id}>{loc.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;