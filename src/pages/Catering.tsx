import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useLocation as useLocationCtx } from '@/context/LocationContext';
import { Users, Calendar, Clock, Check, ArrowRight, Utensils, PartyPopper, Building2, Loader2, MapPin } from 'lucide-react';

const CATERING_IMG = 'https://d64gsuwffb70l.cloudfront.net/699da0d3c1cface47b7cb493_1771938302451_39f71d74.jpg';

const packages = [
  {
    name: 'The Starter',
    feeds: '8–12 people',
    price: '$15',
    priceNote: 'per person',
    includes: ['3 varieties of pressed paninis', 'Mixed garden salad', 'Seasoned fries', 'Bottled water'],
    popular: false,
  },
  {
    name: 'The Crowd Pleaser',
    feeds: '15–25 people',
    price: '$18',
    priceNote: 'per person',
    includes: ['5 varieties of pressed paninis', '2 salad options', 'Seasoned & sweet potato fries', 'Fresh pressed juice & water', 'Dietary accommodations'],
    popular: true,
  },
  {
    name: 'The Full Spread',
    feeds: '30–50+ people',
    price: '$22',
    priceNote: 'per person',
    includes: ['8 varieties of pressed paninis', '3 salad options', 'Full sides selection', 'Drinks package', 'Dietary accommodations', 'Serving platters & napkins', 'Dedicated catering coordinator'],
    popular: false,
  },
];

const Catering: React.FC = () => {
  const { locations, selectedLocationId } = useLocationCtx();
  const [form, setForm] = useState({
    name: '', phone: '', email: '', date: '', time: '', people: '',
    delivery: 'pickup', deliveryAddress: '', dietary: [] as string[], notes: '', package: '',
    location: selectedLocationId || '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const toggleDietary = (d: string) => {
    setForm(prev => ({
      ...prev,
      dietary: prev.dietary.includes(d) ? prev.dietary.filter(x => x !== d) : [...prev.dietary, d],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { error } = await supabase.from('catering_enquiries').insert({
        name: form.name,
        email: form.email,
        phone: form.phone,
        date: form.date,
        time: form.time,
        people: parseInt(form.people),
        delivery_type: form.delivery,
        delivery_address: form.delivery === 'delivery' ? form.deliveryAddress : null,
        dietary: form.dietary,
        notes: form.notes,
        package: form.package,
        location: form.location,
        status: 'new',
      });
      if (error) throw error;
      setSubmitted(true);
      setForm({ name: '', phone: '', email: '', date: '', time: '', people: '', delivery: 'pickup', deliveryAddress: '', dietary: [], notes: '', package: '', location: '' });
    } catch (err) {
      console.error('Catering enquiry error:', err);
      alert('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>

      {/* Hero */}
      <div className="relative py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={CATERING_IMG} alt="Catering platters" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#A3B86C] font-semibold text-sm uppercase tracking-wider">Catering</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-2">Feeding a crew?</h1>
          <p className="text-white/80 text-lg mt-4 max-w-xl">From office lunches to celebrations, our catering makes it easy. Available from both our Myer Centre and Tea Tree Plaza locations.</p>

        </div>
      </div>

      {/* Use Cases */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Perfect For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: 'Corporate', desc: 'Team lunches, board meetings, client events, and office celebrations.' },
              { icon: PartyPopper, title: 'Celebrations', desc: 'Birthday parties, engagement parties, baby showers, and milestones.' },
              { icon: Utensils, title: 'Events', desc: 'Weddings, conferences, fundraisers, and community gatherings.' },
            ].map((item, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-[#FAFAF5] hover:shadow-md transition-shadow">
                <div className="w-16 h-16 mx-auto bg-[#6B7F3A]/10 rounded-2xl flex items-center justify-center mb-5">
                  <item.icon className="w-7 h-7 text-[#6B7F3A]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 sm:py-20 bg-[#FAFAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Packages</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Catering Packages</h2>
            <p className="text-gray-500 mt-3">Choose a package or build your own. All prices are per person.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <div key={i} className={`relative bg-white rounded-2xl p-8 border-2 transition-shadow hover:shadow-lg ${pkg.popular ? 'border-[#6B7F3A]' : 'border-gray-100'}`}>
                {pkg.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#6B7F3A] text-white text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>}
                <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                <div className="flex items-center gap-2 mt-2"><Users className="w-4 h-4 text-gray-400" /><span className="text-gray-500 text-sm">Feeds {pkg.feeds}</span></div>
                <div className="mt-6 mb-6"><span className="text-4xl font-bold text-[#6B7F3A]">{pkg.price}</span><span className="text-gray-400 text-sm ml-1">/{pkg.priceNote}</span></div>
                <ul className="space-y-3 mb-8">
                  {pkg.includes.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-[#6B7F3A] mt-0.5 flex-shrink-0" />{item}</li>
                  ))}
                </ul>
                <button onClick={() => { setForm(prev => ({ ...prev, package: pkg.name })); document.getElementById('catering-form')?.scrollIntoView({ behavior: 'smooth' }); }} className={`w-full py-3 rounded-full font-bold transition-colors ${pkg.popular ? 'bg-[#6B7F3A] text-white hover:bg-[#5a6d30]' : 'border-2 border-[#6B7F3A] text-[#6B7F3A] hover:bg-[#6B7F3A] hover:text-white'}`}>
                  Get a Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="catering-form" className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[#6B7F3A] font-semibold text-sm uppercase tracking-wider">Get a Quote</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">Catering Enquiry</h2>
            <p className="text-gray-500 mt-3">Fill out the form and we'll reply within 2 hours during business hours.</p>
          </div>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
              <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4"><Check className="w-8 h-8 text-green-600" /></div>
              <h3 className="text-2xl font-bold text-green-800">Thanks for your enquiry!</h3>
              <p className="text-green-600 mt-2 max-w-md mx-auto">We've received your catering request. Our team will get back to you within 2 hours during business hours.</p>
              <button onClick={() => setSubmitted(false)} className="mt-6 px-6 py-2.5 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors">Submit Another Enquiry</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {form.package && (
                <div className="bg-[#6B7F3A]/10 rounded-xl p-4 flex items-center justify-between">
                  <span className="text-[#6B7F3A] font-medium">Selected: {form.package}</span>
                  <button type="button" onClick={() => setForm(prev => ({ ...prev, package: '' }))} className="text-[#6B7F3A] text-sm hover:underline">Change</button>
                </div>
              )}

              {/* Preferred Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  <MapPin className="w-4 h-4 inline -mt-0.5 mr-1 text-[#6B7F3A]" />
                  Preferred Location *
                </label>
                <select
                  required
                  value={form.location}
                  onChange={e => setForm({ ...form, location: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20"
                >
                  <option value="">Select a location</option>
                  {locations.map(loc => (
                    <option key={loc.id} value={loc.id}>{loc.name} — {loc.address}, {loc.addressLine2}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                  <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone *</label>
                  <input type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Date Required *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Time Required *</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="time" required value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Number of People *</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input type="number" required min="1" value={form.people} onChange={e => setForm({ ...form, people: e.target.value })} placeholder="e.g. 20" className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20" />
                  </div>
                </div>
              </div>

              {/* Delivery or Pickup */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Delivery or Pickup *</label>
                <div className="flex gap-4">
                  {['pickup', 'delivery'].map(opt => (
                    <label key={opt} className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-colors ${form.delivery === opt ? 'border-[#6B7F3A] bg-[#6B7F3A]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="delivery" value={opt} checked={form.delivery === opt} onChange={e => setForm({ ...form, delivery: e.target.value })} className="sr-only" />
                      <span className={`font-medium capitalize ${form.delivery === opt ? 'text-[#6B7F3A]' : 'text-gray-600'}`}>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Delivery Address - only shown when delivery is selected */}
              {form.delivery === 'delivery' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Delivery Address *</label>
                  <input
                    type="text"
                    required={form.delivery === 'delivery'}
                    value={form.deliveryAddress}
                    onChange={e => setForm({ ...form, deliveryAddress: e.target.value })}
                    placeholder="Enter full delivery address"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Dietary Requirements</label>
                <div className="flex flex-wrap gap-2">
                  {['Vegetarian', 'Vegan', 'Gluten Free', 'Halal', 'Nut Free', 'Dairy Free'].map(d => (
                    <button key={d} type="button" onClick={() => toggleDietary(d)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${form.dietary.includes(d) ? 'bg-[#6B7F3A] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{d}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Notes</label>
                <textarea rows={4} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any special requests, setup requirements, or other details..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#6B7F3A] focus:ring-1 focus:ring-[#6B7F3A]/20 resize-none" />
              </div>
              <button type="submit" disabled={submitting} className="w-full sm:w-auto px-10 py-4 bg-[#6B7F3A] text-white font-bold rounded-full hover:bg-[#5a6d30] transition-colors text-lg flex items-center gap-2 disabled:opacity-60">
                {submitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : <>Submit Enquiry <ArrowRight className="w-5 h-5" /></>}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Catering;
